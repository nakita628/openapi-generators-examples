import * as v from 'valibot'

export const AdminAddClaimItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description("The ID of the order's item.")),
              quantity: v.pipe(
                v.number(),
                v.description("The quantity of the order's item to add to the claim."),
              ),
              reason: v.optional(
                v.pipe(
                  v.picklist(['missing_item', 'wrong_item', 'production_failure', 'other']),
                  v.description('The reason the item is claimed.'),
                ),
              ),
              description: v.optional(v.pipe(v.string(), v.description("The item's description."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description("A note that's only viewed by admin users.")),
              ),
              metadata: v.optional(
                v.pipe(v.object({}), v.description('Key-value pairs of custom data.')),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description("The item's details."),
      ),
    }),
  ),
  v.description('The details of the order items to add to the claim.'),
)

export type AdminAddClaimItems = v.InferOutput<typeof AdminAddClaimItemsSchema>

export const AdminAddClaimOutboundItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              quantity: v.pipe(v.number(), v.description('The quantity to send to the customer.')),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
              metadata: v.optional(
                v.pipe(v.object({}), v.description('Key-value pairs of custom data.')),
              ),
              variant_id: v.pipe(
                v.string(),
                v.description('The ID of the product variant to send to the customer.'),
              ),
              unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description("The outbound item's details."),
      ),
    }),
  ),
  v.description('The details of the outbound items to add to the claim.'),
)

export type AdminAddClaimOutboundItems = v.InferOutput<typeof AdminAddClaimOutboundItemsSchema>

export const AdminAddDraftOrderItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              variant_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The ID of the variant to add to the draft order.'),
                ),
              ),
              title: v.optional(v.pipe(v.string(), v.description("The item's title."))),
              unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
              compare_at_unit_price: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The original price of the item before a promotion or sale.'),
                ),
              ),
              internal_note: v.optional(
                v.pipe(
                  v.string(),
                  v.description('A note viewed only by admin users about the item.'),
                ),
              ),
              allow_backorder: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("Whether the item can be purchased if it's out of stock."),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
              ),
            }),
            v.description("The item's details"),
          ),
        ),
        v.description('The items to add to the draft order.'),
      ),
    }),
  ),
  v.description('The details of the items to add to a draft order.'),
)

export type AdminAddDraftOrderItems = v.InferOutput<typeof AdminAddDraftOrderItemsSchema>

export const AdminAddDraftOrderPromotionsSchema = v.pipe(
  v.object({
    promo_codes: v.pipe(
      v.array(v.pipe(v.string(), v.description("A promotion's code."))),
      v.description('The list promotion codes to add to the draft order.'),
    ),
  }),
  v.description('The details of the promotions to add to a draft order.'),
)

export type AdminAddDraftOrderPromotions = v.InferOutput<typeof AdminAddDraftOrderPromotionsSchema>

export const AdminAddDraftOrderShippingMethodSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option that this method is created from.'),
    ),
    custom_amount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(
        v.string(),
        v.description('A note viewed only by admin users about the shipping method.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details of the shipping method to add to a draft order.'),
)

export type AdminAddDraftOrderShippingMethod = v.InferOutput<
  typeof AdminAddDraftOrderShippingMethodSchema
>

export const AdminAddExchangeInboundItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description("The ID of the order's item.")),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              description: v.optional(v.pipe(v.string(), v.description("The item's description."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
              reason_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The ID of the return reason to associate with the item.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description('The details of the inbound (return) items.'),
      ),
      location_id: v.pipe(
        v.string(),
        v.description('The ID of the location to which outbound items are sent from.'),
      ),
    }),
  ),
  v.description('The details of the inbound (return) items.'),
)

export type AdminAddExchangeInboundItems = v.InferOutput<typeof AdminAddExchangeInboundItemsSchema>

export const AdminAddExchangeOutboundItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              variant_id: v.pipe(
                v.string(),
                v.description('The ID of the associated product variant.'),
              ),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
              allow_backorder: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("Whether the item can be added even if it's not in stock."),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description('The details of outbound items.'),
      ),
    }),
  ),
  v.description('The details of outbound items.'),
)

export type AdminAddExchangeOutboundItems = v.InferOutput<
  typeof AdminAddExchangeOutboundItemsSchema
>

export const AdminAddReturnItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    description: v.optional(v.pipe(v.string(), v.description("The item's description."))),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("An item's details."),
)

export type AdminAddReturnItem = v.InferOutput<typeof AdminAddReturnItemSchema>

export const AdminAddReturnItemsSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(AdminAddReturnItemSchema), v.description("The items' details.")),
  }),
  v.description("The items' details."),
)

export type AdminAddReturnItems = v.InferOutput<typeof AdminAddReturnItemsSchema>

export const AdminAddReturnShippingSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(v.number(), v.description('Set the price of the shipping method.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The shipping method's details."),
)

export type AdminAddReturnShipping = v.InferOutput<typeof AdminAddReturnShippingSchema>

export const AdminApiKeySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The api key's ID.")),
    token: v.pipe(v.string(), v.description("The api key's token.")),
    redacted: v.pipe(
      v.string(),
      v.description(
        "The redacted form of the API key's token. This is useful when showing portion of the token.",
      ),
      v.metadata({ examples: ['sk_...123'] }),
    ),
    title: v.pipe(v.string(), v.description("The api key's title.")),
    type: v.pipe(
      v.picklist(['secret', 'publishable']),
      v.description(
        "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
      ),
    ),
    last_used_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the API key was last used.'),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the API key, if available.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the API key was created.'),
    ),
    revoked_by: v.pipe(
      v.string(),
      v.description('The ID of the user that revoked the API key, if available.'),
    ),
    revoked_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the API key was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the API key was deleted.'),
    ),
  }),
  v.description("The API key's details."),
)

export type AdminApiKey = v.InferOutput<typeof AdminApiKeySchema>

export const AdminApiKeyResponseSchema = v.pipe(
  v.object({ api_key: AdminApiKeySchema }),
  v.description("The API key's details."),
)

export type AdminApiKeyResponse = v.InferOutput<typeof AdminApiKeyResponseSchema>

export const BasePromotionRuleValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The value's ID.")),
    value: v.optional(v.pipe(v.string(), v.description('The value.'))),
  }),
  v.description("The rule value's details."),
)

export type BasePromotionRuleValue = v.InferOutput<typeof BasePromotionRuleValueSchema>

export const AdminPromotionRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The promotion rule's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The promotion rule's description."))),
    attribute: v.optional(
      v.pipe(
        v.string(),
        v.description("The promotion rule's attribute."),
        v.metadata({ examples: ['customer_group_id'] }),
      ),
    ),
    operator: v.optional(
      v.pipe(
        v.picklist(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte']),
        v.description("The rule's operator."),
      ),
    ),
    values: v.pipe(
      v.array(BasePromotionRuleValueSchema),
      v.description("The rule's values."),
      v.metadata({ examples: [['cusgroup_123']] }),
    ),
  }),
  v.description("The promotion rule's details."),
)

export type AdminPromotionRule = v.InferOutput<typeof AdminPromotionRuleSchema>

export const AdminApplicationMethodSchema = v.pipe(
  v.object({
    promotion: v.optional(v.object({})),
    target_rules: v.optional(
      v.pipe(
        v.array(AdminPromotionRuleSchema),
        v.description("The application method's target rules."),
      ),
    ),
    buy_rules: v.optional(
      v.pipe(
        v.array(AdminPromotionRuleSchema),
        v.description("The application method's buy rules."),
      ),
    ),
    id: v.pipe(v.string(), v.description("The application method's ID.")),
    type: v.optional(
      v.pipe(
        v.picklist(['fixed', 'percentage']),
        v.description(
          "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
        ),
      ),
    ),
    target_type: v.optional(
      v.pipe(
        v.picklist(['items', 'shipping_methods', 'order']),
        v.description(
          "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
        ),
      ),
    ),
    allocation: v.optional(
      v.pipe(
        v.picklist(['each', 'across']),
        v.description(
          'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
        ),
      ),
    ),
    value: v.optional(v.pipe(v.number(), v.description('The amount to be discounted.'))),
    currency_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The application method's currency code."),
        v.metadata({ examples: ['usd'] }),
      ),
    ),
    max_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The max quantity allowed in the cart for the associated promotion to be applied.',
        ),
      ),
    ),
    buy_rules_min_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
        ),
      ),
    ),
    apply_to_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
        ),
      ),
    ),
    target_selection_strategy: v.optional(
      v.pipe(
        v.picklist(['most_expensive_first', 'cheapest_first']),
        v.description("The application method's target selection strategy."),
      ),
    ),
  }),
  v.description("The application method's details."),
)

export type AdminApplicationMethod = v.InferOutput<typeof AdminApplicationMethodSchema>

export const AdminAssignUserRolesSchema = v.pipe(
  v.partial(
    v.object({
      assignments: v.pipe(
        v.array(
          v.pipe(
            v.object({
              role_id: v.pipe(
                v.string(),
                v.description('The ID of the role to assign to the user.'),
              ),
              scope: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
                  ),
                ),
              ),
              scope_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
                  ),
                ),
              ),
            }),
            v.description('A role to assign to the user.'),
          ),
        ),
        v.description('The roles to assign to the user.'),
      ),
    }),
  ),
  v.description('The RBAC roles to assign to a user.'),
)

export type AdminAssignUserRoles = v.InferOutput<typeof AdminAssignUserRolesSchema>

export const AdminAuditLogRequestSchema = v.pipe(
  v.object({
    method: v.pipe(v.string(), v.description('The HTTP method, such as `POST`.')),
    route: v.pipe(
      v.string(),
      v.description('The route pattern, such as `/admin/orders/:id/cancel`.'),
    ),
    path: v.pipe(v.string(), v.description('The request path without the query string.')),
    status_code: v.pipe(v.number(), v.description('The response status code.')),
    request_id: v.pipe(
      v.string(),
      v.description('The request ID, the same one that appears in the application logs.'),
    ),
    ip_address: v.pipe(v.string(), v.description('The client IP address.')),
    user_agent: v.pipe(v.string(), v.description('The client user agent.')),
  }),
  v.description('The HTTP details of an audit log written for an API request.'),
)

export type AdminAuditLogRequest = v.InferOutput<typeof AdminAuditLogRequestSchema>

export const AdminAuditLogSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The audit log's ID.")),
    started_at: v.pipe(
      v.string(),
      v.description('When the action started, such as when the request arrived.'),
    ),
    ended_at: v.pipe(
      v.string(),
      v.description('When the action ended, such as when the response was sent.'),
    ),
    actor_type: v.pipe(v.string(), v.description('The type of actor that performed the action.')),
    actor_id: v.pipe(
      v.string(),
      v.description('The ID of the user, API key, or customer that performed the action.'),
    ),
    impersonator_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
      ),
    ),
    action: v.pipe(
      v.string(),
      v.description(
        'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
      ),
    ),
    resource_type: v.pipe(
      v.string(),
      v.description('The type of resource acted on, such as `order`.'),
    ),
    resource_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the resource acted on. It's `null` when the action acts on several resources.",
      ),
    ),
    outcome: v.pipe(
      v.picklist(['succeeded', 'denied', 'failed']),
      v.description(
        'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
      ),
    ),
    request: AdminAuditLogRequestSchema,
    request_data: v.pipe(
      v.object({}),
      v.description('The request fields that the route chose to keep.'),
    ),
    response_data: v.pipe(
      v.object({}),
      v.description('The response fields that the route chose to keep.'),
    ),
    metadata: v.pipe(v.object({}), v.description('Any other data attached to the audit log.')),
  }),
  v.description('An audit log: one action, who performed it, on which resource, and how it ended.'),
)

export type AdminAuditLog = v.InferOutput<typeof AdminAuditLogSchema>

export const AdminAuditLogDateRangeSchema = v.pipe(
  v.partial(
    v.object({
      $gt: v.pipe(
        v.string(),
        v.description(
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
        ),
      ),
      $gte: v.pipe(
        v.string(),
        v.description(
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
        ),
      ),
      $lt: v.pipe(
        v.string(),
        v.description(
          'Filter by values less than this parameter. Useful for numbers and dates only.',
        ),
      ),
      $lte: v.pipe(
        v.string(),
        v.description(
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
        ),
      ),
    }),
  ),
  v.description('A date range filter, with dates as ISO 8601 strings.'),
)

export type AdminAuditLogDateRange = v.InferOutput<typeof AdminAuditLogDateRangeSchema>

export const AdminAuditLogResponseSchema = v.pipe(
  v.object({ audit_log: AdminAuditLogSchema }),
  v.description("The audit log's details."),
)

export type AdminAuditLogResponse = v.InferOutput<typeof AdminAuditLogResponseSchema>

export const AdminAuthorizeOrderPaymentSessionSchema = v.pipe(
  v.object({ payment_session_id: v.pipe(v.string(), v.description("The payment session's ID.")) }),
  v.description('The details for authorizing a payment session for an order.'),
)

export type AdminAuthorizeOrderPaymentSession = v.InferOutput<
  typeof AdminAuthorizeOrderPaymentSessionSchema
>

export const AdminPaymentProviderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment provider's ID.")),
    is_enabled: v.pipe(v.boolean(), v.description('Whether the payment provider is enabled.')),
  }),
  v.description("The payment provider's details."),
)

export type AdminPaymentProvider = v.InferOutput<typeof AdminPaymentProviderSchema>

export const BaseCaptureSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment capture's ID.")),
    amount: v.pipe(v.number(), v.description('The captured amount.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the capture was created.'),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that captured the payment.')),
    ),
    payment: v.object({}),
  }),
  v.description('The details of a captured payment.'),
)

export type BaseCapture = v.InferOutput<typeof BaseCaptureSchema>

export const BaseRefundReasonSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The refund reason's ID.")),
    label: v.pipe(v.string(), v.description("The refund reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The refund reason's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The refund reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund reason was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund reason was updated.'),
    ),
    code: v.pipe(v.string(), v.description("The refund reason's code.")),
  }),
  v.description("The refund reason's details."),
)

export type BaseRefundReason = v.InferOutput<typeof BaseRefundReasonSchema>

export const BaseRefundSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The refund's ID.")),
    amount: v.pipe(v.number(), v.description("The refund's amount.")),
    refund_reason_id: v.optional(v.pipe(v.string(), v.description('The ID of the refund reason.'))),
    note: v.optional(v.pipe(v.string(), v.description('More details about the refund.'))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund was created.'),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the refund.')),
    ),
    payment: v.object({}),
    refund_reason: v.optional(BaseRefundReasonSchema),
    idempotency_key: v.optional(v.pipe(v.string(), v.description("The refund's idempotency key."))),
  }),
  v.description("The refund's details."),
)

export type BaseRefund = v.InferOutput<typeof BaseRefundSchema>

export const BasePaymentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment's ID.")),
    amount: v.pipe(v.number(), v.description("The payment's amount.")),
    authorized_amount: v.optional(
      v.pipe(v.number(), v.description('The amount authorized of the payment.')),
    ),
    currency_code: v.pipe(v.string(), v.description("The payment's currency code.")),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider used to process this payment.'),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description("The payment's data, useful for processing by the payment provider."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was updated.'),
      ),
    ),
    captured_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was captured.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was canceled.'),
      ),
    ),
    captured_amount: v.optional(
      v.pipe(v.number(), v.description('The captured amount of the payment.')),
    ),
    refunded_amount: v.optional(
      v.pipe(v.number(), v.description('The refunded amount of the payment.')),
    ),
    captures: v.optional(
      v.pipe(v.array(BaseCaptureSchema), v.description('The details of payment captures.')),
    ),
    refunds: v.optional(
      v.pipe(v.array(BaseRefundSchema), v.description('The details of payment refunds.')),
    ),
    payment_collection: v.optional(v.object({})),
    payment_session: v.optional(v.object({})),
  }),
  v.description("The payment's details."),
)

export type BasePayment = v.InferOutput<typeof BasePaymentSchema>

export const AdminPaymentSessionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment session's ID.")),
    amount: v.pipe(v.number(), v.description("The payment session's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The payment session's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider processing this session.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The payment session's data, useful for the payment provider processing the payment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    ),
    context: v.optional(
      v.pipe(
        v.object({}),
        v.description("The context around the payment, such as the customer's details."),
        v.metadata({ examples: [{ customer: { id: 'cus_123' } }] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error']),
      v.description("The payment session's status."),
    ),
    authorized_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment session was authorized.'),
      ),
    ),
    payment_collection: v.optional(v.object({})),
    payment: v.optional(BasePaymentSchema),
  }),
  v.description("The payment session's details."),
)

export type AdminPaymentSession = v.InferOutput<typeof AdminPaymentSessionSchema>

export const AdminRefundSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The refund's ID.")),
    amount: v.pipe(v.number(), v.description("The refund's amount.")),
    refund_reason_id: v.optional(v.pipe(v.string(), v.description('The ID of the refund reason.'))),
    note: v.optional(v.pipe(v.string(), v.description('More details about the refund.'))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund was created.'),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the refund.')),
    ),
    payment: BasePaymentSchema,
    refund_reason: v.optional(BaseRefundReasonSchema),
    idempotency_key: v.optional(v.pipe(v.string(), v.description("The refund's idempotency key."))),
  }),
  v.description("The refund's details."),
)

export type AdminRefund = v.InferOutput<typeof AdminRefundSchema>

export const AdminPaymentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment's ID.")),
    amount: v.pipe(v.number(), v.description("The payment's amount.")),
    authorized_amount: v.optional(
      v.pipe(v.number(), v.description('The amount authorized of the payment.')),
    ),
    currency_code: v.pipe(v.string(), v.description("The payment's currency code.")),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider used to process this payment.'),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description("The payment's data, useful for processing by the payment provider."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was updated.'),
      ),
    ),
    captured_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was captured.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment was canceled.'),
      ),
    ),
    captured_amount: v.optional(
      v.pipe(v.number(), v.description('The captured amount of the payment.')),
    ),
    refunded_amount: v.optional(
      v.pipe(v.number(), v.description('The refunded amount of the payment.')),
    ),
    captures: v.optional(
      v.pipe(v.array(BaseCaptureSchema), v.description('The details of payment captures.')),
    ),
    refunds: v.optional(
      v.pipe(v.array(AdminRefundSchema), v.description('The details of payment refunds.')),
    ),
    payment_collection: v.optional(v.object({})),
    payment_session: v.optional(AdminPaymentSessionSchema),
  }),
  v.description("The payment's details."),
)

export type AdminPayment = v.InferOutput<typeof AdminPaymentSchema>

export const AdminPaymentCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment collection's ID.")),
    currency_code: v.pipe(v.string(), v.description("The payment collection's currency code.")),
    amount: v.pipe(v.number(), v.description('The total amount to be paid.')),
    authorized_amount: v.optional(
      v.pipe(
        v.number(),
        v.description("The total authorized amount of the collection's payments."),
      ),
    ),
    captured_amount: v.optional(
      v.pipe(v.number(), v.description("The total captured amount of the collection's payments.")),
    ),
    refunded_amount: v.optional(
      v.pipe(v.number(), v.description("The total refunded amount of the collection's payments.")),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was completed.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was updated.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The payment collection's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    status: v.pipe(
      v.picklist(['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized']),
      v.description("The payment collection's status."),
    ),
    payment_providers: v.pipe(
      v.array(AdminPaymentProviderSchema),
      v.description("The payment provider used to process the collection's payments and sessions."),
    ),
    payment_sessions: v.optional(
      v.pipe(
        v.array(AdminPaymentSessionSchema),
        v.description("The payment collection's payment sessions."),
      ),
    ),
    payments: v.optional(
      v.pipe(v.array(AdminPaymentSchema), v.description("The payment collection's payments.")),
    ),
  }),
  v.description("The payment collection's details."),
)

export type AdminPaymentCollection = v.InferOutput<typeof AdminPaymentCollectionSchema>

export const AdminOrderFulfillmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment's ID.")),
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the items are fulfilled from.'),
    ),
    packed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were packed.'),
    ),
    shipped_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were shipped.'),
    ),
    delivered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were delivered.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were canceled.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider used to handle the fulfillment.'),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The fulfillment's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was updated.'),
    ),
    requires_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the fulfillment requires shipping.'),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the fulfillment.'),
    ),
    marked_shipped_by: v.pipe(
      v.string(),
      v.description('The ID of the user that marked the fulfillment as shipped.'),
    ),
  }),
  v.description("The fulfillment's details."),
)

export type AdminOrderFulfillment = v.InferOutput<typeof AdminOrderFulfillmentSchema>

export const AdminSalesChannelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The sales channel's ID.")),
    name: v.pipe(v.string(), v.description("The sales channel's name.")),
    description: v.pipe(v.string(), v.description("The sales channel's description.")),
    is_disabled: v.pipe(v.boolean(), v.description('Whether the sales channel is disabled.')),
    metadata: v.pipe(
      v.object({}),
      v.description("The sales channel's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the sales channel was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the sales channel was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the sales channel was deleted.'),
    ),
  }),
  v.description("The sales channel's details."),
)

export type AdminSalesChannel = v.InferOutput<typeof AdminSalesChannelSchema>

export const AdminCustomerGroupSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The customer group's ID.")),
    name: v.pipe(v.string(), v.description("The customer group's name.")),
    customers: v.pipe(v.array(v.object({})), v.description("The customer group's customers.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The customer group's metadata, used to store custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The customer group's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The customer group's update date."),
    ),
  }),
  v.description("The customer group's details."),
)

export type AdminCustomerGroup = v.InferOutput<typeof AdminCustomerGroupSchema>

export const AdminCustomerAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    address_name: v.pipe(v.string(), v.description("The address's name.")),
    is_default_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the address is the default shipping address.'),
    ),
    is_default_billing: v.pipe(
      v.boolean(),
      v.description('Whether the address is the default billing address.'),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer that this address belongs to.'),
    ),
    company: v.pipe(v.string(), v.description("The customer's company.")),
    first_name: v.pipe(v.string(), v.description("The customer's first name.")),
    last_name: v.pipe(v.string(), v.description("The customer's last name.")),
    address_1: v.pipe(v.string(), v.description("The address's first line.")),
    address_2: v.pipe(v.string(), v.description("The address's second line.")),
    city: v.pipe(v.string(), v.description("The address's city.")),
    country_code: v.pipe(
      v.string(),
      v.description("The address's country code."),
      v.metadata({ examples: ['us'] }),
    ),
    province: v.pipe(
      v.string(),
      v.description("The address's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
    phone: v.pipe(v.string(), v.description("The address's phone.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, used to store custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The address's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The address's update date."),
    ),
  }),
  v.description("The customer's address."),
)

export type AdminCustomerAddress = v.InferOutput<typeof AdminCustomerAddressSchema>

export const AdminCustomerSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The customer's ID.")),
    has_account: v.pipe(v.boolean(), v.description('Whether the customer is registered.')),
    groups: v.optional(
      v.pipe(v.array(AdminCustomerGroupSchema), v.description("The customer's groups.")),
    ),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description("The customer's email.")),
    default_billing_address_id: v.pipe(
      v.string(),
      v.description('The ID of the address used as the default billing address.'),
    ),
    default_shipping_address_id: v.pipe(
      v.string(),
      v.description('The ID of the address used as the default shipping address.'),
    ),
    company_name: v.pipe(v.string(), v.description("The customer's company name.")),
    first_name: v.pipe(v.string(), v.description("The customer's first name.")),
    last_name: v.pipe(v.string(), v.description("The customer's last name.")),
    addresses: v.pipe(
      v.array(AdminCustomerAddressSchema),
      v.description("The customer's addresses."),
    ),
    phone: v.optional(v.pipe(v.string(), v.description("The customer's phone."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The customer's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_by: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the user that created this customer, if available.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The customer's creation date."),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The customer's update date."),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The customer's deletion date."),
      ),
    ),
  }),
  v.description("The customer's details."),
)

export type AdminCustomer = v.InferOutput<typeof AdminCustomerSchema>

export const AdminRegionCountrySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The country's ID.")),
    iso_2: v.optional(
      v.pipe(v.string(), v.description("The country's iso 2."), v.metadata({ examples: ['us'] })),
    ),
    iso_3: v.optional(
      v.pipe(v.string(), v.description("The country's iso 3."), v.metadata({ examples: ['usa'] })),
    ),
    num_code: v.optional(
      v.pipe(v.string(), v.description("The country's num code."), v.metadata({ examples: [840] })),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The country's name."))),
    display_name: v.optional(v.pipe(v.string(), v.description("The country's display name."))),
  }),
  v.description("The country's details."),
)

export type AdminRegionCountry = v.InferOutput<typeof AdminRegionCountrySchema>

export const AdminOrderAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer this address belongs to.')),
    ),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
    ),
    country: v.optional(AdminRegionCountrySchema),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's lower-case ISO 3166-2 province code."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description('An order address.'),
)

export type AdminOrderAddress = v.InferOutput<typeof AdminOrderAddressSchema>

export const AdminPriceSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price's ID.")),
    title: v.pipe(v.string(), v.description("The price's title.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The price's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    raw_amount: v.pipe(v.object({}), v.description("The price's raw amount.")),
    min_quantity: v.pipe(
      v.number(),
      v.description(
        'The minimum quantity that must be available in the cart for the price to be applied.',
      ),
    ),
    max_quantity: v.pipe(
      v.number(),
      v.description(
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
      ),
    ),
    price_set_id: v.pipe(v.string(), v.description('The ID of the associated price set.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was deleted.'),
    ),
  }),
  v.description("The price's details."),
)

export type AdminPrice = v.InferOutput<typeof AdminPriceSchema>

export const AdminProductOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product option's ID.")),
    title: v.pipe(v.string(), v.description("The product option's title.")),
    values: v.optional(
      v.pipe(v.array(v.object({})), v.description("The product option's values.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product option's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was deleted.'),
      ),
    ),
    products: v.optional(
      v.pipe(v.array(v.object({})), v.description('The products that use the option.')),
    ),
    is_exclusive: v.pipe(
      v.boolean(),
      v.description('Whether the option is exclusive to a product.'),
    ),
  }),
  v.description("The product option's details."),
)

export type AdminProductOption = v.InferOutput<typeof AdminProductOptionSchema>

export const AdminProductOptionValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The value's ID.")),
    value: v.pipe(v.string(), v.description('The value.')),
    option: v.optional(AdminProductOptionSchema),
    option_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the option this value belongs to.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The value's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was deleted.'),
      ),
    ),
    rank: v.optional(
      v.pipe(v.number(), v.description('The rank of the value among other option values.')),
    ),
  }),
  v.description("The product option value's details."),
)

export type AdminProductOptionValue = v.InferOutput<typeof AdminProductOptionValueSchema>

export const BaseCalculatedPriceSetSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The calculated price's ID.")),
    is_calculated_price_price_list: v.optional(
      v.pipe(v.boolean(), v.description('Whether the calculated price belongs to a price list.')),
    ),
    is_calculated_price_tax_inclusive: v.optional(
      v.pipe(v.boolean(), v.description('Whether the calculated price is tax inclusive.')),
    ),
    calculated_amount: v.pipe(
      v.number(),
      v.description(
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
      ),
    ),
    calculated_amount_with_tax: v.optional(
      v.pipe(v.number(), v.description("The calculated price's amount with taxes applied.")),
    ),
    calculated_amount_without_tax: v.optional(
      v.pipe(v.number(), v.description("The calculated price's amount without taxes applied.")),
    ),
    is_original_price_price_list: v.optional(
      v.pipe(v.boolean(), v.description('Whether the original price belongs to a price list.')),
    ),
    is_original_price_tax_inclusive: v.optional(
      v.pipe(v.boolean(), v.description('Whether the original price is tax inclusive.')),
    ),
    original_amount: v.pipe(
      v.number(),
      v.description(
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The calculated price's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    calculated_price: v.optional(
      v.pipe(v.object({}), v.description("The calculated price's details.")),
    ),
    original_price: v.optional(
      v.pipe(v.object({}), v.description("The original price's details.")),
    ),
    original_amount_with_tax: v.pipe(
      v.number(),
      v.description('The amount of the original price with taxes applied.'),
    ),
    original_amount_without_tax: v.pipe(
      v.number(),
      v.description('The amount of the original price without taxes.'),
    ),
  }),
  v.description("The calculated price's details."),
)

export type BaseCalculatedPriceSet = v.InferOutput<typeof BaseCalculatedPriceSetSchema>

export const AdminInventoryLevelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The location level's ID.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The location level's created at."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The location level's updated at."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The location level's deleted at."),
    ),
    inventory_item_id: v.pipe(v.string(), v.description("The location level's inventory item id.")),
    location_id: v.pipe(v.string(), v.description("The location level's location id.")),
    stocked_quantity: v.pipe(v.number(), v.description("The location level's stocked quantity.")),
    reserved_quantity: v.pipe(v.number(), v.description("The location level's reserved quantity.")),
    incoming_quantity: v.pipe(v.number(), v.description("The location level's incoming quantity.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The location level's metadata."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    inventory_item: v.optional(v.object({})),
    available_quantity: v.pipe(
      v.number(),
      v.description("The location level's available quantity."),
    ),
  }),
  v.description("The location level's location levels."),
)

export type AdminInventoryLevel = v.InferOutput<typeof AdminInventoryLevelSchema>

export const AdminInventoryItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The inventory item's ID.")),
    sku: v.optional(v.pipe(v.string(), v.description("The inventory item's sku."))),
    origin_country: v.optional(
      v.pipe(v.string(), v.description("The inventory item's origin country.")),
    ),
    hs_code: v.optional(v.pipe(v.string(), v.description("The inventory item's HS code."))),
    requires_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the inventory item requires shipping.'),
    ),
    mid_code: v.optional(v.pipe(v.string(), v.description("The inventory item's MID code."))),
    material: v.optional(v.pipe(v.string(), v.description("The inventory item's material."))),
    weight: v.optional(v.pipe(v.number(), v.description("The inventory item's weight."))),
    length: v.optional(v.pipe(v.number(), v.description("The inventory item's length."))),
    height: v.optional(v.pipe(v.number(), v.description("The inventory item's height."))),
    width: v.optional(v.pipe(v.number(), v.description("The inventory item's width."))),
    title: v.optional(v.pipe(v.string(), v.description("The inventory item's title."))),
    description: v.optional(v.pipe(v.string(), v.description("The inventory item's description."))),
    thumbnail: v.optional(
      v.pipe(v.string(), v.description('The thumbnail URL of the inventory item.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Custom key-value pairs, used to store additional information about the inventory item.',
        ),
      ),
    ),
    location_levels: v.optional(
      v.pipe(
        v.array(AdminInventoryLevelSchema),
        v.description("The inventory item's location levels."),
      ),
    ),
    stocked_quantity: v.pipe(v.number(), v.description("The inventory item's stocked quantity.")),
    reserved_quantity: v.pipe(v.number(), v.description("The inventory item's reserved quantity.")),
    unit_of_measure: v.optional(
      v.pipe(
        v.string(),
        v.description("The inventory's unit of measure."),
        v.metadata({ examples: ['kg'] }),
      ),
    ),
  }),
  v.description("The inventory item's details."),
)

export type AdminInventoryItem = v.InferOutput<typeof AdminInventoryItemSchema>

export const AdminProductVariantInventoryItemLinkSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the association.')),
    variant_id: v.pipe(v.string(), v.description("The associated product variant's ID.")),
    variant: v.optional(v.object({})),
    inventory_item_id: v.pipe(v.string(), v.description("The associated inventory item's ID.")),
    inventory: v.optional(AdminInventoryItemSchema),
    required_quantity: v.optional(
      v.pipe(v.number(), v.description("The inventory item's required quantity.")),
    ),
  }),
  v.description('An association between a product variant and an inventory item.'),
)

export type AdminProductVariantInventoryItemLink = v.InferOutput<
  typeof AdminProductVariantInventoryItemLinkSchema
>

export const BaseProductImageSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The image's ID.")),
    url: v.pipe(v.string(), v.description("The image's URL.")),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The image's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    rank: v.pipe(v.number(), v.description("The image's rank among its sibling images.")),
  }),
  v.description("The image's details."),
)

export type BaseProductImage = v.InferOutput<typeof BaseProductImageSchema>

export const AdminTranslationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The translation's ID.")),
    reference_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      ),
      v.metadata({ examples: ['prod_123'] }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('The resource that the translation belongs to.'),
      v.metadata({ examples: ['product'] }),
    ),
    locale_code: v.pipe(
      v.string(),
      v.description("The translation's locale code in BCP 47 format."),
      v.metadata({ examples: ['fr-FR'] }),
    ),
    translations: v.pipe(
      v.object({}),
      v.description(
        'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
      ),
      v.metadata({ examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the translation was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the translation was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the translation was deleted.'),
    ),
  }),
  v.description("The translation's details."),
)

export type AdminTranslation = v.InferOutput<typeof AdminTranslationSchema>

export const AdminProductVariantSchema = v.pipe(
  v.object({
    prices: v.pipe(v.array(AdminPriceSchema), v.description("The variant's prices.")),
    id: v.pipe(v.string(), v.description("The variant's ID.")),
    title: v.pipe(v.string(), v.description("The variant's title.")),
    sku: v.pipe(v.string(), v.description("The variant's SKU.")),
    barcode: v.pipe(v.string(), v.description("The variant's barcode.")),
    ean: v.pipe(v.string(), v.description("The variant's EAN code.")),
    upc: v.pipe(v.string(), v.description("The variant's UPC.")),
    allow_backorder: v.pipe(
      v.boolean(),
      v.description("Whether the variant can be ordered even if it's out of stock."),
    ),
    manage_inventory: v.pipe(
      v.boolean(),
      v.description(
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
      ),
    ),
    inventory_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
        ),
      ),
    ),
    hs_code: v.pipe(v.string(), v.description("The variant's HS code.")),
    origin_country: v.pipe(v.string(), v.description("The variant's origin country.")),
    mid_code: v.pipe(v.string(), v.description("The variant's MID code.")),
    material: v.pipe(v.string(), v.description("The variant's material.")),
    weight: v.pipe(v.number(), v.description("The variant's weight.")),
    length: v.pipe(v.number(), v.description("The variant's length.")),
    height: v.pipe(v.number(), v.description("The variant's height.")),
    width: v.pipe(v.number(), v.description("The variant's width.")),
    variant_rank: v.optional(
      v.pipe(v.number(), v.description("The variant's rank among its sibling variants.")),
    ),
    options: v.pipe(
      v.array(AdminProductOptionValueSchema),
      v.description("The variant's option values."),
    ),
    product: v.optional(v.object({})),
    product_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the product that the variant belongs to.')),
    ),
    calculated_price: v.optional(BaseCalculatedPriceSetSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was deleted.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The variant's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    inventory_items: v.optional(
      v.pipe(
        v.array(AdminProductVariantInventoryItemLinkSchema),
        v.description("The variant's inventory items."),
      ),
    ),
    images: v.optional(
      v.pipe(v.array(BaseProductImageSchema), v.description("The variant's images.")),
    ),
    thumbnail: v.pipe(v.string(), v.description("The variant's thumbnail.")),
    translations: v.optional(
      v.pipe(v.array(AdminTranslationSchema), v.description("The variant's translations.")),
    ),
  }),
  v.description("The product variant's details."),
)

export type AdminProductVariant = v.InferOutput<typeof AdminProductVariantSchema>

export const BaseCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The collection's ID.")),
    title: v.pipe(v.string(), v.description("The collection's title.")),
    handle: v.pipe(v.string(), v.description("The collection's handle.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's update date."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's deletion date."),
    ),
    products: v.optional(
      v.pipe(v.array(v.object({})), v.description("The collection's products.")),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The collection's metadata, used to store custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The collection's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The product collection's details."),
)

export type BaseCollection = v.InferOutput<typeof BaseCollectionSchema>

export const AdminProductCategorySchema = v.pipe(
  v.object({
    category_children: v.pipe(v.array(v.object({})), v.description("The category's children.")),
    parent_category: v.object({}),
    products: v.optional(v.pipe(v.array(v.object({})), v.description("The category's products."))),
    name: v.pipe(v.string(), v.description("The category's name.")),
    description: v.pipe(v.string(), v.description("The category's description.")),
    id: v.pipe(v.string(), v.description("The category's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The category's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was updated.'),
    ),
    handle: v.pipe(v.string(), v.description("The category's unique handle.")),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was deleted.'),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description(
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
      ),
    ),
    is_internal: v.pipe(
      v.boolean(),
      v.description(
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
      ),
    ),
    rank: v.pipe(v.number(), v.description("The category's rank among sibling categories.")),
    parent_category_id: v.pipe(v.string(), v.description("The ID of the category's parent.")),
  }),
  v.description("The product category's details."),
)

export type AdminProductCategory = v.InferOutput<typeof AdminProductCategorySchema>

export const BaseProductCategorySchema = v.pipe(
  v.object({
    category_children: v.pipe(
      v.array(AdminProductCategorySchema),
      v.description("The category's children."),
    ),
    parent_category: AdminProductCategorySchema,
    products: v.optional(v.pipe(v.array(v.object({})), v.description("The category's products."))),
    name: v.pipe(v.string(), v.description("The category's name.")),
    description: v.pipe(v.string(), v.description("The category's description.")),
    id: v.pipe(v.string(), v.description("The category's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The category's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was updated.'),
    ),
    handle: v.pipe(v.string(), v.description("The category's unique handle.")),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was deleted.'),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description(
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
      ),
    ),
    is_internal: v.pipe(
      v.boolean(),
      v.description(
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
      ),
    ),
    rank: v.pipe(v.number(), v.description("The category's rank among sibling categories.")),
    parent_category_id: v.pipe(v.string(), v.description("The ID of the category's parent.")),
  }),
  v.description("The product category's details."),
)

export type BaseProductCategory = v.InferOutput<typeof BaseProductCategorySchema>

export const BaseProductTypeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The type's ID.")),
    value: v.pipe(v.string(), v.description("The type's value.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the type was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The type's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The type's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The product type's details."),
)

export type BaseProductType = v.InferOutput<typeof BaseProductTypeSchema>

export const BaseProductTagSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tag's ID.")),
    value: v.pipe(v.string(), v.description("The tag's value.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the tag was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tag's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The tag's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The product tag's details."),
)

export type BaseProductTag = v.InferOutput<typeof BaseProductTagSchema>

export const BaseProductOptionValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The value's ID.")),
    value: v.pipe(v.string(), v.description('The value.')),
    option: v.optional(v.object({})),
    option_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the option this value belongs to.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The value's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was deleted.'),
      ),
    ),
    rank: v.optional(
      v.pipe(v.number(), v.description('The rank of the value among other option values.')),
    ),
  }),
  v.description("The product option value's details."),
)

export type BaseProductOptionValue = v.InferOutput<typeof BaseProductOptionValueSchema>

export const BaseProductOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product option's ID.")),
    title: v.pipe(v.string(), v.description("The product option's title.")),
    values: v.optional(
      v.pipe(v.array(BaseProductOptionValueSchema), v.description("The product option's values.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product option's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was deleted.'),
      ),
    ),
    is_exclusive: v.pipe(
      v.boolean(),
      v.description('Whether the option is exclusive to a product.'),
    ),
    products: v.optional(
      v.pipe(v.array(v.object({})), v.description('The products that use the option.')),
    ),
  }),
  v.description("The product option's details."),
)

export type BaseProductOption = v.InferOutput<typeof BaseProductOptionSchema>

export const BaseProductSchema = v.pipe(
  v.object({
    collection: v.optional(BaseCollectionSchema),
    categories: v.optional(
      v.pipe(v.array(BaseProductCategorySchema), v.description("The product's categories.")),
    ),
    variants: v.pipe(v.array(v.object({})), v.description("The product's variants.")),
    type: v.optional(BaseProductTypeSchema),
    tags: v.optional(v.pipe(v.array(BaseProductTagSchema), v.description("The product's tags."))),
    length: v.pipe(v.number(), v.description("The product's length.")),
    title: v.pipe(v.string(), v.description("The product's title.")),
    status: v.pipe(
      v.picklist(['draft', 'proposed', 'published', 'rejected']),
      v.description("The product's status."),
    ),
    options: v.pipe(v.array(BaseProductOptionSchema), v.description("The product's options.")),
    description: v.pipe(v.string(), v.description("The product's description.")),
    id: v.pipe(v.string(), v.description("The product's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was updated.'),
    ),
    handle: v.pipe(v.string(), v.description("The product's unique handle.")),
    subtitle: v.pipe(v.string(), v.description("The product's subtitle.")),
    is_giftcard: v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
    thumbnail: v.pipe(v.string(), v.description("The product's thumbnail.")),
    width: v.pipe(v.number(), v.description("The product's width.")),
    weight: v.pipe(v.number(), v.description("The product's weight.")),
    height: v.pipe(v.number(), v.description("The product's height.")),
    origin_country: v.pipe(v.string(), v.description("The product's origin country.")),
    hs_code: v.pipe(v.string(), v.description("The product's HS code.")),
    mid_code: v.pipe(v.string(), v.description("The product's MID code.")),
    material: v.pipe(v.string(), v.description("The product's material.")),
    collection_id: v.pipe(
      v.string(),
      v.description('The ID of the collection that the product belongs to.'),
    ),
    type_id: v.pipe(v.string(), v.description("The ID of the product's type.")),
    images: v.pipe(v.array(BaseProductImageSchema), v.description("The product's images.")),
    discountable: v.pipe(
      v.boolean(),
      v.description('Whether discounts can be applied on the product.'),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The ID of a product in an external system, such as an ERP or CMS.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was deleted.'),
    ),
  }),
  v.description("The product's details."),
)

export type BaseProduct = v.InferOutput<typeof BaseProductSchema>

export const AdminCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The collection's ID.")),
    title: v.pipe(v.string(), v.description("The collection's title.")),
    handle: v.pipe(v.string(), v.description("The collection's handle.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's update date."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The collection's deletion date."),
    ),
    products: v.optional(
      v.pipe(v.array(BaseProductSchema), v.description("The collection's products.")),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The collection's metadata, used to store custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    translations: v.optional(
      v.pipe(v.array(AdminTranslationSchema), v.description("The collection's translations.")),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The collection's external ID, which can be used to link the collection to an external system or database.",
        ),
      ),
    ),
  }),
  v.description("The product collection's details."),
)

export type AdminCollection = v.InferOutput<typeof AdminCollectionSchema>

export const AdminProductTypeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The type's ID.")),
    value: v.pipe(v.string(), v.description("The type's value.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the type was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The type's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    translations: v.optional(
      v.pipe(v.array(AdminTranslationSchema), v.description("The type's translations.")),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The type's external ID used for integration with third-party systems."),
      ),
    ),
  }),
  v.description("The product type's details."),
)

export type AdminProductType = v.InferOutput<typeof AdminProductTypeSchema>

export const AdminProductTagSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tag's ID.")),
    value: v.pipe(v.string(), v.description("The tag's value.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the tag was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tag's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    translations: v.optional(
      v.pipe(v.array(AdminTranslationSchema), v.description("The tag's translations.")),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The tag's external ID used for integration with third-party systems."),
      ),
    ),
  }),
  v.description("The product tag's details."),
)

export type AdminProductTag = v.InferOutput<typeof AdminProductTagSchema>

export const AdminProductImageSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The image's ID.")),
    url: v.pipe(v.string(), v.description("The image's URL.")),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The image's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    rank: v.pipe(v.number(), v.description("The image's rank among sibling images.")),
    product: v.optional(v.object({})),
    variants: v.optional(
      v.pipe(v.array(v.object({})), v.description('The variants associated with the image.')),
    ),
  }),
  v.description("The image's details."),
)

export type AdminProductImage = v.InferOutput<typeof AdminProductImageSchema>

export const AdminShippingProfileSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping profile's ID.")),
    name: v.pipe(v.string(), v.description("The shipping profile's name.")),
    type: v.pipe(v.string(), v.description("The shipping profile's type.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping profile's metadata, holds custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping profile was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping profile was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping profile was deleted.'),
    ),
  }),
  v.description("The shipping profile's details.."),
)

export type AdminShippingProfile = v.InferOutput<typeof AdminShippingProfileSchema>

export const AdminProductSchema = v.pipe(
  v.object({
    collection: v.optional(AdminCollectionSchema),
    categories: v.optional(
      v.pipe(v.array(AdminProductCategorySchema), v.description("The product's categories.")),
    ),
    sales_channels: v.optional(
      v.pipe(
        v.array(AdminSalesChannelSchema),
        v.description('The sales channels that the product is available in.'),
      ),
    ),
    variants: v.pipe(v.array(AdminProductVariantSchema), v.description("The product's variants.")),
    type: AdminProductTypeSchema,
    tags: v.optional(v.pipe(v.array(AdminProductTagSchema), v.description("The product's tags."))),
    length: v.pipe(v.number(), v.description("The product's length.")),
    title: v.pipe(v.string(), v.description("The product's title.")),
    status: v.pipe(
      v.picklist(['draft', 'proposed', 'published', 'rejected']),
      v.description("The product's status."),
    ),
    options: v.pipe(v.array(AdminProductOptionSchema), v.description("The product's options.")),
    description: v.pipe(v.string(), v.description("The product's description.")),
    id: v.pipe(v.string(), v.description("The product's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was updated.'),
    ),
    handle: v.pipe(v.string(), v.description("The product's unique handle.")),
    subtitle: v.pipe(v.string(), v.description("The product's subtitle.")),
    is_giftcard: v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
    thumbnail: v.pipe(v.string(), v.description("The product's thumbnail.")),
    width: v.pipe(v.number(), v.description("The product's width.")),
    weight: v.pipe(v.number(), v.description("The product's weight.")),
    height: v.pipe(v.number(), v.description("The product's height.")),
    origin_country: v.pipe(v.string(), v.description("The product's origin country.")),
    hs_code: v.pipe(v.string(), v.description("The product's HS code.")),
    mid_code: v.pipe(v.string(), v.description("The product's MID code.")),
    material: v.pipe(v.string(), v.description("The product's material.")),
    collection_id: v.pipe(
      v.string(),
      v.description('The ID of the collection that the product belongs to.'),
    ),
    type_id: v.pipe(v.string(), v.description("The ID of the product's type.")),
    images: v.pipe(v.array(AdminProductImageSchema), v.description("The product's images.")),
    discountable: v.pipe(
      v.boolean(),
      v.description('Whether discounts can be applied on the product.'),
    ),
    external_id: v.pipe(
      v.string(),
      v.description('The ID of a product in an external system, such as an ERP or CMS.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was deleted.'),
    ),
    shipping_profile: v.optional(AdminShippingProfileSchema),
    translations: v.optional(
      v.pipe(v.array(AdminTranslationSchema), v.description("The product's translations.")),
    ),
  }),
  v.description("The product's details."),
)

export type AdminProduct = v.InferOutput<typeof AdminProductSchema>

export const BaseOrderLineItemTaxLineSchema = v.pipe(
  v.object({
    item: v.object({}),
    item_id: v.pipe(v.string(), v.description('The ID of the associated line item.')),
    total: v.pipe(v.number(), v.description("The tax line's total including promotions.")),
    subtotal: v.pipe(v.number(), v.description("The tax line's subtotal excluding promotions.")),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The rate to charge.')),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the tax provider used to calculate the tax line.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
  }),
  v.description("The tax line's tax lines."),
)

export type BaseOrderLineItemTaxLine = v.InferOutput<typeof BaseOrderLineItemTaxLineSchema>

export const BaseOrderLineItemAdjustmentSchema = v.pipe(
  v.object({
    item: v.object({}),
    item_id: v.pipe(v.string(), v.description('The ID of the item this adjustment applies to.')),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The ID of the promotion that this applies on the order's item."),
      ),
    ),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
  }),
  v.description("The adjustment's details."),
)

export type BaseOrderLineItemAdjustment = v.InferOutput<typeof BaseOrderLineItemAdjustmentSchema>

export const AdminOrderLineItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    subtitle: v.pipe(v.string(), v.description("The item's subtitle.")),
    thumbnail: v.pipe(v.string(), v.description("The URL of the item's thumbnail.")),
    variant: v.optional(AdminProductVariantSchema),
    variant_id: v.pipe(v.string(), v.description('The ID of the associated variant.')),
    product: v.optional(AdminProductSchema),
    product_id: v.pipe(v.string(), v.description('The ID of the associated product.')),
    product_title: v.pipe(v.string(), v.description("The item's product title.")),
    product_description: v.pipe(v.string(), v.description("The item's product description.")),
    product_subtitle: v.pipe(v.string(), v.description("The item's product subtitle.")),
    product_type: v.pipe(v.string(), v.description("The item's product type.")),
    product_collection: v.pipe(
      v.string(),
      v.description("The ID of the collection the item's product belongs to."),
    ),
    product_handle: v.pipe(v.string(), v.description("The item's product handle.")),
    variant_sku: v.pipe(v.string(), v.description("The item's variant SKU.")),
    variant_barcode: v.pipe(v.string(), v.description("The item's variant barcode.")),
    variant_title: v.pipe(v.string(), v.description("The item's variant title.")),
    variant_option_values: v.pipe(
      v.object({}),
      v.description("The values of the item variant's options."),
      v.metadata({ examples: [{ Color: 'Blue' }] }),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
    is_discountable: v.pipe(v.boolean(), v.description('Whether the item is discountable.')),
    is_tax_inclusive: v.pipe(v.boolean(), v.description('Whether the item is tax inclusive.')),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    unit_price: v.pipe(v.number(), v.description("The item's unit price.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    tax_lines: v.optional(
      v.pipe(v.array(BaseOrderLineItemTaxLineSchema), v.description("The item's tax lines.")),
    ),
    adjustments: v.optional(
      v.pipe(v.array(BaseOrderLineItemAdjustmentSchema), v.description("The item's adjustments.")),
    ),
    detail: v.object({}),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The item's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The item's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, excluding promotions.'),
    ),
    item_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, including promotions.'),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, including promotions.'),
    ),
    total: v.pipe(v.number(), v.description("The item's total, including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The item's subtotal excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(v.number(), v.description('The tax total of the item including promotions.')),
    discount_total: v.pipe(v.number(), v.description('The total discount amount of the item.')),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes applied on the discounted amount.'),
    ),
    refundable_total: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total."),
    ),
    refundable_total_per_unit: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total for a single quantity."),
    ),
    product_type_id: v.pipe(v.string(), v.description("The ID of the associated product's type.")),
  }),
  v.description("The item's details."),
)

export type AdminOrderLineItem = v.InferOutput<typeof AdminOrderLineItemSchema>

export const BaseOrderShippingMethodTaxLineSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method this tax line belongs to.'),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The rate to charge.')),
    provider_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the tax provider handling the tax calculation.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
  }),
  v.description("The tax line's details."),
)

export type BaseOrderShippingMethodTaxLine = v.InferOutput<
  typeof BaseOrderShippingMethodTaxLineSchema
>

export const BaseOrderShippingMethodAdjustmentSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method this adjustment applies on.'),
    ),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the promotion applied by this adjustment.')),
    ),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
  }),
  v.description("The adjustment's adjustments."),
)

export type BaseOrderShippingMethodAdjustment = v.InferOutput<
  typeof BaseOrderShippingMethodAdjustmentSchema
>

export const BaseOrderShippingDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the new changes to the shipping method.')),
    shipping_method_id: v.pipe(v.string(), v.description('The ID of the shipping method.')),
    shipping_method: v.object({}),
    claim_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated claim.'))),
    exchange_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    ),
    return_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated return.'))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method change was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method change was updated.'),
    ),
  }),
  v.description('Details of changes to a shipping method.'),
)

export type BaseOrderShippingDetail = v.InferOutput<typeof BaseOrderShippingDetailSchema>

export const AdminOrderShippingMethodSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order the shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount includes applied taxes."),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option this method was created from.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping method's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    tax_lines: v.optional(
      v.pipe(
        v.array(BaseOrderShippingMethodTaxLineSchema),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(BaseOrderShippingMethodAdjustmentSchema),
        v.description("The shipping method's adjustments."),
      ),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's total taxes excluding promotions."),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's tax total including promotions."),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description('The total discounts applied on the shipping method.'),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The taxes applied on the discount amount.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
    detail: v.optional(BaseOrderShippingDetailSchema),
  }),
  v.description("The shipping method's details."),
)

export type AdminOrderShippingMethod = v.InferOutput<typeof AdminOrderShippingMethodSchema>

export const BaseOrderTransactionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The transaction's ID.")),
    order_id: v.pipe(v.string(), v.description('The ID of the order this transaction belongs to.')),
    amount: v.pipe(v.number(), v.description("The transaction's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The transaction's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    reference: v.pipe(
      v.picklist(['capture', 'refund']),
      v.description(
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      ),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the referenced record in the referenced table.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The transaction's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the transaction was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the transaction was updated.'),
    ),
  }),
  v.description("An order transaction's details."),
)

export type BaseOrderTransaction = v.InferOutput<typeof BaseOrderTransactionSchema>

export const BaseOrderSummarySchema = v.pipe(
  v.object({
    paid_total: v.pipe(v.number(), v.description('The total amount paid.')),
    refunded_total: v.pipe(v.number(), v.description('The total amount refunded.')),
    pending_difference: v.pipe(
      v.number(),
      v.description(
        'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
      ),
    ),
    current_order_total: v.pipe(
      v.number(),
      v.description("The order's current total, could be the total after a change in the order."),
    ),
    original_order_total: v.pipe(v.number(), v.description("The order's original total.")),
    transaction_total: v.pipe(
      v.number(),
      v.description('The total of the transactions made on the order.'),
    ),
    accounting_total: v.pipe(
      v.number(),
      v.description("The order's total without the credit-line total."),
    ),
  }),
  v.description("The order's summary details."),
)

export type BaseOrderSummary = v.InferOutput<typeof BaseOrderSummarySchema>

export const AdminRegionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The region's ID.")),
    name: v.pipe(v.string(), v.description("The region's name.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The region's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    automatic_taxes: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether taxes are applied automatically during checkout.'),
      ),
    ),
    countries: v.optional(
      v.pipe(v.array(AdminRegionCountrySchema), v.description("The region's countries.")),
    ),
    payment_providers: v.optional(
      v.pipe(v.array(AdminPaymentProviderSchema), v.description("The region's payment providers.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The region's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the region was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the region was updated.'),
      ),
    ),
  }),
  v.description("The region's details."),
)

export type AdminRegion = v.InferOutput<typeof AdminRegionSchema>

export const OrderCreditLineSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The credit line's ID.")),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    order: v.object({}),
    reference: v.pipe(
      v.string(),
      v.description(
        'The table that this credit line references. For example, `payment_collection`.',
      ),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the record in the referenced table. For example, `paycol_123`.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The credit line's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the credit line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the credit line was updated.'),
    ),
    amount: v.pipe(v.number(), v.description("The credit line's amount.")),
  }),
  v.description("The credit line's details."),
)

export type OrderCreditLine = v.InferOutput<typeof OrderCreditLineSchema>

export const AdminOrderSchema = v.pipe(
  v.object({
    payment_collections: v.pipe(
      v.array(AdminPaymentCollectionSchema),
      v.description("The order's payment collections."),
    ),
    fulfillments: v.optional(
      v.pipe(v.array(AdminOrderFulfillmentSchema), v.description("The order's fulfillments.")),
    ),
    sales_channel: v.optional(AdminSalesChannelSchema),
    customer: v.optional(AdminCustomerSchema),
    shipping_address: v.optional(AdminOrderAddressSchema),
    billing_address: v.optional(AdminOrderAddressSchema),
    id: v.pipe(v.string(), v.description("The order's ID.")),
    version: v.pipe(v.number(), v.description("The order's version.")),
    region_id: v.pipe(v.string(), v.description('The ID of the region associated with the order.')),
    customer_id: v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel the order is placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email of the customer that placed the order.'),
    ),
    currency_code: v.pipe(v.string(), v.description("The order's currency code.")),
    display_id: v.optional(v.pipe(v.number(), v.description("The order's display ID."))),
    items: v.pipe(v.array(AdminOrderLineItemSchema), v.description("The order's items.")),
    shipping_methods: v.pipe(
      v.array(AdminOrderShippingMethodSchema),
      v.description("The order's shipping methods."),
    ),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The order's payment status."),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The order's fulfillment status."),
    ),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The order's transactions.")),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes, excluding promotions."),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items excluding promotions."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items including promotions."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The order's total excluding promotions, including taxes."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The order's tax total, excluding promotions."),
    ),
    total: v.pipe(v.number(), v.description("The order's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(v.number(), v.description("The order's tax total including promotions.")),
    discount_total: v.pipe(v.number(), v.description("The order's discount or promotions total.")),
    discount_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of order's discount or promotion."),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's gift card."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes and promotions."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    shipping_tax_total: v.pipe(v.number(), v.description("The tax total of the order's shipping.")),
    original_shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes, excluding promotions."),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's shipping excluding promotions."),
    ),
    status: v.pipe(v.string(), v.description("The order's status.")),
    region: v.optional(AdminRegionSchema),
    credit_lines: v.optional(
      v.pipe(v.array(OrderCreditLineSchema), v.description("The order's credit lines.")),
    ),
    credit_line_total: v.pipe(v.number(), v.description("The order's credit line total.")),
    item_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's items."),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's shipping."),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description("The order's details."),
)

export type AdminOrder = v.InferOutput<typeof AdminOrderSchema>

export const AdminAuthorizeOrderPaymentSessionResponseSchema = v.pipe(
  v.object({
    order: AdminOrderSchema,
    is_authorized: v.pipe(
      v.boolean(),
      v.description('Whether the payment session was successfully authorized.'),
    ),
  }),
  v.description('The details of the response after authorizing a payment session for an order.'),
)

export type AdminAuthorizeOrderPaymentSessionResponse = v.InferOutput<
  typeof AdminAuthorizeOrderPaymentSessionResponseSchema
>

export const AdminBatchCreateInventoryItemLocationLevelsSchema = v.pipe(
  v.object({
    location_id: v.pipe(v.string(), v.description('The ID of the associated location.')),
    stocked_quantity: v.optional(
      v.pipe(v.number(), v.description("The inventory level's stocked quantity.")),
    ),
    incoming_quantity: v.optional(
      v.pipe(v.number(), v.description("The inventory level's incoming quantity.")),
    ),
  }),
  v.description("The inventory level's details."),
)

export type AdminBatchCreateInventoryItemLocationLevels = v.InferOutput<
  typeof AdminBatchCreateInventoryItemLocationLevelsSchema
>

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = v.pipe(
  v.object({
    location_id: v.pipe(v.string(), v.description('The ID of the associated stock location.')),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the associated inventory item.'),
    ),
    stocked_quantity: v.optional(v.pipe(v.number(), v.description('The stocked quantity.'))),
    incoming_quantity: v.optional(
      v.pipe(v.number(), v.description('The incoming quantity to be added to stock.')),
    ),
  }),
  v.description('The details of an inventory level to create.'),
)

export type AdminBatchCreateInventoryItemsLocationLevels = v.InferOutput<
  typeof AdminBatchCreateInventoryItemsLocationLevelsSchema
>

export const AdminBatchCreateVariantInventoryItemSchema = v.pipe(
  v.object({
    required_quantity: v.pipe(
      v.number(),
      v.description(
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      ),
    ),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the inventory item to associate the variant with.'),
    ),
    variant_id: v.pipe(v.string(), v.description('The ID of the variant.')),
  }),
  v.description('The associations to create between a product variant and an inventory item.'),
)

export type AdminBatchCreateVariantInventoryItem = v.InferOutput<
  typeof AdminBatchCreateVariantInventoryItemSchema
>

export const AdminBatchDeleteVariantInventoryItemSchema = v.pipe(
  v.object({
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the inventory item associated with the variant.'),
    ),
    variant_id: v.pipe(v.string(), v.description('The ID of the variant.')),
  }),
  v.description("Delete a product variant's association with an inventory item."),
)

export type AdminBatchDeleteVariantInventoryItem = v.InferOutput<
  typeof AdminBatchDeleteVariantInventoryItemSchema
>

export const AdminBatchImageVariantRequestSchema = v.pipe(
  v.partial(
    v.object({
      add: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the variant to add.'))),
        v.description('The IDs of product variants to add the image to.'),
      ),
      remove: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the variant to remove.'))),
        v.description('The IDs of product variants to remove the image from.'),
      ),
    }),
  ),
  v.description('Details of the associations between variants and a product image to manage.'),
)

export type AdminBatchImageVariantRequest = v.InferOutput<
  typeof AdminBatchImageVariantRequestSchema
>

export const AdminBatchImageVariantResponseSchema = v.pipe(
  v.object({
    added: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the variant added.'))),
      v.description('The IDs of product variants added the image to.'),
    ),
    removed: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the variant removed.'))),
      v.description('The IDs of product variants removed the image from.'),
    ),
  }),
  v.description('Result of managing the associations between variants and a product image.'),
)

export type AdminBatchImageVariantResponse = v.InferOutput<
  typeof AdminBatchImageVariantResponseSchema
>

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = v.pipe(
  v.object({
    stocked_quantity: v.optional(
      v.pipe(v.number(), v.description("The inventory level's stocked quantity.")),
    ),
    incoming_quantity: v.optional(
      v.pipe(v.number(), v.description("The inventory level's incoming quantity.")),
    ),
    location_id: v.pipe(v.string(), v.description("The associated stock location's ID.")),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the location level.'))),
  }),
  v.description("The inventory level's details."),
)

export type AdminBatchUpdateInventoryItemLocationLevels = v.InferOutput<
  typeof AdminBatchUpdateInventoryItemLocationLevelsSchema
>

export const AdminBatchInventoryItemLocationLevelsSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(AdminBatchCreateInventoryItemLocationLevelsSchema),
        v.description('The inventory levels to create.'),
      ),
      update: v.pipe(
        v.array(AdminBatchUpdateInventoryItemLocationLevelsSchema),
        v.description('The inventory levels to update.'),
      ),
      delete: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the inventory level to delete.'))),
        v.description('The inventory levels to delete.'),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
        ),
      ),
    }),
  ),
  v.description('The inventory levels to create, update, or delete.'),
)

export type AdminBatchInventoryItemLocationLevels = v.InferOutput<
  typeof AdminBatchInventoryItemLocationLevelsSchema
>

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = v.pipe(
  v.object({
    location_id: v.pipe(v.string(), v.description('The ID of the associated stock location.')),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the associated inventory item.'),
    ),
    stocked_quantity: v.optional(v.pipe(v.number(), v.description('The stocked quantity.'))),
    incoming_quantity: v.optional(
      v.pipe(v.number(), v.description('The incoming quantity to be added to stock.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description("The update's ID."))),
  }),
  v.description('The details of an inventory level to update.'),
)

export type AdminBatchUpdateInventoryItemsLocationLevels = v.InferOutput<
  typeof AdminBatchUpdateInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(AdminBatchCreateInventoryItemsLocationLevelsSchema),
        v.description('The inventory levels to create.'),
      ),
      update: v.pipe(
        v.array(AdminBatchUpdateInventoryItemsLocationLevelsSchema),
        v.description('The inventory levels to update.'),
      ),
      delete: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the inventory level to delete.'))),
        v.description('The IDs of the inventory levels to delete.'),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
        ),
      ),
    }),
  ),
  v.description('The inventory levels to manage.'),
)

export type AdminBatchInventoryItemsLocationLevels = v.InferOutput<
  typeof AdminBatchInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.array(AdminInventoryLevelSchema),
        v.description('The created inventory levels.'),
      ),
      updated: v.pipe(
        v.array(AdminInventoryLevelSchema),
        v.description('The updated inventory levels.'),
      ),
      deleted: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of a deleted inventory level.'))),
        v.description('The IDs of deleted inventory levels.'),
      ),
    }),
  ),
  v.description('The result of managing inventory levels.'),
)

export type AdminBatchInventoryItemsLocationLevelsResponse = v.InferOutput<
  typeof AdminBatchInventoryItemsLocationLevelsResponseSchema
>

export const AdminBatchLinkSchema = v.pipe(
  v.partial(
    v.object({
      add: v.pipe(
        v.array(v.pipe(v.string(), v.description("The entity's ID."))),
        v.description('The IDs of an entity to add to the other.'),
      ),
      remove: v.pipe(
        v.array(v.pipe(v.string(), v.description("The entity's ID."))),
        v.description('The IDs of an entity to remove from the other.'),
      ),
    }),
  ),
  v.description('A batch operation to manage the associations between two entities.'),
)

export type AdminBatchLink = v.InferOutput<typeof AdminBatchLinkSchema>

export const AdminCreateProductOptionSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The product option's title.")),
    values: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('An option value.'), v.metadata({ examples: ['Red'] })),
      ),
      v.description("The product option's values."),
    ),
    ranks: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
        ),
        v.metadata({ examples: [{ Small: 1, Medium: 2, Large: 3 }] }),
      ),
    ),
    is_exclusive: v.optional(
      v.pipe(v.boolean(), v.description('Whether the option is exclusive to the product.')),
    ),
  }),
  v.description("The product option's details."),
)

export type AdminCreateProductOption = v.InferOutput<typeof AdminCreateProductOptionSchema>

export const AdminCreateProductVariantPriceSchema = v.pipe(
  v.object({
    currency_code: v.pipe(v.string(), v.description("The price's currency code.")),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    min_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The minimum quantity that must be available in the cart for this price to apply.',
        ),
      ),
    ),
    max_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
        ),
      ),
    ),
    rules: v.optional(
      v.pipe(
        v.object({}),
        v.description("The price's rules."),
        v.metadata({ examples: [{ region_id: 'reg_123' }] }),
      ),
    ),
  }),
  v.description("The details of a variant's price."),
)

export type AdminCreateProductVariantPrice = v.InferOutput<
  typeof AdminCreateProductVariantPriceSchema
>

export const AdminCreateProductVariantInventoryKitSchema = v.pipe(
  v.object({
    inventory_item_id: v.pipe(v.string(), v.description("The inventory item's ID.")),
    required_quantity: v.pipe(
      v.number(),
      v.description(
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      ),
    ),
  }),
  v.description("The details of a variant's inventory item."),
)

export type AdminCreateProductVariantInventoryKit = v.InferOutput<
  typeof AdminCreateProductVariantInventoryKitSchema
>

export const AdminCreateProductVariantSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The variant's title.")),
    sku: v.optional(v.pipe(v.string(), v.description("The variant's SKU."))),
    ean: v.optional(v.pipe(v.string(), v.description("The variant's EAN."))),
    upc: v.optional(v.pipe(v.string(), v.description("The variant's UPC."))),
    barcode: v.optional(v.pipe(v.string(), v.description("The variant's barcode."))),
    hs_code: v.optional(v.pipe(v.string(), v.description("The variant's HS code."))),
    mid_code: v.optional(v.pipe(v.string(), v.description("The variant's MID code."))),
    allow_backorder: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Whether it's allowed to order this variant when it's out of stock."),
      ),
    ),
    manage_inventory: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
        ),
      ),
    ),
    variant_rank: v.optional(
      v.pipe(
        v.number(),
        v.description('The sorting order of the variant among other variants in the product.'),
      ),
    ),
    weight: v.optional(v.pipe(v.number(), v.description("The variant's weight."))),
    length: v.optional(v.pipe(v.number(), v.description("The variant's length."))),
    height: v.optional(v.pipe(v.number(), v.description("The variant's height."))),
    width: v.optional(v.pipe(v.number(), v.description("The variant's width."))),
    origin_country: v.optional(v.pipe(v.string(), v.description("The variant's origin country."))),
    material: v.optional(v.pipe(v.string(), v.description("The variant's material."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The variant's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    prices: v.pipe(
      v.array(AdminCreateProductVariantPriceSchema),
      v.description("The variant's prices."),
    ),
    options: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The variant's options, where the key is an option's name, and the value is the option's value.",
        ),
        v.metadata({ examples: [{ Color: 'Black' }] }),
      ),
    ),
    inventory_items: v.optional(
      v.pipe(
        v.array(AdminCreateProductVariantInventoryKitSchema),
        v.description("The variant's inventory items to create."),
      ),
    ),
  }),
  v.description("The product variant's details."),
)

export type AdminCreateProductVariant = v.InferOutput<typeof AdminCreateProductVariantSchema>

export const AdminCreateProductSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The product's title.")),
    subtitle: v.optional(v.pipe(v.string(), v.description("The product's subtitle."))),
    description: v.optional(v.pipe(v.string(), v.description("The product's description."))),
    is_giftcard: v.optional(
      v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
    ),
    discountable: v.optional(
      v.pipe(v.boolean(), v.description('Whether the product is discountable.')),
    ),
    images: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ url: v.pipe(v.string(), v.description("The image's URL.")) }),
            v.description("A product's image details."),
          ),
        ),
        v.description("The product's images."),
      ),
    ),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The URL of the product's thumbnail."))),
    handle: v.optional(v.pipe(v.string(), v.description("The product's handle."))),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'proposed', 'published', 'rejected']),
        v.description("The product's status."),
      ),
    ),
    type_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the type the product belongs to.')),
    ),
    collection_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the collection the product belongs to.')),
    ),
    categories: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The category's ID.")) }),
            v.description("A category's details."),
          ),
        ),
        v.description('The categories the product belongs to.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The tag's ID.")) }),
            v.description("A tag's details."),
          ),
        ),
        v.description("The product's tags."),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              AdminCreateProductOptionSchema,
              v.pipe(
                v.object({
                  id: v.pipe(v.string(), v.description("The option's ID.")),
                  value_ids: v.optional(
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("The value's ID."))),
                      v.description(
                        'The IDs of the option values to associate with the product. This is useful to associate specific values from a global option.',
                      ),
                    ),
                  ),
                }),
                v.description('Existing global options to associate with the product.'),
              ),
            ]),
            v.description("The product option's details."),
          ),
        ),
        v.description("The product's options."),
      ),
    ),
    variants: v.optional(
      v.pipe(v.array(AdminCreateProductVariantSchema), v.description("The product's variants.")),
    ),
    sales_channels: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The sales channel's ID.")) }),
            v.description("A sales channel's details."),
          ),
        ),
        v.description('The sales channels the product is available in.'),
      ),
    ),
    weight: v.optional(v.pipe(v.number(), v.description("The product's weight."))),
    length: v.optional(v.pipe(v.number(), v.description("The product's length."))),
    height: v.optional(v.pipe(v.number(), v.description("The product's height."))),
    width: v.optional(v.pipe(v.number(), v.description("The product's width."))),
    hs_code: v.optional(v.pipe(v.string(), v.description("The product's HS code."))),
    mid_code: v.optional(v.pipe(v.string(), v.description("The product's MID code."))),
    origin_country: v.optional(v.pipe(v.string(), v.description("The product's origin country."))),
    material: v.optional(v.pipe(v.string(), v.description("The product's material."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the product in an external or third-party system.'),
      ),
    ),
    shipping_profile_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the product's shipping profile.")),
    ),
  }),
  v.description("The product's details."),
)

export type AdminCreateProduct = v.InferOutput<typeof AdminCreateProductSchema>

export const AdminUpdateProductVariantSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description("The product variant's title.")),
      sku: v.pipe(v.string(), v.description("The product variant's SKU.")),
      ean: v.pipe(v.string(), v.description("The product variant's EAN.")),
      upc: v.pipe(v.string(), v.description("The product variant's UPC.")),
      barcode: v.pipe(v.string(), v.description("The product variant's barcode.")),
      hs_code: v.pipe(v.string(), v.description("The product variant's HS code.")),
      mid_code: v.pipe(v.string(), v.description("The product variant's MID code.")),
      allow_backorder: v.pipe(
        v.boolean(),
        v.description("Whether customers can order the variant even if it's not in stock."),
      ),
      manage_inventory: v.pipe(
        v.boolean(),
        v.description(
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
        ),
      ),
      variant_rank: v.pipe(
        v.number(),
        v.description("The product variant's rank among its siblings."),
      ),
      weight: v.pipe(v.number(), v.description("The product variant's weight.")),
      length: v.pipe(v.number(), v.description("The product variant's length.")),
      height: v.pipe(v.number(), v.description("The product variant's height.")),
      width: v.pipe(v.number(), v.description("The product variant's width.")),
      origin_country: v.pipe(v.string(), v.description("The product variant's origin country.")),
      material: v.pipe(v.string(), v.description("The product variant's material.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The product variant's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      prices: v.pipe(
        v.array(AdminCreateProductVariantPriceSchema),
        v.description("The product variant's prices."),
      ),
      options: v.pipe(v.object({}), v.description("The product variant's options.")),
    }),
  ),
  v.description('The properties to update of a product variant.'),
)

export type AdminUpdateProductVariant = v.InferOutput<typeof AdminUpdateProductVariantSchema>

export const AdminBatchUpdateProductSchema = v.pipe(
  v.object({
    title: v.optional(v.pipe(v.string(), v.description("The product's title."))),
    subtitle: v.optional(v.pipe(v.string(), v.description("The product's subtitle."))),
    description: v.optional(v.pipe(v.string(), v.description("The product's description."))),
    is_giftcard: v.optional(
      v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
    ),
    discountable: v.optional(
      v.pipe(v.boolean(), v.description('Whether discounts can be applied on the product.')),
    ),
    images: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              url: v.pipe(v.string(), v.description("The image's URL.")),
              id: v.optional(v.pipe(v.string(), v.description("The image's ID."))),
            }),
            v.description("The image's details."),
          ),
        ),
        v.description("The product's images."),
      ),
    ),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The product's thumbnail URL."))),
    handle: v.optional(v.pipe(v.string(), v.description("The product's unique handle."))),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'proposed', 'published', 'rejected']),
        v.description("The product's status."),
      ),
    ),
    type_id: v.optional(v.pipe(v.string(), v.description("The ID of the product's type."))),
    collection_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the product's collection.")),
    ),
    categories: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The category's ID.")) }),
            v.description("The product's category."),
          ),
        ),
        v.description("The product's categories."),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The tag's ID.")) }),
            v.description("The product's tag."),
          ),
        ),
        v.description("The product's tags."),
      ),
    ),
    variants: v.optional(
      v.pipe(
        v.array(v.union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema])),
        v.description(
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
        ),
      ),
    ),
    sales_channels: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The sales channel's ID.")) }),
            v.description("The sales channel's details."),
          ),
        ),
        v.description('The sales channels that the product is available in.'),
      ),
    ),
    weight: v.optional(v.pipe(v.number(), v.description("The product's weight."))),
    length: v.optional(v.pipe(v.number(), v.description("The product's length."))),
    height: v.optional(v.pipe(v.number(), v.description("The product's height."))),
    width: v.optional(v.pipe(v.number(), v.description("The product's width."))),
    hs_code: v.optional(v.pipe(v.string(), v.description("The product's HS code."))),
    mid_code: v.optional(v.pipe(v.string(), v.description("The product's MID code."))),
    origin_country: v.optional(v.pipe(v.string(), v.description("The product's origin country."))),
    material: v.optional(v.pipe(v.string(), v.description("The product's material."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the product in an external or third-party system.'),
      ),
    ),
    id: v.pipe(v.string(), v.description("The product's ID.")),
    shipping_profile_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the product's shipping profile.")),
    ),
    option_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description("The product option's ID."))),
        v.description("The ID of the product's options."),
      ),
    ),
  }),
  v.description("The product's details."),
)

export type AdminBatchUpdateProduct = v.InferOutput<typeof AdminBatchUpdateProductSchema>

export const AdminBatchProductRequestSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(v.array(AdminCreateProductSchema), v.description('The products to create.')),
      update: v.pipe(
        v.array(AdminBatchUpdateProductSchema),
        v.description('The products to update.'),
      ),
      delete: v.pipe(
        v.array(v.pipe(v.string(), v.description("A product's ID."))),
        v.description('The products to delete.'),
      ),
    }),
  ),
  v.description('The products to create, update, or delete.'),
)

export type AdminBatchProductRequest = v.InferOutput<typeof AdminBatchProductRequestSchema>

export const AdminBatchProductResponseSchema = v.pipe(
  v.object({
    created: v.pipe(v.array(AdminProductSchema), v.description('The created products')),
    updated: v.pipe(v.array(AdminProductSchema), v.description('The updated products.')),
    deleted: v.pipe(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.description('The ID of a deleted product.'))),
          v.description('The IDs of deleted products.'),
        ),
        object: v.pipe(
          v.optional(v.string(), 'product'),
          v.description('The name of the deleted objects.'),
        ),
        deleted: v.pipe(v.boolean(), v.description('Whether the products were deleted.')),
      }),
      v.description("The deleted products' details."),
    ),
  }),
  v.description('The details of the products created, updated, or deleted.'),
)

export type AdminBatchProductResponse = v.InferOutput<typeof AdminBatchProductResponseSchema>

export const AdminUpdateProductVariantPriceSchema = v.pipe(
  v.partial(
    v.object({
      currency_code: v.pipe(v.string(), v.description("The price's currency code.")),
      amount: v.pipe(v.number(), v.description("The price's amount.")),
      min_quantity: v.pipe(
        v.number(),
        v.description(
          'The minimum quantity that must be available in the cart for this price to apply.',
        ),
      ),
      max_quantity: v.pipe(
        v.number(),
        v.description(
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
        ),
      ),
      rules: v.pipe(
        v.object({}),
        v.description("The price's rules."),
        v.metadata({ examples: [{ region_id: 'reg_123' }] }),
      ),
      id: v.pipe(v.string(), v.description("The price's ID.")),
    }),
  ),
  v.description("The details of a variant's price."),
)

export type AdminUpdateProductVariantPrice = v.InferOutput<
  typeof AdminUpdateProductVariantPriceSchema
>

export const AdminBatchUpdateProductVariantSchema = v.pipe(
  v.object({
    title: v.optional(v.pipe(v.string(), v.description("The product variant's title."))),
    sku: v.optional(v.pipe(v.string(), v.description("The product variant's SKU."))),
    ean: v.optional(v.pipe(v.string(), v.description("The product variant's EAN."))),
    upc: v.optional(v.pipe(v.string(), v.description("The product variant's UPC."))),
    barcode: v.optional(v.pipe(v.string(), v.description("The product variant's barcode."))),
    hs_code: v.optional(v.pipe(v.string(), v.description("The product variant's HS code."))),
    mid_code: v.optional(v.pipe(v.string(), v.description("The product variant's MID code."))),
    allow_backorder: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Whether customers can order the variant even if it's not in stock."),
      ),
    ),
    manage_inventory: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
        ),
      ),
    ),
    variant_rank: v.optional(
      v.pipe(v.number(), v.description("The product variant's rank among its siblings.")),
    ),
    weight: v.optional(v.pipe(v.number(), v.description("The product variant's weight."))),
    length: v.optional(v.pipe(v.number(), v.description("The product variant's length."))),
    height: v.optional(v.pipe(v.number(), v.description("The product variant's height."))),
    width: v.optional(v.pipe(v.number(), v.description("The product variant's width."))),
    origin_country: v.optional(
      v.pipe(v.string(), v.description("The product variant's origin country.")),
    ),
    material: v.optional(v.pipe(v.string(), v.description("The product variant's material."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product variant's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    prices: v.optional(
      v.pipe(
        v.array(AdminUpdateProductVariantPriceSchema),
        v.description("The product variant's prices."),
      ),
    ),
    options: v.optional(v.pipe(v.object({}), v.description("The product variant's options."))),
    id: v.pipe(v.string(), v.description("The update's ID.")),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The variant's thumbnail."))),
  }),
  v.description('The properties to update of a product variant.'),
)

export type AdminBatchUpdateProductVariant = v.InferOutput<
  typeof AdminBatchUpdateProductVariantSchema
>

export const AdminBatchProductVariantRequestSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(AdminCreateProductVariantSchema),
        v.description('The product variants to create.'),
      ),
      update: v.pipe(
        v.array(AdminBatchUpdateProductVariantSchema),
        v.description('The product variants to update.'),
      ),
      delete: v.pipe(
        v.array(v.pipe(v.string(), v.description("A product variant's ID."))),
        v.description('The product variants to delete.'),
      ),
    }),
  ),
  v.description('The product variants to create, update, or delete.'),
)

export type AdminBatchProductVariantRequest = v.InferOutput<
  typeof AdminBatchProductVariantRequestSchema
>

export const AdminBatchProductVariantResponseSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.array(AdminProductVariantSchema),
      v.description('The created product variants.'),
    ),
    updated: v.pipe(
      v.array(AdminProductVariantSchema),
      v.description('The updated product variants.'),
    ),
    deleted: v.pipe(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.description('The ID of a deleted variant.'))),
          v.description('The IDs of the deleted product variants.'),
        ),
        object: v.pipe(
          v.optional(v.string(), 'variant'),
          v.description('The name of the deleted objects.'),
        ),
        deleted: v.pipe(v.boolean(), v.description('Whether the product variants were deleted.')),
      }),
      v.description('The details of the deleted product variants.'),
    ),
  }),
  v.description('The details of the product variants created, updated, or deleted.'),
)

export type AdminBatchProductVariantResponse = v.InferOutput<
  typeof AdminBatchProductVariantResponseSchema
>

export const AdminPropertyLabelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The property label's ID.")),
    entity: v.pipe(v.string(), v.description('The entity the property label belongs to.')),
    property: v.pipe(v.string(), v.description('The property the label is associated with.')),
    label: v.pipe(v.string(), v.description('The label for the property.')),
    description: v.optional(v.pipe(v.string(), v.description("The property label's description."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the property label was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the property label was last updated.'),
    ),
  }),
  v.description("The property label's details."),
)

export type AdminPropertyLabel = v.InferOutput<typeof AdminPropertyLabelSchema>

export const AdminBatchPropertyLabelResponseSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.array(AdminPropertyLabelSchema),
      v.description('The created property labels.'),
    ),
    updated: v.pipe(
      v.array(AdminPropertyLabelSchema),
      v.description('The updated property labels.'),
    ),
    deleted: v.pipe(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the deleted property label.')),
            object: v.pipe(v.string(), v.description('The type of the deleted object.')),
            deleted: v.pipe(
              v.boolean(),
              v.description('Indicates if the property label was deleted.'),
            ),
          }),
          v.description('Details of a deleted property label.'),
        ),
      ),
      v.description('The deleted property labels.'),
    ),
  }),
  v.description('The response of managing property labels.'),
)

export type AdminBatchPropertyLabelResponse = v.InferOutput<
  typeof AdminBatchPropertyLabelResponseSchema
>

export const AdminBatchPropertyLabelsSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(
          v.pipe(
            v.object({
              entity: v.pipe(
                v.string(),
                v.description('The name of the entity the property label belongs to.'),
              ),
              property: v.pipe(v.string(), v.description('The property the label is for.')),
              label: v.pipe(v.string(), v.description('The label to use for the property.')),
              description: v.optional(
                v.pipe(v.string(), v.description('The description of the property label.')),
              ),
            }),
            v.description('The details of a property label to create.'),
          ),
        ),
        v.description('The property labels to create.'),
      ),
      update: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the property label to update.')),
              label: v.optional(
                v.pipe(v.string(), v.description('The updated label of the property label.')),
              ),
              description: v.optional(
                v.pipe(v.string(), v.description('The updated description of the property label.')),
              ),
            }),
            v.description('The details of a property label to update.'),
          ),
        ),
        v.description('The property labels to update.'),
      ),
      delete: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the property label to delete.'))),
        v.description('The property labels to delete.'),
      ),
    }),
  ),
  v.description('The property labels to manage.'),
)

export type AdminBatchPropertyLabels = v.InferOutput<typeof AdminBatchPropertyLabelsSchema>

export const AdminCreateTranslationSettingsSchema = v.pipe(
  v.object({
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type to create the translation settings for.'),
      v.metadata({ examples: ['product'] }),
    ),
    fields: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('A field to support translations for.'),
          v.metadata({ examples: ['title'] }),
        ),
      ),
      v.description('The fields to support translations for.'),
    ),
    is_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether translations are active for the given entity type.'),
      ),
    ),
  }),
  v.description('The translation settings to create.'),
)

export type AdminCreateTranslationSettings = v.InferOutput<
  typeof AdminCreateTranslationSettingsSchema
>

export const AdminUpdateTranslationSettingsSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the translation settings to update.')),
    entity_type: v.optional(
      v.pipe(v.string(), v.description('The entity type to update the translation settings for.')),
    ),
    fields: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('A field to update translations for.'))),
        v.description('The fields to update translations for.'),
      ),
    ),
    is_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether translations are active for the given entity type.'),
      ),
    ),
  }),
  v.description('The translation settings to update.'),
)

export type AdminUpdateTranslationSettings = v.InferOutput<
  typeof AdminUpdateTranslationSettingsSchema
>

export const AdminBatchTranslationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(AdminCreateTranslationSettingsSchema),
        v.description('The translation settings to create.'),
      ),
      update: v.pipe(
        v.array(AdminUpdateTranslationSettingsSchema),
        v.description('The translation settings to update.'),
      ),
      delete: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('The IDs of the translation settings to delete.')),
        ),
        v.description('The translation settings to delete.'),
      ),
    }),
  ),
  v.description('The translation settings to create, update, or delete in batch.'),
)

export type AdminBatchTranslationSettings = v.InferOutput<
  typeof AdminBatchTranslationSettingsSchema
>

export const AdminTranslationSettingsSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the translation settings.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the translation settings was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the translation settings was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the translation settings was deleted.'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type the translation settings are for.'),
      v.metadata({ examples: ['product'] }),
    ),
    fields: v.pipe(
      v.array(v.pipe(v.string(), v.description('A field supported for translations.'))),
      v.description('The fields supported for translations.'),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description('Whether translations are active for the given entity type.'),
    ),
  }),
  v.description('The translation settings details.'),
)

export type AdminTranslationSettings = v.InferOutput<typeof AdminTranslationSettingsSchema>

export const AdminBatchTranslationSettingsResponseSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.array(AdminTranslationSettingsSchema),
      v.description('The created translation settings.'),
    ),
    updated: v.pipe(
      v.array(AdminTranslationSettingsSchema),
      v.description('The updated translation settings.'),
    ),
    deleted: v.pipe(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.description('The ID of a deleted translation settings.'))),
          v.description('The IDs of the deleted translation settings.'),
        ),
        object: v.pipe(v.string(), v.description('The type of object deleted.')),
        deleted: v.pipe(v.boolean(), v.description('Whether the deletion was successful.')),
      }),
      v.description('The deletion result.'),
    ),
  }),
  v.description('The result of managing the translation settings in batch.'),
)

export type AdminBatchTranslationSettingsResponse = v.InferOutput<
  typeof AdminBatchTranslationSettingsResponseSchema
>

export const AdminBatchUpdateVariantInventoryItemSchema = v.pipe(
  v.object({
    required_quantity: v.pipe(
      v.number(),
      v.description(
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      ),
    ),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the inventory item the variant is associated with.'),
    ),
    variant_id: v.pipe(v.string(), v.description('The ID of the variant.')),
  }),
  v.description("Update a product variant's association with an inventory item."),
)

export type AdminBatchUpdateVariantInventoryItem = v.InferOutput<
  typeof AdminBatchUpdateVariantInventoryItemSchema
>

export const AdminBatchVariantImagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      add: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the image to add.'))),
        v.description('The IDs of product images to add to the variant.'),
      ),
      remove: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the image to remove.'))),
        v.description('The IDs of product images to remove from the variant.'),
      ),
    }),
  ),
  v.description('Details of the associations between images and a product variant to manage.'),
)

export type AdminBatchVariantImagesRequest = v.InferOutput<
  typeof AdminBatchVariantImagesRequestSchema
>

export const AdminBatchVariantImagesResponseSchema = v.pipe(
  v.object({
    added: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the image added.'))),
      v.description('The IDs of product images added to the variant.'),
    ),
    removed: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the image removed.'))),
      v.description('The IDs of product images removed from the variant.'),
    ),
  }),
  v.description('Result of managing the associations between images and a product variant.'),
)

export type AdminBatchVariantImagesResponse = v.InferOutput<
  typeof AdminBatchVariantImagesResponseSchema
>

export const AdminBatchVariantInventoryItemsSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        v.array(AdminBatchCreateVariantInventoryItemSchema),
        v.description('The associations to create between product variants and inventory items.'),
      ),
      update: v.pipe(
        v.array(AdminBatchUpdateVariantInventoryItemSchema),
        v.description('The product variants to update their association with inventory items.'),
      ),
      delete: v.pipe(
        v.array(AdminBatchDeleteVariantInventoryItemSchema),
        v.description('The product variants to delete their association with inventory items.'),
      ),
    }),
  ),
  v.description('The product variant inventories to manage.'),
)

export type AdminBatchVariantInventoryItems = v.InferOutput<
  typeof AdminBatchVariantInventoryItemsSchema
>

export const AdminCampaignSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The campaign's ID.")),
    name: v.pipe(v.string(), v.description("The campaign's name.")),
    description: v.pipe(v.string(), v.description("The campaign's description.")),
    currency: v.pipe(v.string(), v.description("The campaign's currency.")),
    campaign_identifier: v.pipe(v.string(), v.description("The campaign's identifier.")),
    starts_at: v.pipe(v.string(), v.description('The date and time that the campaign starts.')),
    ends_at: v.pipe(v.string(), v.description('The date and time that the campaign ends.')),
    budget: v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description("The budget's ID.")),
        type: v.pipe(
          v.picklist(['spend', 'usage']),
          v.description(
            "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
          ),
        ),
        currency_code: v.pipe(v.string(), v.description("The budget's currency code.")),
        limit: v.pipe(v.number(), v.description("The budget's limit.")),
        used: v.pipe(
          v.number(),
          v.description(
            "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
          ),
        ),
        attribute: v.pipe(
          v.string(),
          v.description('The cart attribute to limit the budget by.'),
          v.metadata({
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/promotion/campaign#attribute-based-budgets',
            },
          }),
        ),
      }),
      v.description("The campaign's budget."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the campaign was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the campaign was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the campaign was deleted.'),
    ),
  }),
  v.description("The campaign's details."),
)

export type AdminCampaign = v.InferOutput<typeof AdminCampaignSchema>

export const AdminCampaignResponseSchema = v.pipe(
  v.object({ campaign: AdminCampaignSchema }),
  v.description("The campaign's details."),
)

export type AdminCampaignResponse = v.InferOutput<typeof AdminCampaignResponseSchema>

export const AdminCapturePaymentSchema = v.pipe(
  v.partial(v.object({ amount: v.pipe(v.number(), v.description('The amount to capture.')) })),
  v.description("The payment's details."),
)

export type AdminCapturePayment = v.InferOutput<typeof AdminCapturePaymentSchema>

export const BaseClaimItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The claim item's ID.")),
    claim_id: v.pipe(v.string(), v.description('The ID of the claim this item belongs to.')),
    order_id: v.pipe(v.string(), v.description('The ID of the order this item belongs to.')),
    item_id: v.pipe(v.string(), v.description('The ID of the item in the order.')),
    quantity: v.pipe(v.number(), v.description('The quantity claimed.')),
    reason: v.pipe(
      v.picklist(['missing_item', 'wrong_item', 'production_failure', 'other']),
      v.description("The claim's reason."),
    ),
    raw_quantity: v.pipe(
      v.object({
        value: v.union([
          v.pipe(v.string(), v.description("The raw quantity's value.")),
          v.pipe(v.number(), v.description("The raw quantity's value.")),
        ]),
      }),
      v.description('The quantity claimed.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the claim was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the claim was updated.'),
      ),
    ),
    item: v.optional(AdminOrderLineItemSchema),
  }),
  v.description("The claim item's details."),
)

export type BaseClaimItem = v.InferOutput<typeof BaseClaimItemSchema>

export const AdminReturnItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return item's ID.")),
    quantity: v.pipe(v.number(), v.description("The return item's quantity.")),
    received_quantity: v.pipe(
      v.number(),
      v.description(
        'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
      ),
    ),
    damaged_quantity: v.pipe(
      v.number(),
      v.description(
        "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
      ),
    ),
    reason_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the return reason associated with the item.')),
    ),
    note: v.optional(v.pipe(v.string(), v.description('A note about why the item was returned.'))),
    item_id: v.pipe(v.string(), v.description('The ID of the associated order item.')),
    return_id: v.pipe(
      v.string(),
      v.description('The ID of the return this return item belongs to.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The return item's details."),
)

export type AdminReturnItem = v.InferOutput<typeof AdminReturnItemSchema>

export const AdminReturnSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return's ID.")),
    status: v.optional(
      v.pipe(
        v.picklist(['canceled', 'requested', 'received', 'partially_received']),
        v.description("The return's status."),
      ),
    ),
    refund_amount: v.optional(
      v.pipe(v.number(), v.description('The amount refunded by this return.')),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    items: v.pipe(v.array(AdminReturnItemSchema), v.description("The return's items.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return was created.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return was canceled.'),
    ),
    exchange_id: v.optional(v.pipe(v.string(), v.description("The return's exchange id."))),
    location_id: v.optional(v.pipe(v.string(), v.description("The return's location id."))),
    claim_id: v.optional(v.pipe(v.string(), v.description("The return's claim id."))),
    order_version: v.pipe(v.number(), v.description("The return's order version.")),
    display_id: v.pipe(v.number(), v.description("The return's display id.")),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the customer should receive notifications about the return's updates.",
        ),
      ),
    ),
    received_at: v.pipe(v.string(), v.description('The date the return was received.')),
    created_by: v.pipe(v.string(), v.description('The ID of the user that created the return.')),
    requested_at: v.pipe(v.string(), v.description('The date the return was requested.')),
  }),
  v.description("The return's details."),
)

export type AdminReturn = v.InferOutput<typeof AdminReturnSchema>

export const AdminClaimSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The claim's ID.")),
    order_id: v.pipe(v.string(), v.description('The ID of the order associated with the claim.')),
    claim_items: v.pipe(
      v.array(BaseClaimItemSchema),
      v.description('The order items targetted by the claim.'),
    ),
    additional_items: v.pipe(
      v.array(BaseClaimItemSchema),
      v.description('The outbound or new items of the claim.'),
    ),
    return: AdminReturnSchema,
    return_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated return.'))),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the customer should be notified about changes in the claim.'),
      ),
    ),
    refund_amount: v.optional(v.pipe(v.number(), v.description('The amount to be refunded.'))),
    display_id: v.pipe(v.number(), v.description("The claim's display ID.")),
    shipping_methods: v.optional(
      v.pipe(
        v.array(AdminOrderShippingMethodSchema),
        v.description("The claim's shipping methods."),
      ),
    ),
    transactions: v.optional(
      v.pipe(
        v.array(BaseOrderTransactionSchema),
        v.description("The claim's transactions."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
            description: 'Learn more about transactions of orders and associated models.',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The claim's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The claim's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The claim's update date."),
    ),
    order: AdminOrderSchema,
    type: v.pipe(v.picklist(['replace', 'refund']), v.description("The claim's type.")),
    order_version: v.pipe(
      v.string(),
      v.description('The version of the order when the claim is applied.'),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the claim.')),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the claim was canceled.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the claim was deleted.'),
      ),
    ),
  }),
  v.description("The claim's details."),
)

export type AdminClaim = v.InferOutput<typeof AdminClaimSchema>

export const AdminClaimAddOutboundShippingSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(v.number(), v.description('Set a custom price for the shipping method.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note only viewed by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details of the shipping method used to ship outbound items.'),
)

export type AdminClaimAddOutboundShipping = v.InferOutput<
  typeof AdminClaimAddOutboundShippingSchema
>

export const AdminClaimDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The claim's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'claim'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the claim was deleted.')),
  }),
  v.description('The details of the deleted claim.'),
)

export type AdminClaimDeleteResponse = v.InferOutput<typeof AdminClaimDeleteResponseSchema>

export const AdminClaimListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    claims: v.pipe(v.array(AdminClaimSchema), v.description('The list of claims.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of claims.'),
)

export type AdminClaimListResponse = v.InferOutput<typeof AdminClaimListResponseSchema>

export const OrderAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer the address belongs to.')),
    ),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
    ),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's lower-case ISO 3166-2 province code."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The address's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description("The address's details."),
)

export type OrderAddress = v.InferOutput<typeof OrderAddressSchema>

export const OrderLineItemTaxLineSchema = v.pipe(
  v.object({
    item: v.object({}),
    item_id: v.pipe(
      v.string(),
      v.description('The ID of the line item that the tax line belongs to.'),
    ),
    total: v.pipe(v.number(), v.description("The item's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The rate to charge.')),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the tax provider used to calculate the tax lines.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
    data: v.optional(v.pipe(v.object({}), v.description("The tax line's data."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tax line's metadata, can hold custom key-value pairs."),
      ),
    ),
  }),
  v.description("The line item tax line's details."),
)

export type OrderLineItemTaxLine = v.InferOutput<typeof OrderLineItemTaxLineSchema>

export const OrderLineItemAdjustmentSchema = v.pipe(
  v.object({
    item: v.object({}),
    item_id: v.pipe(v.string(), v.description('The ID of the item this adjustment is for.')),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the promotion applied by this adjustment.')),
    ),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
    version: v.pipe(v.number(), v.description("The adjustment's version.")),
  }),
  v.description("The line item adjustment's details."),
)

export type OrderLineItemAdjustment = v.InferOutput<typeof OrderLineItemAdjustmentSchema>

export const OrderItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    item_id: v.pipe(v.string(), v.description('The ID of the associated line item.')),
    item: v.object({}),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    fulfilled_quantity: v.pipe(v.number(), v.description("The item's fulfilled quantity.")),
    delivered_quantity: v.pipe(v.number(), v.description("The item's delivered quantity.")),
    shipped_quantity: v.pipe(v.number(), v.description("The item's shipped quantity.")),
    return_requested_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's requested to be returned."),
    ),
    return_received_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's received through a return."),
    ),
    return_dismissed_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's returned but dismissed because it's damaged."),
    ),
    written_off_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's removed due to an order change."),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The item's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
  }),
  v.description("The order item's detail."),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const OrderLineItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    subtitle: v.optional(v.pipe(v.string(), v.description("The item's subtitle."))),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The item's thumbnail URL."))),
    variant_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated variant.'))),
    product_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated product.'))),
    product_title: v.optional(v.pipe(v.string(), v.description("The item's product title."))),
    product_description: v.optional(
      v.pipe(v.string(), v.description("The item's product description.")),
    ),
    product_subtitle: v.optional(v.pipe(v.string(), v.description("The item's product subtitle."))),
    product_type: v.optional(
      v.pipe(v.string(), v.description("The ID of the associated product's type.")),
    ),
    product_collection: v.optional(
      v.pipe(v.string(), v.description("The ID of the associated product's collection.")),
    ),
    product_handle: v.optional(v.pipe(v.string(), v.description("The item's product handle."))),
    variant_sku: v.optional(v.pipe(v.string(), v.description("The item's variant SKU."))),
    variant_barcode: v.optional(v.pipe(v.string(), v.description("The item's variant barcode."))),
    variant_title: v.optional(v.pipe(v.string(), v.description("The item's variant title."))),
    variant_option_values: v.optional(
      v.pipe(
        v.object({}),
        v.description("The associated variant's values for the associated product's options."),
        v.metadata({ examples: [{ Color: 'Red' }] }),
      ),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
    is_discountable: v.pipe(v.boolean(), v.description('Whether the item is discountable.')),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the item's price includes taxes."),
    ),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    unit_price: v.pipe(v.number(), v.description("The item's price for a single quantity.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    tax_lines: v.optional(
      v.pipe(v.array(OrderLineItemTaxLineSchema), v.description("The item's tax lines.")),
    ),
    adjustments: v.optional(
      v.pipe(v.array(OrderLineItemAdjustmentSchema), v.description("The item's adjustments.")),
    ),
    detail: OrderItemSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The item's total including taxes and promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item excluding promotions.'),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The item's total for a single quantity, including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description(
        "The item's total for a single quantity, excluding taxes and including promotions.",
      ),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of a single quantity of the item, including promotions.'),
    ),
    total: v.pipe(v.number(), v.description("The item's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, including promotions.'),
    ),
    discount_total: v.pipe(v.number(), v.description("The item's discount total.")),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes on the discounted amount.'),
    ),
    refundable_total: v.pipe(
      v.number(),
      v.description('The total amount of the item that can be refunded.'),
    ),
    refundable_total_per_unit: v.pipe(
      v.number(),
      v.description('The total amount that can be refunded of a single quantity of the item.'),
    ),
    product_type_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the associated product's type.")),
    ),
    is_giftcard: v.pipe(v.boolean(), v.description('Whether the item is a gift card.')),
    line_item_metadata: v.optional(
      v.pipe(v.object({}), v.description("Custom key-value pairs on the order's line items.")),
    ),
    is_custom_price: v.pipe(
      v.boolean(),
      v.description("Indicates whether the line item's unit price is a custom price."),
    ),
  }),
  v.description("The order line item's details."),
)

export type OrderLineItem = v.InferOutput<typeof OrderLineItemSchema>

export const OrderShippingMethodTaxLineSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method that this tax line is for.'),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The rate to charge.')),
    provider_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the tax provider used to calculate taxes.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
    data: v.optional(v.pipe(v.object({}), v.description("The tax line's data."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tax line's metadata. Can hold custom key-value pairs."),
      ),
    ),
  }),
  v.description("The shipping method tax line's details."),
)

export type OrderShippingMethodTaxLine = v.InferOutput<typeof OrderShippingMethodTaxLineSchema>

export const OrderShippingMethodAdjustmentSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method this adjustment is for.'),
    ),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the promotion this adjustment applies.')),
    ),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
    version: v.pipe(v.number(), v.description("The adjustment's version.")),
  }),
  v.description("The shipping method adjustment's details."),
)

export type OrderShippingMethodAdjustment = v.InferOutput<
  typeof OrderShippingMethodAdjustmentSchema
>

export const OrderShippingMethodSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order that the shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount includes taxes."),
    ),
    shipping_option_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the shipping option this method was created from.'),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/concepts#data-property',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    tax_lines: v.optional(
      v.pipe(
        v.array(OrderShippingMethodTaxLineSchema),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(OrderShippingMethodAdjustmentSchema),
        v.description("The shipping method's adjustments."),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's subtotal excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the shipping method excluding promotions.'),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the shipping method, including promotions.'),
    ),
    discount_total: v.pipe(v.number(), v.description("The shipping method's discount total.")),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the discount amount.'),
    ),
    is_custom_amount: v.pipe(
      v.boolean(),
      v.description('Whether the shipping method price is custom amount or not.'),
    ),
  }),
  v.description("The shipping method's details."),
)

export type OrderShippingMethod = v.InferOutput<typeof OrderShippingMethodSchema>

export const OrderTransactionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The transaction's ID.")),
    order_id: v.pipe(v.string(), v.description('The ID of the order this transaction belongs to.')),
    amount: v.pipe(v.number(), v.description("The transaction's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The transaction's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    reference: v.pipe(
      v.picklist(['capture', 'refund']),
      v.description(
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      ),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the referenced record in the referenced table.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The transaction's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the transaction was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the transaction was updated.'),
    ),
    order: v.object({}),
    version: v.pipe(
      v.number(),
      v.description('The order version that the transaction belongs to.'),
    ),
  }),
  v.description("The transaction's details."),
)

export type OrderTransaction = v.InferOutput<typeof OrderTransactionSchema>

export const OrderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The order's ID.")),
    version: v.pipe(v.number(), v.description("The order's version.")),
    order_change: v.optional(v.object({})),
    status: v.pipe(
      v.picklist(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived']),
      v.description("The order's status."),
    ),
    region_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the region the order belongs to.')),
    ),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    ),
    sales_channel_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the sales channel the order was placed in.')),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email of the customer that placed the order.'),
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The order's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    shipping_address: v.optional(OrderAddressSchema),
    billing_address: v.optional(OrderAddressSchema),
    items: v.optional(v.pipe(v.array(OrderLineItemSchema), v.description("The order's items."))),
    shipping_methods: v.optional(
      v.pipe(v.array(OrderShippingMethodSchema), v.description("The order's shipping methods.")),
    ),
    transactions: v.optional(
      v.pipe(v.array(OrderTransactionSchema), v.description("The order's transactions.")),
    ),
    summary: v.optional(
      v.pipe(
        v.object({
          pending_difference: v.pipe(
            v.number(),
            v.description('The remaining amount to be paid or refunded.'),
          ),
          current_order_total: v.pipe(v.number(), v.description("The order's current total.")),
          original_order_total: v.pipe(
            v.number(),
            v.description("The order's total before any changes."),
          ),
          transaction_total: v.pipe(
            v.number(),
            v.description(
              'The total of the transactions (payments and refunds) made on the order.',
            ),
          ),
          paid_total: v.pipe(v.number(), v.description('The total paid amount.')),
          refunded_total: v.pipe(v.number(), v.description('The total refunded amount.')),
          credit_line_total: v.pipe(v.number(), v.description('The total credit line amount.')),
          accounting_total: v.pipe(
            v.number(),
            v.description('The total amount for accounting purposes.'),
          ),
          raw_pending_difference: v.pipe(
            v.object({}),
            v.description("The summary's raw pending difference."),
          ),
          raw_current_order_total: v.pipe(
            v.object({}),
            v.description("The summary's raw current order total."),
          ),
          raw_original_order_total: v.pipe(
            v.object({}),
            v.description("The summary's raw original order total."),
          ),
          raw_transaction_total: v.pipe(
            v.object({}),
            v.description("The summary's raw transaction total."),
          ),
          raw_paid_total: v.pipe(v.object({}), v.description("The summary's raw paid total.")),
          raw_refunded_total: v.pipe(
            v.object({}),
            v.description("The summary's raw refunded total."),
          ),
          raw_credit_line_total: v.pipe(
            v.object({}),
            v.description("The summary's raw credit line total."),
          ),
          raw_accounting_total: v.pipe(
            v.object({}),
            v.description("The summary's raw accounting total."),
          ),
        }),
        v.description("The order's summary."),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the order was canceled.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description("The order items' total including taxes, excluding promotions."),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description("The order items' total excluding taxes, including promotions."),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description('The taxes total for order items, excluding promotions.'),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The order items' total including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The order items' total excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description('The tax total of the order items including promotions.'),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The order's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description('The tax total of the order excluding promotions.'),
    ),
    total: v.pipe(v.number(), v.description("The order's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The order's subtotal excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description('The tax total of the order including promotions.'),
    ),
    discount_subtotal: v.pipe(v.number(), v.description('The total discount excluding taxes.')),
    discount_total: v.pipe(v.number(), v.description('The total discount including taxes.')),
    discount_tax_total: v.pipe(v.number(), v.description('The tax total applied on the discount.')),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(v.number(), v.description("The order's gift card tax total.")),
    shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes and promotions."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The total taxes of the order's shipping including taxes."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes, excluding promotions."),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The total taxes of the order's shipping excluding promotions."),
    ),
    display_id: v.pipe(v.number(), v.description("The order's display ID.")),
    credit_lines: v.optional(
      v.pipe(
        v.array(OrderCreditLineSchema),
        v.description(
          "The order's credit lines, useful to add additional payment amounts for an order.",
        ),
      ),
    ),
    is_draft_order: v.optional(
      v.pipe(v.boolean(), v.description('Whether the order is a draft order.')),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the order was deleted.'),
      ),
    ),
    credit_line_total: v.pipe(v.number(), v.description("The order's credit line total.")),
    item_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's items."),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's shipping."),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
    locale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    ),
  }),
  v.description("The order change's order."),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const AdminClaimOrderResponseSchema = v.pipe(
  v.object({ order: OrderSchema, claim: AdminClaimSchema }),
  v.description("The created claim's details."),
)

export type AdminClaimOrderResponse = v.InferOutput<typeof AdminClaimOrderResponseSchema>

export const BaseExchangeItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    exchange_id: v.pipe(v.string(), v.description('The ID of the exchange this item belongs to.')),
    order_id: v.pipe(v.string(), v.description('The ID of the order this item belongs to.')),
    item_id: v.pipe(v.string(), v.description('The ID of the item in the order.')),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    item: v.optional(AdminOrderLineItemSchema),
  }),
  v.description("The item's details."),
)

export type BaseExchangeItem = v.InferOutput<typeof BaseExchangeItemSchema>

export const BaseOrderShippingMethodSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order the shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount includes applied taxes."),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option this method was created from.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping method's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    tax_lines: v.optional(
      v.pipe(
        v.array(BaseOrderShippingMethodTaxLineSchema),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(BaseOrderShippingMethodAdjustmentSchema),
        v.description("The shipping method's adjustments."),
      ),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's total taxes excluding promotions."),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's tax total including promotions."),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description('The total discounts applied on the shipping method.'),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The taxes applied on the discount amount.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
    detail: v.optional(BaseOrderShippingDetailSchema),
  }),
  v.description("The shipping method's details."),
)

export type BaseOrderShippingMethod = v.InferOutput<typeof BaseOrderShippingMethodSchema>

export const BasePaymentProviderSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description("The payment provider's ID.")) }),
  v.description("The payment provider's details."),
)

export type BasePaymentProvider = v.InferOutput<typeof BasePaymentProviderSchema>

export const BasePaymentSessionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment session's ID.")),
    amount: v.pipe(v.number(), v.description("The payment session's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The payment session's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider processing this session.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The payment session's data, useful for the payment provider processing the payment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    ),
    context: v.optional(
      v.pipe(
        v.object({}),
        v.description("The context around the payment, such as the customer's details."),
        v.metadata({ examples: [{ customer: { id: 'cus_123' } }] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['error', 'authorized', 'canceled', 'captured', 'pending', 'requires_more']),
      v.description("The payment session's status."),
    ),
    authorized_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment session was authorized.'),
      ),
    ),
    payment_collection: v.optional(v.object({})),
    payment: v.optional(BasePaymentSchema),
  }),
  v.description("The payment session's details."),
)

export type BasePaymentSession = v.InferOutput<typeof BasePaymentSessionSchema>

export const BasePaymentCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment collection's ID.")),
    currency_code: v.pipe(v.string(), v.description("The payment collection's currency code.")),
    amount: v.pipe(v.number(), v.description('The total amount to be paid.')),
    authorized_amount: v.optional(
      v.pipe(
        v.number(),
        v.description("The total authorized amount of the collection's payments."),
      ),
    ),
    captured_amount: v.optional(
      v.pipe(v.number(), v.description("The total captured amount of the collection's payments.")),
    ),
    refunded_amount: v.optional(
      v.pipe(v.number(), v.description("The total refunded amount of the collection's payments.")),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was completed.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was updated.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The payment collection's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'canceled',
        'not_paid',
        'awaiting',
        'authorized',
        'partially_authorized',
        'completed',
        'failed',
      ]),
      v.description("The payment collection's status."),
    ),
    payment_providers: v.pipe(
      v.array(BasePaymentProviderSchema),
      v.description("The payment provider used to process the collection's payments and sessions."),
    ),
    payment_sessions: v.optional(
      v.pipe(
        v.array(BasePaymentSessionSchema),
        v.description("The payment collection's payment sessions."),
      ),
    ),
    payments: v.optional(
      v.pipe(v.array(BasePaymentSchema), v.description("The payment collection's payments.")),
    ),
  }),
  v.description("The payment collection's details."),
)

export type BasePaymentCollection = v.InferOutput<typeof BasePaymentCollectionSchema>

export const BaseOrderFulfillmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment's ID.")),
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the items are fulfilled from.'),
    ),
    packed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were packed.'),
    ),
    shipped_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were shipped.'),
    ),
    delivered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were delivered.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were canceled.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider used to handle the fulfillment.'),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The fulfillment's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was updated.'),
    ),
    requires_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the fulfillment requires shipping.'),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the fulfillment.'),
    ),
    marked_shipped_by: v.pipe(
      v.string(),
      v.description('The ID of the user that marked the fulfillment as shipped.'),
    ),
  }),
  v.description("The fulfillment's details."),
)

export type BaseOrderFulfillment = v.InferOutput<typeof BaseOrderFulfillmentSchema>

export const BaseOrderAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer this address belongs to.')),
    ),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
    ),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's lower-case ISO 3166-2 province code."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description('An order address.'),
)

export type BaseOrderAddress = v.InferOutput<typeof BaseOrderAddressSchema>

export const BaseProductVariantSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The variant's ID.")),
    title: v.pipe(v.string(), v.description("The variant's title.")),
    sku: v.pipe(v.string(), v.description("The variant's SKU.")),
    barcode: v.pipe(v.string(), v.description("The variant's barcode.")),
    ean: v.pipe(v.string(), v.description("The variant's EAN code.")),
    upc: v.pipe(v.string(), v.description("The variant's UPC.")),
    allow_backorder: v.pipe(
      v.boolean(),
      v.description("Whether the variant can be ordered even if it's out of stock."),
    ),
    manage_inventory: v.pipe(
      v.boolean(),
      v.description(
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
      ),
    ),
    inventory_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
        ),
      ),
    ),
    hs_code: v.pipe(v.string(), v.description("The variant's HS code.")),
    origin_country: v.pipe(v.string(), v.description("The variant's origin country.")),
    mid_code: v.pipe(v.string(), v.description("The variant's MID code.")),
    material: v.pipe(v.string(), v.description("The variant's material.")),
    weight: v.pipe(v.number(), v.description("The variant's weight.")),
    length: v.pipe(v.number(), v.description("The variant's length.")),
    height: v.pipe(v.number(), v.description("The variant's height.")),
    width: v.pipe(v.number(), v.description("The variant's width.")),
    variant_rank: v.optional(
      v.pipe(v.number(), v.description("The variant's rank among its sibling variants.")),
    ),
    options: v.pipe(
      v.array(BaseProductOptionValueSchema),
      v.description("The variant's option values."),
    ),
    product: v.optional(BaseProductSchema),
    product_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the product that the variant belongs to.')),
    ),
    calculated_price: v.optional(BaseCalculatedPriceSetSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was deleted.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The variant's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    thumbnail: v.pipe(v.string(), v.description("The variant's thumbnail.")),
    images: v.optional(
      v.pipe(v.array(BaseProductImageSchema), v.description("The variant's images.")),
    ),
  }),
  v.description("The product variant's details."),
)

export type BaseProductVariant = v.InferOutput<typeof BaseProductVariantSchema>

export const BaseOrderItemDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("the detail's ID.")),
    item_id: v.pipe(v.string(), v.description('the ID of the associated line item.')),
    item: v.object({}),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    fulfilled_quantity: v.pipe(v.number(), v.description("The item's fulfilled quantity.")),
    delivered_quantity: v.pipe(v.number(), v.description("The item's delivered quantity.")),
    shipped_quantity: v.pipe(v.number(), v.description("The item's shipped quantity.")),
    return_requested_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's requested to be returned."),
    ),
    return_received_quantity: v.pipe(
      v.number(),
      v.description(
        "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
      ),
    ),
    return_dismissed_quantity: v.pipe(
      v.number(),
      v.description(
        "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
      ),
    ),
    written_off_quantity: v.pipe(
      v.number(),
      v.description("The item's quantity that's removed from the order."),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The item's metadata, can hold custom key-value pairs."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the detail was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the detail was updated.'),
    ),
  }),
  v.description("The item's detail."),
)

export type BaseOrderItemDetail = v.InferOutput<typeof BaseOrderItemDetailSchema>

export const BaseOrderLineItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    subtitle: v.pipe(v.string(), v.description("The item's subtitle.")),
    thumbnail: v.pipe(v.string(), v.description("The URL of the item's thumbnail.")),
    variant: v.optional(BaseProductVariantSchema),
    variant_id: v.pipe(v.string(), v.description('The ID of the associated variant.')),
    product: v.optional(BaseProductSchema),
    product_id: v.pipe(v.string(), v.description('The ID of the associated product.')),
    product_title: v.pipe(v.string(), v.description("The item's product title.")),
    product_description: v.pipe(v.string(), v.description("The item's product description.")),
    product_subtitle: v.pipe(v.string(), v.description("The item's product subtitle.")),
    product_type: v.pipe(v.string(), v.description("The item's product type.")),
    product_collection: v.pipe(
      v.string(),
      v.description("The ID of the collection the item's product belongs to."),
    ),
    product_handle: v.pipe(v.string(), v.description("The item's product handle.")),
    variant_sku: v.pipe(v.string(), v.description("The item's variant SKU.")),
    variant_barcode: v.pipe(v.string(), v.description("The item's variant barcode.")),
    variant_title: v.pipe(v.string(), v.description("The item's variant title.")),
    variant_option_values: v.pipe(
      v.object({}),
      v.description("The values of the item variant's options."),
      v.metadata({ examples: [{ Color: 'Blue' }] }),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
    is_discountable: v.pipe(v.boolean(), v.description('Whether the item is discountable.')),
    is_tax_inclusive: v.pipe(v.boolean(), v.description('Whether the item is tax inclusive.')),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    unit_price: v.pipe(v.number(), v.description("The item's unit price.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    tax_lines: v.optional(
      v.pipe(v.array(BaseOrderLineItemTaxLineSchema), v.description("The item's tax lines.")),
    ),
    adjustments: v.optional(
      v.pipe(v.array(BaseOrderLineItemAdjustmentSchema), v.description("The item's adjustments.")),
    ),
    detail: BaseOrderItemDetailSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The item's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The line item's original total before discounts, including taxes."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The line item's original subtotal before discounts, excluding taxes."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The line item's original tax total before discounts."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The line item's total after discounts, including taxes."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The line item's subtotal before discounts, excluding taxes."),
    ),
    item_tax_total: v.pipe(v.number(), v.description("The line item's tax total after discounts.")),
    total: v.pipe(
      v.number(),
      v.description("The line item's total after discounts, including taxes."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The line item's subtotal before discounts, excluding taxes."),
    ),
    tax_total: v.pipe(v.number(), v.description("The line item's tax total after discounts.")),
    discount_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of discounts applied to the line item, including the tax portion of discounts.',
      ),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description(
        "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
      ),
    ),
    refundable_total: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total."),
    ),
    refundable_total_per_unit: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total for a single quantity."),
    ),
    product_type_id: v.pipe(v.string(), v.description("The ID of the associated product's type.")),
  }),
  v.description("The item's items."),
)

export type BaseOrderLineItem = v.InferOutput<typeof BaseOrderLineItemSchema>

export const BaseOrderSchema = v.pipe(
  v.object({
    payment_collections: v.optional(
      v.pipe(
        v.array(BasePaymentCollectionSchema),
        v.description("The order's payment collections."),
      ),
    ),
    fulfillments: v.optional(
      v.pipe(v.array(BaseOrderFulfillmentSchema), v.description("The order's fulfillments.")),
    ),
    shipping_address: v.optional(BaseOrderAddressSchema),
    billing_address: v.optional(BaseOrderAddressSchema),
    id: v.pipe(v.string(), v.description("The order's ID.")),
    version: v.pipe(v.number(), v.description("The order's version.")),
    region_id: v.pipe(v.string(), v.description('The ID of the region associated with the order.')),
    customer_id: v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel the order is placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email of the customer that placed the order.'),
    ),
    currency_code: v.pipe(v.string(), v.description("The order's currency code.")),
    display_id: v.optional(v.pipe(v.number(), v.description("The order's display ID."))),
    items: v.pipe(v.array(BaseOrderLineItemSchema), v.description("The order's items.")),
    shipping_methods: v.pipe(
      v.array(BaseOrderShippingMethodSchema),
      v.description("The order's shipping methods."),
    ),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The order's payment status."),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The order's fulfillment status."),
    ),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The order's transactions.")),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original totals before discounts, including taxes.",
      ),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' original tax totals before discounts."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' totals after discounts, including taxes."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The sum of all line items' subtotals before discounts, excluding taxes."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' tax totals after discounts."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description(
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      ),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description(
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      ),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description(
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description("The order's final total after discounts and credit lines, including taxes."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description(
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      ),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description(
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      ),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
      ),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description(
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
      ),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's gift card."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' totals after discounts, including taxes."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      ),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' tax totals after discounts."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original totals before discounts, including taxes.",
      ),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' original tax totals before discounts."),
    ),
    status: v.pipe(v.string(), v.description("The order's status.")),
    credit_line_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
      ),
    ),
    item_discount_total: v.pipe(
      v.number(),
      v.description(
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
      ),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description(
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
      ),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description("The order's details."),
)

export type BaseOrder = v.InferOutput<typeof BaseOrderSchema>

export const AdminExchangeSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order the exchange is created for.')),
    return_items: v.pipe(
      v.array(AdminReturnItemSchema),
      v.description('The items returned (inbound) by the exchange.'),
    ),
    additional_items: v.pipe(
      v.array(BaseExchangeItemSchema),
      v.description('The new items (outbound) sent by the exchange.'),
    ),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to send the customer notifications when the exchange is updated.'),
      ),
    ),
    difference_due: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
        ),
      ),
    ),
    return: v.optional(AdminReturnSchema),
    return_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated exchange.'))),
    id: v.pipe(v.string(), v.description("The exchange's ID.")),
    display_id: v.optional(v.pipe(v.string(), v.description("The exchange's display ID."))),
    shipping_methods: v.optional(
      v.pipe(
        v.array(BaseOrderShippingMethodSchema),
        v.description('The shipping methods used to send the new (outbound) items.'),
      ),
    ),
    transactions: v.optional(
      v.pipe(
        v.array(BaseOrderTransactionSchema),
        v.description("The exchange's transactions."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the exchange was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the exchange was updated.'),
    ),
    order_version: v.optional(
      v.pipe(v.string(), v.description('The version of the order once the exchange is applied.')),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the exchange.')),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the exchange was canceled.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the exchange was deleted.'),
    ),
    order: v.optional(BaseOrderSchema),
    allow_backorder: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether variants that are out-of-stock can still be added as additional or outbound items.',
        ),
      ),
    ),
  }),
  v.description("The exchange's details."),
)

export type AdminExchange = v.InferOutput<typeof AdminExchangeSchema>

export const AdminOrderChangeActionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The action's ID.")),
    order_change_id: v.pipe(
      v.string(),
      v.description('The ID of the order change that the action belongs to.'),
    ),
    order_change: v.object({}),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order the associated change is for.'),
    ),
    return_id: v.pipe(v.string(), v.description('The ID of the associated return.')),
    claim_id: v.pipe(v.string(), v.description('The ID of the associated claim.')),
    exchange_id: v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    order: AdminOrderSchema,
    reference: v.pipe(
      v.picklist(['claim', 'exchange', 'return', 'order_shipping_method']),
      v.description('The name of the table this action applies on.'),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the record in the referenced table.'),
    ),
    action: v.pipe(
      v.picklist([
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
      ]),
      v.description('The applied action.'),
    ),
    details: v.pipe(
      v.object({}),
      v.description("The action's details."),
      v.metadata({ examples: [{ reference_id: 123, quantity: 1 }] }),
    ),
    internal_note: v.pipe(v.string(), v.description("A note that's viewed only by admin users.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the action was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the action was updated.'),
    ),
    ordering: v.pipe(v.number(), v.description("The action's order in the sequence of actions.")),
  }),
  v.description("The order change action's details."),
)

export type AdminOrderChangeAction = v.InferOutput<typeof AdminOrderChangeActionSchema>

export const AdminOrderChangeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The order change's ID.")),
    version: v.pipe(
      v.number(),
      v.description(
        "The order change's version. This will be the order's version when the change is applied.",
      ),
    ),
    change_type: v.optional(
      v.pipe(
        v.picklist(['return', 'exchange', 'claim', 'edit']),
        v.description("The order change's type."),
      ),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the order this change applies on.')),
    return_id: v.pipe(v.string(), v.description('The ID of the associated return.')),
    exchange_id: v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    claim_id: v.pipe(v.string(), v.description('The ID of the associated claim.')),
    order: AdminOrderSchema,
    return_order: AdminReturnSchema,
    exchange: AdminExchangeSchema,
    claim: AdminClaimSchema,
    actions: v.pipe(
      v.array(AdminOrderChangeActionSchema),
      v.description("The order change's actions."),
    ),
    status: v.pipe(
      v.picklist(['canceled', 'requested', 'pending', 'confirmed', 'declined']),
      v.description("The order change's status."),
    ),
    requested_by: v.pipe(
      v.string(),
      v.description('The ID of the user that requested the change.'),
    ),
    requested_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was requested.'),
    ),
    confirmed_by: v.pipe(
      v.string(),
      v.description('The ID of the user that confirmed the order change.'),
    ),
    confirmed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was confirmed.'),
    ),
    declined_by: v.pipe(
      v.string(),
      v.description('The ID of the user that declined the order change.'),
    ),
    declined_reason: v.pipe(v.string(), v.description('The reason the order change was declined.')),
    metadata: v.pipe(
      v.object({}),
      v.description("The order change's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    declined_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was declined.'),
    ),
    canceled_by: v.pipe(
      v.string(),
      v.description('The ID of the user that canceled the order change.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was canceled.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was updated.'),
    ),
    carry_over_promotions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
        ),
      ),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the order change.'),
    ),
    internal_note: v.pipe(v.string(), v.description("The order change's internal note.")),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether to send notifications to the customer regarding the order change's updates.",
        ),
      ),
    ),
  }),
  v.description("The order change's details."),
)

export type AdminOrderChange = v.InferOutput<typeof AdminOrderChangeSchema>

export const AdminOrderLinePreviewSchema = v.object({
  actions: v.optional(
    v.pipe(v.array(AdminOrderChangeActionSchema), v.description("The item's actions.")),
  ),
  return_requested_total: v.pipe(v.number(), v.description("The item's return requested total.")),
  variant: v.optional(AdminProductVariantSchema),
  product: v.optional(AdminProductSchema),
  title: v.pipe(v.string(), v.description("The item's title.")),
  id: v.pipe(v.string(), v.description("The item's ID.")),
  metadata: v.pipe(
    v.object({}),
    v.description("The item's metadata, can hold custom key-value pairs."),
    v.metadata({
      externalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the item was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the item was updated.'),
  ),
  item_total: v.pipe(
    v.number(),
    v.description('The total taxes of the item, including promotions.'),
  ),
  item_subtotal: v.pipe(
    v.number(),
    v.description("The item's total excluding taxes, including promotions."),
  ),
  item_tax_total: v.pipe(
    v.number(),
    v.description('The total taxes of the item, including promotions.'),
  ),
  original_total: v.pipe(
    v.number(),
    v.description("The item's total including taxes, excluding promotions."),
  ),
  original_subtotal: v.pipe(
    v.number(),
    v.description("The item's total excluding taxes, including promotions."),
  ),
  original_tax_total: v.pipe(
    v.number(),
    v.description('The total taxes of the item, excluding promotions.'),
  ),
  total: v.pipe(v.number(), v.description("The item's total, including taxes and promotions.")),
  subtotal: v.pipe(
    v.number(),
    v.description("The item's subtotal excluding taxes, including promotions."),
  ),
  tax_total: v.pipe(v.number(), v.description('The tax total of the item including promotions.')),
  discount_total: v.pipe(v.number(), v.description('The total discount amount of the item.')),
  discount_tax_total: v.pipe(
    v.number(),
    v.description('The total taxes applied on the discounted amount.'),
  ),
  subtitle: v.pipe(v.string(), v.description("The item's subtitle.")),
  thumbnail: v.pipe(v.string(), v.description("The URL of the item's thumbnail.")),
  variant_id: v.pipe(v.string(), v.description('The ID of the associated variant.')),
  product_id: v.pipe(v.string(), v.description('The ID of the associated product.')),
  product_title: v.pipe(v.string(), v.description("The item's product title.")),
  product_description: v.pipe(v.string(), v.description("The item's product description.")),
  product_subtitle: v.pipe(v.string(), v.description("The item's product subtitle.")),
  product_type_id: v.pipe(v.string(), v.description("The ID of the associated product's type.")),
  product_type: v.pipe(v.string(), v.description("The item's product type.")),
  product_collection: v.pipe(
    v.string(),
    v.description("The ID of the collection the item's product belongs to."),
  ),
  product_handle: v.pipe(v.string(), v.description("The item's product handle.")),
  variant_sku: v.pipe(v.string(), v.description("The item's variant SKU.")),
  variant_barcode: v.pipe(v.string(), v.description("The item's variant barcode.")),
  variant_title: v.pipe(v.string(), v.description("The item's variant title.")),
  variant_option_values: v.pipe(
    v.object({}),
    v.description("The values of the item variant's options."),
    v.metadata({ examples: [{ Color: 'Blue' }] }),
  ),
  requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
  is_discountable: v.pipe(v.boolean(), v.description('Whether the item is discountable.')),
  is_tax_inclusive: v.pipe(v.boolean(), v.description('Whether the item is tax inclusive.')),
  compare_at_unit_price: v.optional(
    v.pipe(v.number(), v.description('The original price of the item before a promotion or sale.')),
  ),
  unit_price: v.pipe(v.number(), v.description("The item's unit price.")),
  quantity: v.pipe(v.number(), v.description("The item's quantity.")),
  tax_lines: v.optional(
    v.pipe(v.array(BaseOrderLineItemTaxLineSchema), v.description("The item's tax lines.")),
  ),
  adjustments: v.optional(
    v.pipe(v.array(BaseOrderLineItemAdjustmentSchema), v.description("The item's adjustments.")),
  ),
  detail: BaseOrderItemDetailSchema,
  refundable_total: v.pipe(
    v.number(),
    v.description("The total refundable amount of the item's total."),
  ),
  refundable_total_per_unit: v.pipe(
    v.number(),
    v.description("The total refundable amount of the item's total for a single quantity."),
  ),
})

export type AdminOrderLinePreview = v.InferOutput<typeof AdminOrderLinePreviewSchema>

export const BaseOrderChangeActionSchema = v.pipe(
  v.object({}),
  v.description("The action's details."),
)

export type BaseOrderChangeAction = v.InferOutput<typeof BaseOrderChangeActionSchema>

export const AdminOrderPreviewSchema = v.pipe(
  v.object({
    return_requested_total: v.pipe(v.number(), v.description('The total of the requested return.')),
    order_change: AdminOrderChangeSchema,
    items: v.pipe(v.array(AdminOrderLinePreviewSchema), v.description("The order's items.")),
    shipping_methods: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderShippingMethodSchema,
            v.pipe(
              v.partial(
                v.object({
                  actions: v.pipe(
                    v.array(BaseOrderChangeActionSchema),
                    v.description('The actions applied on the shipping method.'),
                  ),
                }),
              ),
              v.description("The shipping method's details."),
            ),
          ]),
        ),
        v.description("The order's shipping methods."),
      ),
    ),
    currency_code: v.pipe(v.string(), v.description("The order's currency code.")),
    version: v.pipe(v.number(), v.description("The order's version when this preview is applied.")),
    id: v.pipe(v.string(), v.description("The order's ID.")),
    region_id: v.pipe(v.string(), v.description("The ID of the order's associated region.")),
    customer_id: v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel that the order was placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email of the customer that placed the order.'),
    ),
    display_id: v.optional(v.pipe(v.number(), v.description("The order's display ID."))),
    shipping_address: v.optional(AdminOrderAddressSchema),
    billing_address: v.optional(AdminOrderAddressSchema),
    payment_collections: v.pipe(
      v.array(AdminPaymentCollectionSchema),
      v.description("The order's payment collections."),
    ),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The order's payment status."),
    ),
    fulfillments: v.optional(
      v.pipe(v.array(AdminOrderFulfillmentSchema), v.description("The order's fulfillments.")),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The order's fulfillment status."),
    ),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The order's transactions.")),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes, excluding promotions."),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items excluding promotions."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items including promotions."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The order's total excluding promotions, including taxes."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The order's tax total, excluding promotions."),
    ),
    total: v.pipe(v.number(), v.description("The order's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(v.number(), v.description("The order's tax total including promotions.")),
    discount_total: v.pipe(v.number(), v.description("The order's discount or promotions total.")),
    discount_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of order's discount or promotion."),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's gift card."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes and promotions."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    shipping_tax_total: v.pipe(v.number(), v.description("The tax total of the order's shipping.")),
    original_shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes, excluding promotions."),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's shipping excluding promotions."),
    ),
    customer: v.optional(AdminCustomerSchema),
    sales_channel: v.optional(AdminSalesChannelSchema),
    status: v.pipe(v.string(), v.description("The order's status.")),
    region: v.optional(AdminRegionSchema),
    credit_lines: v.optional(
      v.pipe(v.array(OrderCreditLineSchema), v.description("The order preview's credit lines.")),
    ),
    credit_line_total: v.pipe(v.number(), v.description("The order preview's credit line total.")),
    item_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's items."),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the order's shipping."),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description(
    'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  ),
)

export type AdminOrderPreview = v.InferOutput<typeof AdminOrderPreviewSchema>

export const AdminClaimPreviewResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema }),
  v.description(
    'The details of the claim, as well as a preview of the order when the claim is applied.',
  ),
)

export type AdminClaimPreviewResponse = v.InferOutput<typeof AdminClaimPreviewResponseSchema>

export const AdminClaimRequestResponseSchema = v.pipe(
  v.object({
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    claim: AdminClaimSchema,
  }),
  v.description(
    'The details of the claim, its return, and a preview of the order when the claim is applied.',
  ),
)

export type AdminClaimRequestResponse = v.InferOutput<typeof AdminClaimRequestResponseSchema>

export const AdminClaimResponseSchema = v.pipe(
  v.object({ claim: AdminClaimSchema }),
  v.description("The claim's details."),
)

export type AdminClaimResponse = v.InferOutput<typeof AdminClaimResponseSchema>

export const AdminClaimReturnPreviewResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema }),
  v.description(
    "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  ),
)

export type AdminClaimReturnPreviewResponse = v.InferOutput<
  typeof AdminClaimReturnPreviewResponseSchema
>

export const AdminClaimUpdateInboundShippingSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(v.number(), v.description("The shipping method's custom amount.")),
      internal_note: v.pipe(v.string(), v.description('A note only viewed by admin users.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the shipping method.'),
)

export type AdminClaimUpdateInboundShipping = v.InferOutput<
  typeof AdminClaimUpdateInboundShippingSchema
>

export const AdminClaimUpdateOutboundShippingSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(v.number(), v.description("The shipping method's custom amount.")),
      internal_note: v.pipe(v.string(), v.description('A note only viewed by admin users.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the shipping method.'),
)

export type AdminClaimUpdateOutboundShipping = v.InferOutput<
  typeof AdminClaimUpdateOutboundShippingSchema
>

export const AdminCollectionDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The collection's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'collection'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the collection was deleted.')),
  }),
  v.description('The details of the deleted collection.'),
)

export type AdminCollectionDeleteResponse = v.InferOutput<
  typeof AdminCollectionDeleteResponseSchema
>

export const AdminCollectionListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned results.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    collections: v.pipe(
      v.array(AdminCollectionSchema),
      v.description('The list of product collections.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product collections.'),
)

export type AdminCollectionListResponse = v.InferOutput<typeof AdminCollectionListResponseSchema>

export const AdminCollectionResponseSchema = v.pipe(
  v.object({ collection: AdminCollectionSchema }),
  v.description("The collection's details."),
)

export type AdminCollectionResponse = v.InferOutput<typeof AdminCollectionResponseSchema>

export const RelationshipFilterConfigSchema = v.pipe(
  v.object({
    entity: v.pipe(v.string(), v.description('The entity the relationship filter is for.')),
    value_field: v.pipe(v.string(), v.description("The relationship filter's value field.")),
    display_field: v.pipe(v.string(), v.description("The relationship filter's display field.")),
    multiple: v.pipe(
      v.boolean(),
      v.description('Whether the relationship filter allows multiple selections.'),
    ),
    endpoint: v.pipe(v.string(), v.description("The relationship filter's endpoint.")),
    filter_key: v.optional(v.pipe(v.string(), v.description("The relationship's filter key."))),
  }),
  v.description(
    "The filter's relationship details. Only available if the filter is a relationship filter.",
  ),
)

export type RelationshipFilterConfig = v.InferOutput<typeof RelationshipFilterConfigSchema>

export const AdminColumnSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The column's ID.")),
    name: v.pipe(
      v.string(),
      v.description("The column's name. This is displayed in the view header."),
    ),
    description: v.optional(v.pipe(v.string(), v.description("The column's description."))),
    field: v.pipe(v.string(), v.description("The column's field in the entity.")),
    sortable: v.pipe(v.boolean(), v.description('Whether the column is sortable.')),
    hideable: v.pipe(v.boolean(), v.description('Whether the column is hideable.')),
    default_visible: v.pipe(
      v.boolean(),
      v.description('Whether the column is visible by default.'),
    ),
    data_type: v.pipe(
      v.picklist(['string', 'number', 'boolean', 'object', 'date', 'currency', 'enum']),
      v.description("The data type of the column's value."),
    ),
    semantic_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The column's semantic type. It can be `computed`, or other primitive types.",
        ),
      ),
    ),
    context: v.optional(
      v.pipe(v.string(), v.description("The column's context. It can be `display` or `generic`.")),
    ),
    computed: v.optional(
      v.pipe(
        v.object({
          type: v.pipe(v.string(), v.description("The computed's type for rendering.")),
          required_fields: v.pipe(
            v.array(v.pipe(v.string(), v.description('A required field in the computed column.'))),
            v.description('The required fields in the computed column.'),
          ),
          optional_fields: v.pipe(
            v.array(v.pipe(v.string(), v.description('An optional field in the computed column.'))),
            v.description('The optional fields in the computed column.'),
          ),
        }),
        v.description(
          "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
        ),
      ),
    ),
    relationship: v.optional(
      v.pipe(
        v.object({
          entity: v.pipe(v.string(), v.description('The related entity.')),
          field: v.pipe(v.string(), v.description('The field in the related entity.')),
        }),
        v.description('The relationship details. Only available for relationship columns.'),
      ),
    ),
    default_order: v.optional(
      v.pipe(
        v.number(),
        v.description("The column's sort order in the default view configuration."),
      ),
    ),
    category: v.optional(
      v.pipe(
        v.picklist(['status', 'metadata', 'identifier', 'timestamp', 'metric', 'relationship']),
        v.description("The column's category."),
      ),
    ),
    render_mode: v.optional(v.pipe(v.string(), v.description("The column's render mode."))),
    filter: v.optional(
      v.pipe(
        v.object({
          enabled: v.pipe(v.boolean(), v.description("Whether the column's filter is enabled.")),
          operators: v.optional(
            v.pipe(
              v.array(v.pipe(v.string(), v.description("An operator for the column's filter."))),
              v.description("The filter's operators."),
            ),
          ),
          enumValues: v.optional(
            v.pipe(
              v.array(v.pipe(v.string(), v.description("An enum value for the column's filter."))),
              v.description("The filter's enum values, if the filter supports enums."),
            ),
          ),
          relationship: v.optional(RelationshipFilterConfigSchema),
        }),
        v.description("The column's filter."),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.object({
          module: v.pipe(v.string(), v.description("The source's module.")),
          entity: v.pipe(v.string(), v.description("The source's entity.")),
        }),
        v.description(
          "The column's source details. Only available if the column is from a source.",
        ),
      ),
    ),
    custom_label: v.optional(
      v.pipe(v.boolean(), v.description('Whether the column has a custom label.')),
    ),
    label_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the column's label, if it has a custom label.")),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description("The column's metadata."))),
  }),
  v.description('The details of a column in a view configuration.'),
)

export type AdminColumn = v.InferOutput<typeof AdminColumnSchema>

export const AdminConfirmReceiveReturnSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description('Whether to send the customer a notification about the confirmation.'),
      ),
    }),
  ),
  v.description("The confirmation's details."),
)

export type AdminConfirmReceiveReturn = v.InferOutput<typeof AdminConfirmReceiveReturnSchema>

export const AdminConfirmReturnRequestSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description('Whether to send the customer a notification about the confirmation.'),
      ),
    }),
  ),
  v.description("The confirmation's details."),
)

export type AdminConfirmReturnRequest = v.InferOutput<typeof AdminConfirmReturnRequestSchema>

export const AdminCreateApiKeySchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The API key's title.")),
    type: v.pipe(
      v.picklist(['publishable', 'secret']),
      v.description(
        "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
      ),
    ),
  }),
  v.description("The API key's details."),
)

export type AdminCreateApiKey = v.InferOutput<typeof AdminCreateApiKeySchema>

export const AdminCreateShippingOptionTypeSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.description("The type's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The type's description."))),
    code: v.pipe(v.string(), v.description("The type's code.")),
  }),
  v.description("The shipping option type's details."),
)

export type AdminCreateShippingOptionType = v.InferOutput<
  typeof AdminCreateShippingOptionTypeSchema
>

export const AdminCreateShippingOptionRuleSchema = v.pipe(
  v.object({
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']),
      v.description('The operator used to check whether a rule applies.'),
    ),
    attribute: v.pipe(
      v.string(),
      v.description('The name of a property or table that the rule applies to.'),
      v.metadata({ examples: ['customer_group'] }),
    ),
    value: v.union([
      v.pipe(
        v.string(),
        v.description('A value of the attribute that enables this rule.'),
        v.metadata({ examples: ['cusgroup_123'] }),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A value of the attribute that enables this rule.'),
            v.metadata({ examples: ['cusgroup_123'] }),
          ),
        ),
        v.description('Values of the attribute that enable this rule.'),
      ),
    ]),
  }),
  v.description('The details of the shipping option rule.'),
)

export type AdminCreateShippingOptionRule = v.InferOutput<
  typeof AdminCreateShippingOptionRuleSchema
>

export const AdminCreateCalculatedShippingOptionSchema = v.pipe(
  v.object({
    price_type: v.pipe(
      v.picklist(['calculated', 'flat']),
      v.description("The calculated shipping option's price type."),
    ),
    name: v.pipe(v.string(), v.description("The calculated shipping option's name.")),
    service_zone_id: v.pipe(v.string(), v.description('The ID of the associated service zone.')),
    shipping_profile_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping profile.'),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description("The calculated shipping option's data."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
        }),
      ),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider handling this calculated shipping option.'),
    ),
    type: v.optional(AdminCreateShippingOptionTypeSchema),
    type_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the shipping option type that this shipping option belongs to.'),
      ),
    ),
    rules: v.optional(
      v.pipe(
        v.array(AdminCreateShippingOptionRuleSchema),
        v.description("The calculated shipping option's rules."),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping option's metadata, can hold custom key-value pairs."),
      ),
    ),
  }),
  v.description("The calculated shipping option's details."),
)

export type AdminCreateCalculatedShippingOption = v.InferOutput<
  typeof AdminCreateCalculatedShippingOptionSchema
>

export const AdminCreateClaimSchema = v.pipe(
  v.object({
    type: v.pipe(v.picklist(['refund', 'replace']), v.description("The claim's type.")),
    order_id: v.pipe(v.string(), v.description('The ID of the order the claim is created for.')),
    description: v.optional(v.pipe(v.string(), v.description("The claim's description."))),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    reason_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated return reason.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The claim's details."),
)

export type AdminCreateClaim = v.InferOutput<typeof AdminCreateClaimSchema>

export const AdminCreateCustomerGroupSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The customer group's name.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The customer group's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The customer group's details."),
)

export type AdminCreateCustomerGroup = v.InferOutput<typeof AdminCreateCustomerGroupSchema>

export const AdminCreateExchangeSchema = v.pipe(
  v.object({
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order this exchange is created for.'),
    ),
    description: v.optional(v.pipe(v.string(), v.description("The exchange's description."))),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The exchange's details."),
)

export type AdminCreateExchange = v.InferOutput<typeof AdminCreateExchangeSchema>

export const AdminCreateFlatRateShippingOptionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The flat-rate shipping option's name.")),
    service_zone_id: v.pipe(v.string(), v.description('The ID of the associated service zone.')),
    shipping_profile_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping profile.'),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
        }),
      ),
    ),
    price_type: v.pipe(
      v.picklist(['flat', 'calculated']),
      v.description(
        "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
      ),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider handling this shipping option.'),
    ),
    type: v.optional(AdminCreateShippingOptionTypeSchema),
    prices: v.pipe(
      v.array(
        v.union([
          v.pipe(
            v.object({
              currency_code: v.pipe(
                v.string(),
                v.description("The price's currency code."),
                v.metadata({ examples: ['usd'] }),
              ),
              amount: v.pipe(v.number(), v.description("The price's amount.")),
              rules: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        attribute: v.pipe(v.string(), v.description("The rule's attribute.")),
                        operator: v.pipe(
                          v.picklist(['gt', 'lt', 'eq', 'lte', 'gte']),
                          v.description("The rule's operator."),
                        ),
                        value: v.pipe(v.number(), v.description("The rule's value.")),
                      }),
                      v.description("The rule's details."),
                    ),
                  ),
                  v.description("The price's rules."),
                ),
              ),
            }),
            v.description("The price's details."),
          ),
          v.pipe(
            v.object({
              region_id: v.pipe(
                v.string(),
                v.description('The ID of the region this price is used in.'),
              ),
              amount: v.pipe(v.number(), v.description("The price's amount.")),
              rules: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        attribute: v.pipe(v.string(), v.description("The rule's attribute.")),
                        operator: v.pipe(
                          v.picklist(['gt', 'lt', 'eq', 'lte', 'gte']),
                          v.description("The rule's operator."),
                        ),
                        value: v.pipe(v.number(), v.description("The rule's value.")),
                      }),
                      v.description("The rule's details."),
                    ),
                  ),
                  v.description("The price's rules."),
                ),
              ),
            }),
            v.description("The price's details."),
          ),
        ]),
      ),
      v.description("The shipping option's prices."),
    ),
    type_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the shipping option type that this shipping option belongs to.'),
      ),
    ),
    rules: v.optional(
      v.pipe(
        v.array(AdminCreateShippingOptionRuleSchema),
        v.description("The shipping option's rules."),
      ),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description("The shipping option's metadata."))),
  }),
  v.description("The flat rate shipping option's details."),
)

export type AdminCreateFlatRateShippingOption = v.InferOutput<
  typeof AdminCreateFlatRateShippingOptionSchema
>

export const AdminFulfillmentDeliveryAddressSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description("The customer's first name.")),
      last_name: v.pipe(v.string(), v.description("The customer's last name.")),
      phone: v.pipe(v.string(), v.description("The customer's phone.")),
      company: v.pipe(v.string(), v.description("The delivery address's company.")),
      address_1: v.pipe(v.string(), v.description("The delivery address's first line.")),
      address_2: v.pipe(v.string(), v.description("The delivery address's second line.")),
      city: v.pipe(v.string(), v.description("The delivery address's city.")),
      country_code: v.pipe(v.string(), v.description("The delivery address's country code.")),
      province: v.pipe(
        v.string(),
        v.description("The delivery address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
      postal_code: v.pipe(v.string(), v.description("The delivery address's postal code.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The delivery address's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The address to deliver the items to.'),
)

export type AdminFulfillmentDeliveryAddress = v.InferOutput<
  typeof AdminFulfillmentDeliveryAddressSchema
>

export const AdminCreateFulfillmentItemSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The item's title.")),
    sku: v.pipe(v.string(), v.description("The item's SKU.")),
    quantity: v.pipe(v.number(), v.description('The quantity to fulfill of the item.')),
    barcode: v.pipe(v.string(), v.description("The item's barcode.")),
    line_item_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated line item.')),
    ),
    inventory_item_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the inventory item associated with the underlying variant.'),
      ),
    ),
  }),
  v.description('An item to fulfill.'),
)

export type AdminCreateFulfillmentItem = v.InferOutput<typeof AdminCreateFulfillmentItemSchema>

export const AdminCreateFulfillmentLabelSchema = v.pipe(
  v.object({
    tracking_number: v.pipe(v.string(), v.description("The label's tracking number.")),
    tracking_url: v.pipe(v.string(), v.description("The label's tracking URL.")),
    label_url: v.pipe(v.string(), v.description("The label's URL.")),
  }),
  v.description('Details of the fulfillment label to create.'),
)

export type AdminCreateFulfillmentLabel = v.InferOutput<typeof AdminCreateFulfillmentLabelSchema>

export const AdminCreateFulfillmentSchema = v.pipe(
  v.object({
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the items are fulfilled from.'),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the provider handling this fulfillment.'),
    ),
    delivery_address: AdminFulfillmentDeliveryAddressSchema,
    items: v.pipe(
      v.array(AdminCreateFulfillmentItemSchema),
      v.description('The items to fulfill.'),
    ),
    labels: v.pipe(
      v.array(AdminCreateFulfillmentLabelSchema),
      v.description("The labels for the fulfillment's shipments."),
    ),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order this fulfillment is created for.'),
    ),
    shipping_option_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the shipping option used in the order.')),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description('Any data useful for the fulfillment provider to handle the fulfillment.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
            description: 'Learn more about the data property.',
          },
        }),
      ),
    ),
    packed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the fulfillment was packed.'),
      ),
    ),
    shipped_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the fulfillment was shipped.'),
      ),
    ),
    delivered_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the fulfillment was delivered.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the fulfillment was canceled.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The fulfillment's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The filfillment's details."),
)

export type AdminCreateFulfillment = v.InferOutput<typeof AdminCreateFulfillmentSchema>

export const AdminCreateFulfillmentSetServiceZoneSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The service zone's name.")),
    geo_zones: v.pipe(
      v.array(
        v.union([
          v.pipe(
            v.object({
              metadata: v.pipe(
                v.object({}),
                v.description("The geo zone's metadata."),
                v.metadata({
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              ),
              country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
              type: v.pipe(
                v.optional(v.string(), 'country'),
                v.description("The geo zone's type."),
              ),
            }),
            v.description('A country geo zone.'),
          ),
          v.pipe(
            v.object({
              metadata: v.pipe(
                v.object({}),
                v.description("The geo zone's metadata."),
                v.metadata({
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              ),
              country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
              type: v.pipe(
                v.optional(v.string(), 'province'),
                v.description("The geo zone's type."),
              ),
              province_code: v.pipe(
                v.string(),
                v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                v.metadata({
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              ),
            }),
            v.description('A province geo zone.'),
          ),
          v.pipe(
            v.object({
              metadata: v.pipe(
                v.object({}),
                v.description("The geo zone's metadata."),
                v.metadata({
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              ),
              country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
              type: v.pipe(v.optional(v.string(), 'city'), v.description("The geo zone's type.")),
              province_code: v.pipe(
                v.string(),
                v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                v.metadata({
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              ),
              city: v.pipe(v.string(), v.description("The geo zone's city.")),
            }),
            v.description('A city geo zone'),
          ),
          v.pipe(
            v.object({
              metadata: v.pipe(
                v.object({}),
                v.description("The geo zone's metadata."),
                v.metadata({
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              ),
              country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
              type: v.pipe(v.optional(v.string(), 'zip'), v.description("The geo zone's type.")),
              province_code: v.pipe(
                v.string(),
                v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                v.metadata({
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              ),
              city: v.pipe(v.string(), v.description("The geo zone's city.")),
              postal_expression: v.pipe(
                v.object({}),
                v.description("The geo zone's postal expression or ZIP code."),
              ),
            }),
            v.description('A ZIP geo zone.'),
          ),
        ]),
      ),
      v.description("The service zone's geo zones."),
    ),
  }),
  v.description('Details of the service zone to create for the fulfillment set.'),
)

export type AdminCreateFulfillmentSetServiceZone = v.InferOutput<
  typeof AdminCreateFulfillmentSetServiceZoneSchema
>

export const AdminCreateFulfillmentShipmentSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.array(AdminCreateFulfillmentLabelSchema),
      v.description("The shipment's labels."),
    ),
  }),
  v.description('Details of the shipment to create for a fulfillment.'),
)

export type AdminCreateFulfillmentShipment = v.InferOutput<
  typeof AdminCreateFulfillmentShipmentSchema
>

export const AdminCreateGiftCardParamsSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description("The gift card's code.")),
    value: v.pipe(
      v.number(),
      v.description("The gift card's amount."),
      v.metadata({ examples: [20] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The gift card's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    expires_at: v.pipe(v.string(), v.description('The date the gift card expires at.')),
    reference_id: v.pipe(v.string(), v.description("The gift card's reference ID.")),
    reference: v.pipe(v.string(), v.description("The gift card's reference.")),
    line_item_id: v.pipe(
      v.string(),
      v.description('The ID of the line item associated with the gift card.'),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer associated with the gift card.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The gift card's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
  }),
  v.description('The details of the gift card to create.'),
)

export type AdminCreateGiftCardParams = v.InferOutput<typeof AdminCreateGiftCardParamsSchema>

export const AdminCreateInventoryItemSchema = v.pipe(
  v.partial(
    v.object({
      sku: v.pipe(v.string(), v.description("The inventory item's SKU.")),
      hs_code: v.pipe(v.string(), v.description("The inventory item's HS code.")),
      weight: v.pipe(v.number(), v.description("The inventory item's weight.")),
      length: v.pipe(v.number(), v.description("The inventory item's length.")),
      height: v.pipe(v.number(), v.description("The inventory item's height.")),
      width: v.pipe(v.number(), v.description("The inventory item's width.")),
      origin_country: v.pipe(v.string(), v.description("The inventory item's origin country.")),
      mid_code: v.pipe(v.string(), v.description("The inventory item's mid code.")),
      material: v.pipe(v.string(), v.description("The inventory item's material.")),
      title: v.pipe(v.string(), v.description("The inventory item's title.")),
      description: v.pipe(
        v.string(),
        v.description('The description of the variant associated with the inventory item.'),
      ),
      requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
      thumbnail: v.pipe(v.string(), v.description("The inventory item's thumbnail.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The inventory item's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      location_levels: v.pipe(
        v.array(AdminBatchCreateInventoryItemLocationLevelsSchema),
        v.description("The inventory item's location levels."),
      ),
      unit_of_measure: v.pipe(
        v.string(),
        v.description("The inventory item's unit of measure."),
        v.metadata({ examples: ['kg'] }),
      ),
    }),
  ),
  v.description("The inventory item's details."),
)

export type AdminCreateInventoryItem = v.InferOutput<typeof AdminCreateInventoryItemSchema>

export const AdminCreateOrderCreditLineSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The amount of the credit line.'),
      v.metadata({ examples: [100] }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('The name of the table that the credit line is referencing.'),
      v.metadata({ examples: ['order'] }),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of a record in the table that the credit line is referencing.'),
      v.metadata({ examples: ['order_123'] }),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The credit line's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details of a credit line to add to an order.'),
)

export type AdminCreateOrderCreditLine = v.InferOutput<typeof AdminCreateOrderCreditLineSchema>

export const AdminCreatePaymentCollectionSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    amount: v.pipe(v.number(), v.description('The amount to be paid.')),
  }),
  v.description("The payment collection's details."),
)

export type AdminCreatePaymentCollection = v.InferOutput<typeof AdminCreatePaymentCollectionSchema>

export const AdminCreatePriceListPriceSchema = v.pipe(
  v.object({
    currency_code: v.pipe(v.string(), v.description("The price's currency code.")),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    variant_id: v.pipe(
      v.string(),
      v.description('The ID of the product variant this price is for.'),
    ),
    min_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description('The minimum quantity required in the cart for this price to be applied.'),
      ),
    ),
    max_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
        ),
      ),
    ),
    rules: v.optional(
      v.pipe(
        v.object({}),
        v.description("The price's rules."),
        v.metadata({ examples: [{ region_id: 'reg_123' }] }),
      ),
    ),
  }),
  v.description('The details of a price to be created within a price list.'),
)

export type AdminCreatePriceListPrice = v.InferOutput<typeof AdminCreatePriceListPriceSchema>

export const AdminCreatePriceListSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description("The price list's title.")),
    description: v.pipe(v.string(), v.description("The price list's description.")),
    starts_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the price list starts at.'),
      ),
    ),
    ends_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the price list ends at.'),
      ),
    ),
    status: v.optional(
      v.pipe(v.picklist(['active', 'draft']), v.description("The price list's status.")),
    ),
    type: v.optional(
      v.pipe(v.picklist(['sale', 'override']), v.description("The price list's type.")),
    ),
    rules: v.optional(
      v.pipe(
        v.object({}),
        v.description("The price list's rules."),
        v.metadata({ examples: [{ product_category_id: 'pcat_123' }] }),
      ),
    ),
    prices: v.optional(
      v.pipe(v.array(AdminCreatePriceListPriceSchema), v.description("The price list's prices.")),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description('Key-value pairs of custom data.'))),
  }),
  v.description("The price list's details."),
)

export type AdminCreatePriceList = v.InferOutput<typeof AdminCreatePriceListSchema>

export const AdminCreatePricePreferenceSchema = v.pipe(
  v.object({
    attribute: v.pipe(
      v.string(),
      v.description('The name of the attribute the price preference applies on.'),
      v.metadata({ examples: ['currency_code'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description("The attribute's value."),
      v.metadata({ examples: ['usd'] }),
    ),
    is_tax_inclusive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
        ),
      ),
    ),
  }),
  v.description("The price preference's details."),
)

export type AdminCreatePricePreference = v.InferOutput<typeof AdminCreatePricePreferenceSchema>

export const AdminCreateProductCategorySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The product category's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The product category's description.")),
    ),
    handle: v.optional(v.pipe(v.string(), v.description("The product category's handle."))),
    is_internal: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the product category is only used and seen by admin users.'),
      ),
    ),
    is_active: v.optional(
      v.pipe(v.boolean(), v.description('Whether the product category is active.')),
    ),
    parent_category_id: v.optional(
      v.pipe(v.string(), v.description("The ID of a category that's the parent of this one.")),
    ),
    rank: v.optional(
      v.pipe(
        v.number(),
        v.description('The sorting order of the product category among sibling categories.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product category's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the product category in an external or third-party system.'),
      ),
    ),
  }),
  v.description("The product category's details."),
)

export type AdminCreateProductCategory = v.InferOutput<typeof AdminCreateProductCategorySchema>

export const AdminCreateProductTagSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.description("The product tag's value.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product tag's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the product tag in an external or third-party system.'),
      ),
    ),
  }),
  v.description("The product tag's details."),
)

export type AdminCreateProductTag = v.InferOutput<typeof AdminCreateProductTagSchema>

export const AdminCreateProductTypeSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    value: v.pipe(v.string(), v.description("The product type's value.")),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the product type in an external or third-party system.'),
      ),
    ),
  }),
  v.description('The details of the product type to create.'),
)

export type AdminCreateProductType = v.InferOutput<typeof AdminCreateProductTypeSchema>

export const AdminCreatePromotionRuleSchema = v.pipe(
  v.object({
    operator: v.pipe(
      v.picklist(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in']),
      v.description(
        "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description("The rule's description."))),
    attribute: v.pipe(
      v.string(),
      v.description(
        'The attribute to compare against when checking whether a promotion can be applied on a cart.',
      ),
      v.metadata({ examples: ['items.product.id'] }),
    ),
    values: v.union([
      v.pipe(
        v.string(),
        v.description("The attribute's value."),
        v.metadata({ examples: ['prod_123'] }),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('An attribute value.'),
            v.metadata({ examples: ['prod_123'] }),
          ),
        ),
        v.description('The allowed attribute values.'),
      ),
    ]),
  }),
  v.description("The promotion rule's details."),
)

export type AdminCreatePromotionRule = v.InferOutput<typeof AdminCreatePromotionRuleSchema>

export const AdminCreatePropertyLabelSchema = v.pipe(
  v.object({
    entity: v.pipe(
      v.string(),
      v.description('The name of the entity the property label belongs to.'),
    ),
    property: v.pipe(v.string(), v.description('The property the label is for.')),
    label: v.pipe(v.string(), v.description('The label to use for the property.')),
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the property label.')),
    ),
  }),
  v.description('The details of a property label to create.'),
)

export type AdminCreatePropertyLabel = v.InferOutput<typeof AdminCreatePropertyLabelSchema>

export const AdminCreateRefundReasonSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.description("The refund reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The refund reason's description."))),
    code: v.pipe(v.string(), v.description("The refund reason's code.")),
  }),
  v.description("The refund reason's details."),
)

export type AdminCreateRefundReason = v.InferOutput<typeof AdminCreateRefundReasonSchema>

export const AdminCreateRegionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The region's name.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The region's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    countries: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('A country code.'), v.metadata({ examples: ['us'] })),
        ),
        v.description("The region's countries."),
      ),
    ),
    automatic_taxes: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether taxes are calculated automatically during checkout in this region.'),
      ),
    ),
    is_tax_inclusive: v.optional(
      v.pipe(v.boolean(), v.description('Whether prices in this region are tax inclusive.')),
    ),
    payment_providers: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description("A payment provider's ID."),
            v.metadata({ examples: ['pp_stripe_stripe'] }),
          ),
        ),
        v.description('The payment providers enabled in this region.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The region's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The region's details."),
)

export type AdminCreateRegion = v.InferOutput<typeof AdminCreateRegionSchema>

export const AdminCreateReservationSchema = v.pipe(
  v.object({
    line_item_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the line item this reservation is created for.')),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the quantity is reserved from.'),
    ),
    inventory_item_id: v.pipe(
      v.string(),
      v.description("The ID of the inventory item associated with the line item's variant."),
    ),
    quantity: v.pipe(v.number(), v.description('The reserved quantity.')),
    description: v.optional(v.pipe(v.string(), v.description("The reservation's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The reservation's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The reservation's details."),
)

export type AdminCreateReservation = v.InferOutput<typeof AdminCreateReservationSchema>

export const AdminCreateReturnReasonSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.description("The return reason's value.")),
    label: v.pipe(v.string(), v.description("The return reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The return reason's description."))),
    parent_return_reason_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the parent return reason.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details of the return reason to create.'),
)

export type AdminCreateReturnReason = v.InferOutput<typeof AdminCreateReturnReasonSchema>

export const AdminCreateSalesChannelSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The sales channel's name.")),
    description: v.optional(v.pipe(v.string(), v.description("The sales channel's description."))),
    is_disabled: v.optional(
      v.pipe(v.boolean(), v.description('Whether the sales channel is disabled.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The sales channel's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The sales channel's details."),
)

export type AdminCreateSalesChannel = v.InferOutput<typeof AdminCreateSalesChannelSchema>

export const AdminCreateShippingProfileSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The shipping profile's name.")),
    type: v.pipe(v.string(), v.description("The shipping profile's type.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping profile's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The shipping profile's details."),
)

export type AdminCreateShippingProfile = v.InferOutput<typeof AdminCreateShippingProfileSchema>

export const AdminUpsertStockLocationAddressSchema = v.pipe(
  v.object({
    address_1: v.pipe(v.string(), v.description("The address's first line.")),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    country_code: v.pipe(
      v.string(),
      v.description("The address's country code."),
      v.metadata({ examples: ['usd'] }),
    ),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description("The address's metadata."))),
  }),
  v.description('The details of the stock location address to create.'),
)

export type AdminUpsertStockLocationAddress = v.InferOutput<
  typeof AdminUpsertStockLocationAddressSchema
>

export const AdminCreateStockLocationSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The stock location's name.")),
    address_id: v.optional(
      v.pipe(v.string(), v.description("The ID of the stock location's address.")),
    ),
    address: v.optional(AdminUpsertStockLocationAddressSchema),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The stock location's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The stock location's details."),
)

export type AdminCreateStockLocation = v.InferOutput<typeof AdminCreateStockLocationSchema>

export const AdminCreateStockLocationFulfillmentSetSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The fulfillment set's name.")),
    type: v.pipe(v.string(), v.description("The fulfillment set's type.")),
  }),
  v.description('The fulfillment set to create.'),
)

export type AdminCreateStockLocationFulfillmentSet = v.InferOutput<
  typeof AdminCreateStockLocationFulfillmentSetSchema
>

export const AdminCreateStoreCreditAccountSchema = v.pipe(
  v.object({
    currency_code: v.pipe(
      v.string(),
      v.description("The store credit account's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    customer_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the customer that the store credit account belongs to.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The store credit account's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details of the store credit account to create.'),
)

export type AdminCreateStoreCreditAccount = v.InferOutput<
  typeof AdminCreateStoreCreditAccountSchema
>

export const AdminCreateTaxRateRuleSchema = v.pipe(
  v.object({
    reference: v.pipe(
      v.string(),
      v.description('The name of a table in the database that this rule points to.'),
      v.metadata({ examples: ['product_type'] }),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of a record in the table specified in reference.'),
      v.metadata({ examples: ['ptype_123'] }),
    ),
  }),
  v.description("The tax rate rule's details."),
)

export type AdminCreateTaxRateRule = v.InferOutput<typeof AdminCreateTaxRateRuleSchema>

export const AdminCreateTaxRateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description("The tax rate's name."),
      v.metadata({ examples: ['VAT'] }),
    ),
    tax_region_id: v.pipe(
      v.string(),
      v.description('The ID of the tax region this rate belongs to.'),
    ),
    rate: v.optional(
      v.pipe(v.number(), v.description('The rate to charge.'), v.metadata({ examples: [10] })),
    ),
    code: v.pipe(v.string(), v.description('The code the tax rate is identified by.')),
    rules: v.optional(
      v.pipe(v.array(AdminCreateTaxRateRuleSchema), v.description("The tax rate's rules.")),
    ),
    is_default: v.optional(
      v.pipe(v.boolean(), v.description('Whether the tax rate is the default in its tax region.')),
    ),
    is_combinable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the tax rate should be combined with parent rates.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tax rate's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The tax rate's details."),
)

export type AdminCreateTaxRate = v.InferOutput<typeof AdminCreateTaxRateSchema>

export const AdminCreateTaxRegionSchema = v.pipe(
  v.object({
    country_code: v.pipe(
      v.string(),
      v.description("The tax region's country code."),
      v.metadata({ examples: ['us'] }),
    ),
    province_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The tax region's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    parent_id: v.optional(v.pipe(v.string(), v.description('The ID of the parent tax region.'))),
    default_tax_rate: v.optional(
      v.pipe(
        v.object({
          rate: v.optional(
            v.pipe(
              v.number(),
              v.description('The rate to charge.'),
              v.metadata({ examples: [10] }),
            ),
          ),
          code: v.pipe(v.string(), v.description('The code the tax rate is identified by')),
          name: v.pipe(
            v.string(),
            v.description("The default tax rate's name."),
            v.metadata({ examples: ['VAT'] }),
          ),
          is_combinable: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether the tax rate should be combined with parent rates.'),
              v.metadata({
                externalDocs: {
                  url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
                },
              }),
            ),
          ),
          metadata: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "The default tax rate's metadata, used to store custom key-value pairs.",
              ),
              v.metadata({
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              }),
            ),
          ),
        }),
        v.description("The tax region's default tax rate."),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tax region's metadata, used to store custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the tax provider used to calculate the tax rate in this tax region.',
        ),
      ),
    ),
  }),
  v.description("The tax region's details."),
)

export type AdminCreateTaxRegion = v.InferOutput<typeof AdminCreateTaxRegionSchema>

export const AdminCreateTranslationSchema = v.pipe(
  v.object({
    reference: v.pipe(
      v.string(),
      v.description('The resource that the translation belongs to.'),
      v.metadata({ examples: ['product'] }),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      ),
      v.metadata({ examples: ['prod_123'] }),
    ),
    locale_code: v.pipe(
      v.string(),
      v.description("The translation's locale code in BCP 47 format."),
      v.metadata({ examples: ['fr-FR'] }),
    ),
    translations: v.pipe(
      v.object({}),
      v.description(
        'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
      ),
      v.metadata({ examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }] }),
    ),
  }),
  v.description("The translation's details."),
)

export type AdminCreateTranslation = v.InferOutput<typeof AdminCreateTranslationSchema>

export const AdminCreateVariantInventoryItemSchema = v.pipe(
  v.object({
    required_quantity: v.pipe(
      v.number(),
      v.description('The quantity of the variant in the inventory item.'),
    ),
    inventory_item_id: v.pipe(v.string(), v.description("The inventory item's ID.")),
  }),
  v.description('The details of the variant-inventory item association.'),
)

export type AdminCreateVariantInventoryItem = v.InferOutput<
  typeof AdminCreateVariantInventoryItemSchema
>

export const AdminCreateViewConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      is_system_default: v.pipe(
        v.boolean(),
        v.description(
          "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
        ),
      ),
      set_active: v.pipe(v.boolean(), v.description('Whether the view is set as active.')),
      configuration: v.pipe(
        v.object({
          visible_columns: v.pipe(
            v.array(v.pipe(v.string(), v.description("The visible column's name."))),
            v.description("The configuration's visible columns."),
          ),
          column_order: v.pipe(
            v.array(v.pipe(v.string(), v.description("The column's name."))),
            v.description('The columns in the order they should be displayed.'),
          ),
          search: v.optional(
            v.pipe(v.string(), v.description('The search query used in the view.')),
          ),
          column_widths: v.optional(
            v.pipe(v.object({}), v.description('The column widths in the view.')),
          ),
          filters: v.optional(
            v.pipe(v.object({}), v.description('The filters applied to the view.')),
          ),
          sorting: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the sorting column.')),
                desc: v.pipe(v.boolean(), v.description('Whether the sorting is descending.')),
              }),
              v.description('The sorting applied to the view.'),
            ),
          ),
        }),
        v.description("The view's configuration."),
      ),
      name: v.pipe(v.string(), v.description("The view's name.")),
    }),
  ),
  v.description('The details of a view configuration to create.'),
)

export type AdminCreateViewConfiguration = v.InferOutput<typeof AdminCreateViewConfigurationSchema>

export const AdminCreateWorkflowsAsyncResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(v.string(), v.description("The workflows execution's transaction ID.")),
    step_id: v.pipe(v.string(), v.description('The ID of the step whose status was changed.')),
    response: v.optional(
      v.pipe(v.any(), v.description("Sets the step's response. It accepts any type.")),
    ),
    compensate_input: v.optional(
      v.pipe(
        v.any(),
        v.description("Sets the compensation function's input. It accepts any response."),
      ),
    ),
    action: v.optional(
      v.pipe(
        v.picklist(['invoke', 'compensate']),
        v.description('Whether to invoke or compensate the step.'),
      ),
    ),
  }),
  v.description("The details of changing a workflow execution's step status."),
)

export type AdminCreateWorkflowsAsyncResponse = v.InferOutput<
  typeof AdminCreateWorkflowsAsyncResponseSchema
>

export const AdminCreateWorkflowsRunSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(
        v.any(),
        v.description('The input to pass to the workflow. Can be of any type.'),
      ),
      transaction_id: v.pipe(
        v.string(),
        v.description("The ID of the workflow execution's transaction."),
      ),
    }),
  ),
  v.description('The details of the workflow to execute.'),
)

export type AdminCreateWorkflowsRun = v.InferOutput<typeof AdminCreateWorkflowsRunSchema>

export const AdminCreditStoreCreditAccountParamsSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The amount to credit the store credit account with.'),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('An additional note to add to the store credit transaction.'),
      ),
    ),
  }),
  v.description('The details of crediting a store credit account.'),
)

export type AdminCreditStoreCreditAccountParams = v.InferOutput<
  typeof AdminCreditStoreCreditAccountParamsSchema
>

export const AdminCurrencySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description("The currency's code."),
      v.metadata({ examples: ['usd'] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description("The currency's symbol."),
      v.metadata({ examples: ['$'] }),
    ),
    symbol_native: v.pipe(
      v.string(),
      v.description("The currency's native symbol, if different than the symbol."),
      v.metadata({ examples: ['$'] }),
    ),
    name: v.pipe(v.string(), v.description("The currency's name.")),
    decimal_digits: v.pipe(
      v.number(),
      v.description('The number of digits after the decimal for prices in this currency.'),
    ),
    rounding: v.pipe(
      v.number(),
      v.description('The rounding percision applied on prices in this currency.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The currency's creation date."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The currency's update date."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The currency's deletion date."),
    ),
  }),
  v.description("The currency's currencies."),
)

export type AdminCurrency = v.InferOutput<typeof AdminCurrencySchema>

export const AdminCurrencyListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    currencies: v.pipe(v.array(AdminCurrencySchema), v.description('The list of currencies.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of currencies.'),
)

export type AdminCurrencyListResponse = v.InferOutput<typeof AdminCurrencyListResponseSchema>

export const AdminCurrencyResponseSchema = v.pipe(
  v.object({ currency: AdminCurrencySchema }),
  v.description("The currency's details."),
)

export type AdminCurrencyResponse = v.InferOutput<typeof AdminCurrencyResponseSchema>

export const AdminCustomerAddressResponseSchema = v.pipe(
  v.object({ address: AdminCustomerAddressSchema }),
  v.description("The address's details."),
)

export type AdminCustomerAddressResponse = v.InferOutput<typeof AdminCustomerAddressResponseSchema>

export const AdminCustomerGroupResponseSchema = v.pipe(
  v.object({ customer_group: AdminCustomerGroupSchema }),
  v.description("The customer group's details."),
)

export type AdminCustomerGroupResponse = v.InferOutput<typeof AdminCustomerGroupResponseSchema>

export const AdminCustomerInGroupFiltersSchema = v.pipe(
  v.partial(
    v.object({
      id: v.union([
        v.pipe(v.string(), v.description("Filter by a customer's ID.")),
        v.pipe(
          v.array(v.pipe(v.string(), v.description("A customer's ID."))),
          v.description('Filter by customer IDs.'),
        ),
      ]),
      email: v.union([
        v.pipe(v.pipe(v.string(), v.email()), v.description("Filter by a customer's email.")),
        v.pipe(
          v.array(v.pipe(v.pipe(v.string(), v.email()), v.description("A customer's email."))),
          v.description('Filter by customer emails.'),
        ),
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.array(v.object({})),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.array(v.object({})),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  v.description('Filter by exact matches'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter by values not matching the conditions in this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
              ]),
              $gt: v.pipe(
                v.string(),
                v.description(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
              ),
              $gte: v.pipe(
                v.string(),
                v.description(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
              ),
              $lt: v.pipe(
                v.string(),
                v.description(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
              ),
              $lte: v.pipe(
                v.string(),
                v.description(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
              ),
              $like: v.pipe(
                v.string(),
                v.description('Apply a `like` filter. Useful for strings only.'),
              ),
              $re: v.pipe(
                v.string(),
                v.description('Apply a regex filter. Useful for strings only.'),
              ),
              $ilike: v.pipe(
                v.string(),
                v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
              ),
              $fulltext: v.pipe(
                v.string(),
                v.description('Filter to apply on full-text properties.'),
              ),
              $overlap: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter arrays that have overlapping values with this parameter.',
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter arrays that contain some of the values of this parameter.',
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('Filter arrays that contain all values of this parameter.'),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.boolean(),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Apply filters on the customer's email."),
        ),
      ]),
      default_billing_address_id: v.union([
        v.pipe(
          v.string(),
          v.description("Filter by the ID of a customer's default billing address."),
        ),
        v.pipe(
          v.array(
            v.pipe(v.string(), v.description("The ID of a customer's default billing address.")),
          ),
          v.description("Filter by the IDs of a customers' default billing address."),
        ),
      ]),
      default_shipping_address_id: v.union([
        v.pipe(
          v.string(),
          v.description("Filter by the ID of a customer's default shipping address."),
        ),
        v.pipe(
          v.array(
            v.pipe(v.string(), v.description("The ID of a customer's default shipping address.")),
          ),
          v.description("Filter by the IDs of a customers' default shipping address."),
        ),
      ]),
      company_name: v.union([
        v.pipe(v.string(), v.description("Filter by a customer's company name.")),
        v.pipe(
          v.array(v.pipe(v.string(), v.description('A company name.'))),
          v.description("Filter by customers' company names."),
        ),
      ]),
      first_name: v.union([
        v.pipe(v.string(), v.description("Filter by a customer's first name.")),
        v.pipe(
          v.array(v.pipe(v.string(), v.description('A first name.'))),
          v.description("Filter by customers' first names."),
        ),
      ]),
      last_name: v.union([
        v.pipe(v.string(), v.description("Filter by a customer's last name.")),
        v.pipe(
          v.array(v.pipe(v.string(), v.description('A last name.'))),
          v.description("Filter by customers' last names."),
        ),
      ]),
      created_by: v.union([
        v.pipe(
          v.string(),
          v.description(
            'Filter by the ID of a user to retrieve the groups of the customers they created.',
          ),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.description("A user's ID."))),
          v.description(
            'Filter by the ID of users to retrieve the groups of the customers they created.',
          ),
        ),
      ]),
      created_at: v.pipe(
        v.partial(
          v.object({
            $and: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $or: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $eq: v.union([
              v.pipe(v.string(), v.description('Filter by an exact match.')),
              v.pipe(
                v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                v.description('Filter by exact matches'),
              ),
            ]),
            $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
            $in: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
              v.description('Filter by values in this array.'),
            ),
            $nin: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
              v.description('Filter by values not in this array.'),
            ),
            $not: v.union([
              v.pipe(
                v.string(),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.object({}),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
            ]),
            $gt: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $gte: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lt: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lte: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $like: v.pipe(
              v.string(),
              v.description('Apply a `like` filter. Useful for strings only.'),
            ),
            $re: v.pipe(
              v.string(),
              v.description('Apply a regex filter. Useful for strings only.'),
            ),
            $ilike: v.pipe(
              v.string(),
              v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
            ),
            $fulltext: v.pipe(
              v.string(),
              v.description('Filter to apply on full-text properties.'),
            ),
            $overlap: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
              ),
              v.description('Filter arrays that have overlapping values with this parameter.'),
            ),
            $contains: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain some of the values of this parameter.'),
            ),
            $contained: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain all values of this parameter.'),
            ),
            $exists: v.pipe(
              v.boolean(),
              v.description('Filter by whether a value for this parameter exists (not `null`).'),
            ),
          }),
        ),
        v.description("Filter the customer's creation date."),
      ),
      updated_at: v.pipe(
        v.partial(
          v.object({
            $and: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $or: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $eq: v.union([
              v.pipe(v.string(), v.description('Filter by an exact match.')),
              v.pipe(
                v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                v.description('Filter by an exact match.'),
              ),
            ]),
            $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
            $in: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
              v.description('Filter by values in this array.'),
            ),
            $nin: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
              v.description('Filter by values not in this array.'),
            ),
            $not: v.union([
              v.pipe(
                v.string(),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.object({}),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
            ]),
            $gt: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $gte: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lt: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lte: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $like: v.pipe(
              v.string(),
              v.description('Apply a `like` filter. Useful for strings only.'),
            ),
            $re: v.pipe(
              v.string(),
              v.description('Apply a regex filter. Useful for strings only.'),
            ),
            $ilike: v.pipe(
              v.string(),
              v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
            ),
            $fulltext: v.pipe(
              v.string(),
              v.description('Filter to apply on full-text properties.'),
            ),
            $overlap: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
              ),
              v.description('Filter arrays that have overlapping values with this parameter.'),
            ),
            $contains: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain some of the values of this parameter.'),
            ),
            $contained: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain all values of this parameter.'),
            ),
            $exists: v.pipe(
              v.boolean(),
              v.description('Filter by whether a value for this parameter exists (not `null`).'),
            ),
          }),
        ),
        v.description("Filter the customer's update date."),
      ),
      deleted_at: v.pipe(
        v.partial(
          v.object({
            $and: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $or: v.pipe(
              v.array(v.object({})),
              v.description(
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              ),
            ),
            $eq: v.union([
              v.pipe(v.string(), v.description('Filter by an exact match.')),
              v.pipe(
                v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                v.description('Filter by an exact match.'),
              ),
            ]),
            $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
            $in: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
              v.description('Filter by values in this array.'),
            ),
            $nin: v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
              v.description('Filter by values not in this array.'),
            ),
            $not: v.union([
              v.pipe(
                v.string(),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.object({}),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ),
                v.description('Filter by values not matching the conditions in this parameter.'),
              ),
            ]),
            $gt: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $gte: v.pipe(
              v.string(),
              v.description(
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lt: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than this parameter. Useful for numbers and dates only.',
              ),
            ),
            $lte: v.pipe(
              v.string(),
              v.description(
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              ),
            ),
            $like: v.pipe(
              v.string(),
              v.description('Apply a `like` filter. Useful for strings only.'),
            ),
            $re: v.pipe(
              v.string(),
              v.description('Apply a regex filter. Useful for strings only.'),
            ),
            $ilike: v.pipe(
              v.string(),
              v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
            ),
            $fulltext: v.pipe(
              v.string(),
              v.description('Filter to apply on full-text properties.'),
            ),
            $overlap: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
              ),
              v.description('Filter arrays that have overlapping values with this parameter.'),
            ),
            $contains: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain some of the values of this parameter.'),
            ),
            $contained: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
              ),
              v.description('Filter arrays that contain all values of this parameter.'),
            ),
            $exists: v.pipe(
              v.boolean(),
              v.description('Filter by whether a value for this parameter exists (not `null`).'),
            ),
          }),
        ),
        v.description("Filter the customer's deletion date."),
      ),
    }),
  ),
  v.description('Filters to apply on customers to retrieve their groups.'),
)

export type AdminCustomerInGroupFilters = v.InferOutput<typeof AdminCustomerInGroupFiltersSchema>

export const AdminCustomerResponseSchema = v.pipe(
  v.object({ customer: AdminCustomerSchema }),
  v.description("The customer's details."),
)

export type AdminCustomerResponse = v.InferOutput<typeof AdminCustomerResponseSchema>

export const AdminDebitStoreCreditAccountParamsSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description(
        "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('An additional note to add to the store credit transaction.'),
      ),
    ),
  }),
  v.description('The details of debiting a store credit account.'),
)

export type AdminDebitStoreCreditAccountParams = v.InferOutput<
  typeof AdminDebitStoreCreditAccountParamsSchema
>

export const AdminDeletePaymentCollectionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment collection's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'payment-collection'),
      v.description('The name of the object that was deleted.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the object was deleted.')),
  }),
  v.description('The result of deleting the payment collection.'),
)

export type AdminDeletePaymentCollectionResponse = v.InferOutput<
  typeof AdminDeletePaymentCollectionResponseSchema
>

export const AdminDismissItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the item in the order.')),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description('The items details.'),
      ),
    }),
  ),
  v.description('The items details.'),
)

export type AdminDismissItems = v.InferOutput<typeof AdminDismissItemsSchema>

export const AdminDraftOrderSchema = v.pipe(
  v.object({
    payment_collections: v.pipe(
      v.array(AdminPaymentCollectionSchema),
      v.description("The draft order's payment collections."),
    ),
    fulfillments: v.optional(
      v.pipe(
        v.array(AdminOrderFulfillmentSchema),
        v.description("The draft order's fulfillments."),
      ),
    ),
    sales_channel: v.optional(AdminSalesChannelSchema),
    customer: v.optional(AdminCustomerSchema),
    shipping_address: v.optional(AdminOrderAddressSchema),
    billing_address: v.optional(AdminOrderAddressSchema),
    items: v.pipe(v.array(AdminOrderLineItemSchema), v.description("The draft order's items.")),
    shipping_methods: v.pipe(
      v.array(AdminOrderShippingMethodSchema),
      v.description("The draft order's shipping methods."),
    ),
    status: v.pipe(v.string(), v.description("The draft order's status.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The draft order's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    id: v.pipe(v.string(), v.description("The draft order's ID.")),
    version: v.pipe(v.number(), v.description("The draft order's version.")),
    region_id: v.pipe(
      v.string(),
      v.description('The ID of the region associated with the draft order.'),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer that the draft order belongs to.'),
    ),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel that the draft order is placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The customer email associated with the draft order.'),
    ),
    display_id: v.optional(v.pipe(v.number(), v.description("The draft order's display ID."))),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The draft order's payment status."),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The draft order's fulfillment status."),
    ),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The draft order's transactions.")),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The draft order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the draft order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the draft order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description("The total of the draft order's items including taxes, excluding promotions."),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the draft order's items excluding taxes, including promotions."),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the draft order's items excluding promotions."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The total of the draft order's items including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the draft order's items excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the draft order's items including promotions."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The draft order's total excluding promotions, including taxes."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The draft order's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The draft order's tax total, excluding promotions."),
    ),
    total: v.pipe(
      v.number(),
      v.description("The draft order's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The draft order's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description("The draft order's tax total including promotions."),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description("The draft order's discount or promotions total."),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of draft order's discount or promotion."),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The draft order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the draft order's gift card."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The draft order's shipping total including taxes and promotions."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description("The draft order's shipping total excluding taxes, including promotions."),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the draft order's shipping."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description("The draft order's shipping total including taxes, excluding promotions."),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description("The draft order's shipping total excluding taxes, including promotions."),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the draft order's shipping excluding promotions."),
    ),
    region: v.optional(AdminRegionSchema),
    credit_lines: v.optional(
      v.pipe(v.array(OrderCreditLineSchema), v.description("The draft order's credit lines.")),
    ),
    credit_line_total: v.pipe(v.number(), v.description("The draft order's credit line total.")),
    item_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the draft order's items."),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the draft order's shipping."),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the draft order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description("The draft order's details."),
)

export type AdminDraftOrder = v.InferOutput<typeof AdminDraftOrderSchema>

export const AdminDraftOrderListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items retrieved.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total count of items available.')),
    draft_orders: v.pipe(
      v.array(AdminDraftOrderSchema),
      v.description('The list of draft orders.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The list of draft orders with pagination fields.'),
)

export type AdminDraftOrderListResponse = v.InferOutput<typeof AdminDraftOrderListResponseSchema>

export const AdminDraftOrderParamsSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.string(),
        v.description(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
      ),
    }),
  ),
  v.description('The parameters for retrieving draft orders.'),
)

export type AdminDraftOrderParams = v.InferOutput<typeof AdminDraftOrderParamsSchema>

export const AdminDraftOrderPreviewSchema = v.pipe(
  v.object({
    return_requested_total: v.pipe(v.number(), v.description('The total of the requested return.')),
    order_change: AdminOrderChangeSchema,
    items: v.pipe(v.array(AdminOrderLinePreviewSchema), v.description("The order's items.")),
    shipping_methods: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderShippingMethodSchema,
            v.pipe(
              v.partial(
                v.object({
                  actions: v.pipe(
                    v.array(BaseOrderChangeActionSchema),
                    v.description('The actions applied on the shipping method.'),
                  ),
                }),
              ),
              v.description("The shipping method's details."),
            ),
          ]),
        ),
        v.description("The order's shipping methods."),
      ),
    ),
    currency_code: v.pipe(v.string(), v.description("The order's currency code.")),
    version: v.pipe(v.number(), v.description("The order's version when this preview is applied.")),
    id: v.pipe(v.string(), v.description("The order's ID.")),
    region_id: v.pipe(v.string(), v.description("The ID of the order's associated region.")),
    customer_id: v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel that the order was placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email of the customer that placed the order.'),
    ),
    display_id: v.optional(v.pipe(v.number(), v.description("The order's display ID."))),
    shipping_address: v.optional(AdminOrderAddressSchema),
    billing_address: v.optional(AdminOrderAddressSchema),
    payment_collections: v.pipe(
      v.array(AdminPaymentCollectionSchema),
      v.description("The order's payment collections."),
    ),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The order's payment status."),
    ),
    fulfillments: v.optional(
      v.pipe(v.array(AdminOrderFulfillmentSchema), v.description("The order's fulfillments.")),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The order's fulfillment status."),
    ),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The order's transactions.")),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes, excluding promotions."),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items excluding promotions."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The total of the order's items including taxes and promotions."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The total of the order's items excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's items including promotions."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The order's total excluding promotions, including taxes."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The order's tax total, excluding promotions."),
    ),
    total: v.pipe(v.number(), v.description("The order's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The order's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(v.number(), v.description("The order's tax total including promotions.")),
    discount_total: v.pipe(v.number(), v.description("The order's discount or promotions total.")),
    discount_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of order's discount or promotion."),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's gift card."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes and promotions."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    shipping_tax_total: v.pipe(v.number(), v.description("The tax total of the order's shipping.")),
    original_shipping_total: v.pipe(
      v.number(),
      v.description("The order's shipping total including taxes, excluding promotions."),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description("The order's shipping total excluding taxes, including promotions."),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The tax total of the order's shipping excluding promotions."),
    ),
    customer: v.optional(AdminCustomerSchema),
    sales_channel: v.optional(AdminSalesChannelSchema),
    status: v.pipe(v.string(), v.description("The order's status.")),
    region: v.optional(AdminRegionSchema),
    credit_lines: v.optional(
      v.pipe(v.array(OrderCreditLineSchema), v.description("The order preview's credit lines.")),
    ),
    credit_line_total: v.pipe(
      v.number(),
      v.description("The draft order preview's credit line total."),
    ),
    item_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the draft order's items."),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description("The total discount amount applied on the draft order's shipping."),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the draft order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description("The draft order preview's details."),
)

export type AdminDraftOrderPreview = v.InferOutput<typeof AdminDraftOrderPreviewSchema>

export const AdminDraftOrderPreviewResponseSchema = v.pipe(
  v.object({ draft_order_preview: AdminDraftOrderPreviewSchema }),
  v.description('The details of the preview on the draft order.'),
)

export type AdminDraftOrderPreviewResponse = v.InferOutput<
  typeof AdminDraftOrderPreviewResponseSchema
>

export const AdminDraftOrderResponseSchema = v.pipe(
  v.object({ draft_order: AdminDraftOrderSchema }),
  v.description("The draft order's details."),
)

export type AdminDraftOrderResponse = v.InferOutput<typeof AdminDraftOrderResponseSchema>

export const AdminEntityInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description("The entity's name.")),
    pluralName: v.pipe(v.string(), v.description("The entity's plural name.")),
    module: v.pipe(v.string(), v.description('The module the entity belongs to.')),
    propertyCount: v.pipe(v.number(), v.description('The number of properties the entity has.')),
    hasOverrides: v.pipe(v.boolean(), v.description('Whether the entity has overrides.')),
  }),
  v.description('The details of an entity.'),
)

export type AdminEntityInfo = v.InferOutput<typeof AdminEntityInfoSchema>

export const AdminEntityListResponseSchema = v.pipe(
  v.object({
    entities: v.pipe(v.array(AdminEntityInfoSchema), v.description('The list of entities.')),
  }),
  v.description('The list of entities in the view.'),
)

export type AdminEntityListResponse = v.InferOutput<typeof AdminEntityListResponseSchema>

export const AdminExchangeAddOutboundShippingSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(v.number(), v.description('Set a custom amount for the shipping method.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed by admin users only.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The outbound shipping method's details."),
)

export type AdminExchangeAddOutboundShipping = v.InferOutput<
  typeof AdminExchangeAddOutboundShippingSchema
>

export const AdminExchangeDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The exchange's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'exchange'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the exchange was deleted.')),
  }),
  v.description('The details of deleting an exchange.'),
)

export type AdminExchangeDeleteResponse = v.InferOutput<typeof AdminExchangeDeleteResponseSchema>

export const AdminExchangeOrderResponseSchema = v.pipe(
  v.object({ order: OrderSchema, exchange: AdminExchangeSchema }),
  v.description("The exchange's details."),
)

export type AdminExchangeOrderResponse = v.InferOutput<typeof AdminExchangeOrderResponseSchema>

export const AdminExchangePreviewResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema, exchange: AdminExchangeSchema }),
  v.description('A preview of the order once the exchange is applied.'),
)

export type AdminExchangePreviewResponse = v.InferOutput<typeof AdminExchangePreviewResponseSchema>

export const AdminExchangeRequestResponseSchema = v.pipe(
  v.object({
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    exchange: AdminExchangeSchema,
  }),
  v.description('The details of a requested exchange.'),
)

export type AdminExchangeRequestResponse = v.InferOutput<typeof AdminExchangeRequestResponseSchema>

export const AdminExchangeResponseSchema = v.pipe(
  v.object({ exchange: AdminExchangeSchema }),
  v.description("The exchange's details."),
)

export type AdminExchangeResponse = v.InferOutput<typeof AdminExchangeResponseSchema>

export const AdminExchangeReturnResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema }),
  v.description("The details of an exchange's return."),
)

export type AdminExchangeReturnResponse = v.InferOutput<typeof AdminExchangeReturnResponseSchema>

export const AdminExchangeUpdateInboundShippingSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(v.number(), v.description("The shipping method's custom amount.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed by admin users only.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details of the shipping method to update.'),
)

export type AdminExchangeUpdateInboundShipping = v.InferOutput<
  typeof AdminExchangeUpdateInboundShippingSchema
>

export const AdminExchangeUpdateOutboundShippingSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(v.number(), v.description("The shipping method's custom amount.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed by admin users only.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details of the shipping method to update.'),
)

export type AdminExchangeUpdateOutboundShipping = v.InferOutput<
  typeof AdminExchangeUpdateOutboundShippingSchema
>

export const AdminExportCustomerRequestSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.picklist(['csv', 'json']),
        v.description('The format of the exported file. Defaults to `json`.'),
      ),
      batch_size: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The number of customers to retrieve in each batch while generating the export.',
          ),
        ),
        v.pipe(
          v.number(),
          v.description(
            'The number of customers to retrieve in each batch while generating the export.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details of the customer export.'),
)

export type AdminExportCustomerRequest = v.InferOutput<typeof AdminExportCustomerRequestSchema>

export const AdminExportCustomerResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description("The ID of the export customer workflow's transaction."),
    ),
  }),
  v.description("The details of the customer export's workflow execution."),
)

export type AdminExportCustomerResponse = v.InferOutput<typeof AdminExportCustomerResponseSchema>

export const AdminExportInventoryItemResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
      ),
    ),
  }),
  v.description('The response for initiating an export inventory items workflow.'),
)

export type AdminExportInventoryItemResponse = v.InferOutput<
  typeof AdminExportInventoryItemResponseSchema
>

export const AdminExportOrderResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
      ),
    ),
  }),
  v.description('The details of the order export.'),
)

export type AdminExportOrderResponse = v.InferOutput<typeof AdminExportOrderResponseSchema>

export const AdminExportProductResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
      ),
    ),
  }),
  v.description('The details of the product export.'),
)

export type AdminExportProductResponse = v.InferOutput<typeof AdminExportProductResponseSchema>

export const AdminFileSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The file's ID.")),
    url: v.pipe(v.string(), v.description("The file's URL.")),
  }),
  v.description("A file's details."),
)

export type AdminFile = v.InferOutput<typeof AdminFileSchema>

export const AdminFileListResponseSchema = v.pipe(
  v.object({
    files: v.pipe(v.array(AdminFileSchema), v.description('The list of uploaded files.')),
  }),
  v.description('The list of uploaded files.'),
)

export type AdminFileListResponse = v.InferOutput<typeof AdminFileListResponseSchema>

export const AdminFileResponseSchema = v.pipe(
  v.object({ file: AdminFileSchema }),
  v.description("A file's details."),
)

export type AdminFileResponse = v.InferOutput<typeof AdminFileResponseSchema>

export const AdminFulfillmentProviderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The provider's ID.")),
    is_enabled: v.pipe(v.boolean(), v.description("The provider's is enabled.")),
  }),
  v.description("The fulfillment provider's details."),
)

export type AdminFulfillmentProvider = v.InferOutput<typeof AdminFulfillmentProviderSchema>

export const AdminFulfillmentAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    fulfillment_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment that the address belongs to.'),
    ),
    company: v.pipe(v.string(), v.description("The address's company.")),
    first_name: v.pipe(v.string(), v.description("The address's first name.")),
    last_name: v.pipe(v.string(), v.description("The address's last name.")),
    address_1: v.pipe(v.string(), v.description("The address's first line.")),
    address_2: v.pipe(v.string(), v.description("The address's second line.")),
    city: v.pipe(v.string(), v.description("The address's city.")),
    country_code: v.pipe(v.string(), v.description("The address's country code.")),
    province: v.pipe(
      v.string(),
      v.description("The address's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
    phone: v.pipe(v.string(), v.description("The address's phone.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was deleted.'),
    ),
  }),
  v.description("An address's details."),
)

export type AdminFulfillmentAddress = v.InferOutput<typeof AdminFulfillmentAddressSchema>

export const AdminFulfillmentItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity to be fulfilled.")),
    sku: v.pipe(v.string(), v.description("The item's SKU.")),
    barcode: v.pipe(v.string(), v.description("The item's barcode.")),
    line_item_id: v.pipe(
      v.string(),
      v.description("The ID of the order's line item to be fulfilled."),
    ),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the inventory item of the underlying product variant.'),
    ),
    fulfillment_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment the item belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was deleted.'),
    ),
  }),
  v.description("The details of a fulfillment's item."),
)

export type AdminFulfillmentItem = v.InferOutput<typeof AdminFulfillmentItemSchema>

export const AdminFulfillmentLabelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The label's ID.")),
    tracking_number: v.pipe(v.string(), v.description("The label's tracking number.")),
    tracking_url: v.pipe(v.string(), v.description("The label's tracking URL.")),
    label_url: v.pipe(v.string(), v.description("The label's URL.")),
    fulfillment_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment the label is associated with.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the label was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the label was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the label was deleted.'),
    ),
  }),
  v.description("The details of a fulfillmet's shipment label."),
)

export type AdminFulfillmentLabel = v.InferOutput<typeof AdminFulfillmentLabelSchema>

export const AdminFulfillmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment's ID.")),
    location_id: v.pipe(
      v.string(),
      v.description("The ID of the location the fulfillment's items are shipped from."),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider handling this fulfillment.'),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option this fulfillment is created for.'),
    ),
    provider: AdminFulfillmentProviderSchema,
    delivery_address: AdminFulfillmentAddressSchema,
    items: v.pipe(v.array(AdminFulfillmentItemSchema), v.description("The fulfillment's items.")),
    labels: v.pipe(
      v.array(AdminFulfillmentLabelSchema),
      v.description("The fulfillment's shipment labels."),
    ),
    packed_at: v.pipe(v.string(), v.description('The date the fulfillment was packed at.')),
    shipped_at: v.pipe(v.string(), v.description('The date the fulfillment was shipped at.')),
    delivered_at: v.pipe(v.string(), v.description('The date the fulfillment was delivered at.')),
    canceled_at: v.pipe(v.string(), v.description('The date the fulfillment was canceled at.')),
    data: v.pipe(
      v.object({}),
      v.description(
        "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The fulfillment's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was created at.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was updated at.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was deleted at.'),
    ),
  }),
  v.description("The fulfillment's details."),
)

export type AdminFulfillment = v.InferOutput<typeof AdminFulfillmentSchema>

export const AdminFulfillmentProviderListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total count of items.')),
    fulfillment_providers: v.pipe(
      v.array(AdminFulfillmentProviderSchema),
      v.description('The list of fulfillment providers.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of fulfillment providers.'),
)

export type AdminFulfillmentProviderListResponse = v.InferOutput<
  typeof AdminFulfillmentProviderListResponseSchema
>

export const AdminFulfillmentProviderOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment option's ID.")),
    is_return: v.pipe(
      v.boolean(),
      v.description('Whether the fulfillment option is used for returns.'),
    ),
  }),
  v.description("The fulfillment option's details."),
)

export type AdminFulfillmentProviderOption = v.InferOutput<
  typeof AdminFulfillmentProviderOptionSchema
>

export const AdminFulfillmentProviderOptionsListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    fulfillment_options: v.pipe(
      v.array(AdminFulfillmentProviderOptionSchema),
      v.description('The list of fulfillment options.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of fulfillment options.'),
)

export type AdminFulfillmentProviderOptionsListResponse = v.InferOutput<
  typeof AdminFulfillmentProviderOptionsListResponseSchema
>

export const AdminFulfillmentResponseSchema = v.pipe(
  v.object({ fulfillment: AdminFulfillmentSchema }),
  v.description("A fulfillment's details."),
)

export type AdminFulfillmentResponse = v.InferOutput<typeof AdminFulfillmentResponseSchema>

export const AdminStockLocationAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    address_1: v.pipe(v.string(), v.description("The address's first line.")),
    address_2: v.pipe(v.string(), v.description("The address's second line.")),
    company: v.pipe(v.string(), v.description("The address's company.")),
    country_code: v.pipe(
      v.string(),
      v.description("The address's country code."),
      v.metadata({ examples: ['us'] }),
    ),
    city: v.pipe(v.string(), v.description("The address's city.")),
    phone: v.pipe(v.string(), v.description("The address's phone.")),
    postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
    province: v.pipe(
      v.string(),
      v.description("The address's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    metadata: v.pipe(v.object({}), v.description("The address's metadata.")),
  }),
  v.description('The details of the stock location address.'),
)

export type AdminStockLocationAddress = v.InferOutput<typeof AdminStockLocationAddressSchema>

export const AdminStockLocationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The location's ID.")),
    name: v.pipe(v.string(), v.description("The location's name.")),
    address_id: v.pipe(v.string(), v.description('The ID of the associated address.')),
    address: v.optional(AdminStockLocationAddressSchema),
    sales_channels: v.optional(
      v.pipe(
        v.array(AdminSalesChannelSchema),
        v.description('The sales channels associated with the location.'),
      ),
    ),
    fulfillment_providers: v.optional(
      v.pipe(
        v.array(AdminFulfillmentProviderSchema),
        v.description('The fulfillment providers associated with the location.'),
      ),
    ),
    fulfillment_sets: v.optional(
      v.pipe(
        v.array(v.object({})),
        v.description('The fulfillment sets associated with the location.'),
      ),
    ),
    metadata: v.pipe(v.object({}), v.description('Key-value pairs of custom data.')),
  }),
  v.description("The stock location's details."),
)

export type AdminStockLocation = v.InferOutput<typeof AdminStockLocationSchema>

export const AdminGeoZoneSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The geo zone's ID.")),
    type: v.pipe(
      v.picklist(['country', 'province', 'city', 'zip']),
      v.description("The geo zone's type."),
    ),
    country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
    province_code: v.pipe(
      v.string(),
      v.description("The geo zone's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    city: v.pipe(v.string(), v.description("The geo zone's city.")),
    postal_expression: v.pipe(v.object({}), v.description("The geo zone's postal expression.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The geo zone's created at."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The geo zone's updated at."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The geo zone's deleted at."),
    ),
  }),
  v.description("The geo zone's geo zones."),
)

export type AdminGeoZone = v.InferOutput<typeof AdminGeoZoneSchema>

export const AdminShippingOptionTypeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option's ID.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was deleted.'),
    ),
    label: v.pipe(v.string(), v.description("The type's label.")),
    description: v.pipe(v.string(), v.description("The type's description.")),
    code: v.pipe(v.string(), v.description("The type's code.")),
    shipping_option_id: v.pipe(v.string(), v.description("The type's shipping option id.")),
  }),
  v.description("The shipping option's details."),
)

export type AdminShippingOptionType = v.InferOutput<typeof AdminShippingOptionTypeSchema>

export const AdminShippingOptionRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option rule's ID.")),
    attribute: v.pipe(
      v.string(),
      v.description("The shipping option rule's attribute."),
      v.metadata({ examples: ['is_return'] }),
    ),
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']),
      v.description("The rule's operator."),
    ),
    value: v.union([
      v.pipe(
        v.string(),
        v.description("The shipping option rule's value."),
        v.metadata({ examples: ['true'] }),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A value of the shipping option rule.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        v.description("The shipping option rule's values."),
      ),
    ]),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option this rule is for.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option rule was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option rule was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option rule was deleted.'),
    ),
  }),
  v.description("The shipping option rule's details."),
)

export type AdminShippingOptionRule = v.InferOutput<typeof AdminShippingOptionRuleSchema>

export const AdminShippingOptionPriceRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price rule's ID.")),
    value: v.pipe(
      v.union([
        v.pipe(v.string(), v.description("The price rule's value.")),
        v.pipe(v.number(), v.description("The price rule's value.")),
      ]),
      v.description("The price rule's value."),
    ),
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']),
      v.description("The price rule's operator."),
    ),
    attribute: v.pipe(v.string(), v.description("The price rule's attribute.")),
    price_id: v.pipe(v.string(), v.description('The ID of the price this rule applies to.')),
    priority: v.pipe(v.number(), v.description("The price rule's priority.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price rule was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price rule was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price rule was deleted.'),
    ),
  }),
  v.description("The details of a shipping option price's rule."),
)

export type AdminShippingOptionPriceRule = v.InferOutput<typeof AdminShippingOptionPriceRuleSchema>

export const AdminShippingOptionPriceSchema = v.pipe(
  v.object({
    price_rules: v.pipe(
      v.array(AdminShippingOptionPriceRuleSchema),
      v.description("The price's rules."),
    ),
    rules_count: v.pipe(v.number(), v.description('The number of rules the price has.')),
    id: v.pipe(v.string(), v.description("The price's ID.")),
    title: v.pipe(v.string(), v.description("The price's title.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The price's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    raw_amount: v.pipe(v.object({}), v.description("The price's raw amount.")),
    min_quantity: v.pipe(
      v.number(),
      v.description('The minimum quantity required in the cart for this price to apply.'),
    ),
    max_quantity: v.pipe(
      v.number(),
      v.description(
        "The maximum quantity that the cart's items must not surpass for this price to apply.",
      ),
    ),
    price_set_id: v.pipe(
      v.string(),
      v.description('The ID of the price set this price belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was deleted.'),
    ),
  }),
  v.description("The details of the shipping option's price."),
)

export type AdminShippingOptionPrice = v.InferOutput<typeof AdminShippingOptionPriceSchema>

export const AdminShippingOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option's ID.")),
    name: v.pipe(v.string(), v.description("The shipping option's name.")),
    price_type: v.pipe(
      v.picklist(['calculated', 'flat']),
      v.description(
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      ),
    ),
    service_zone_id: v.pipe(
      v.string(),
      v.description('The ID of the service zone this option belongs to.'),
    ),
    service_zone: v.object({}),
    provider_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the provider handling fulfillments created from this shipping option.',
      ),
    ),
    provider: AdminFulfillmentProviderSchema,
    shipping_option_type_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option type.'),
    ),
    type: AdminShippingOptionTypeSchema,
    shipping_profile_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping profile.'),
    ),
    shipping_profile: AdminShippingProfileSchema,
    rules: v.pipe(
      v.array(AdminShippingOptionRuleSchema),
      v.description("The shipping option's rules."),
    ),
    prices: v.pipe(
      v.array(AdminShippingOptionPriceSchema),
      v.description(
        "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
      ),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping option's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping option was deleted.'),
    ),
  }),
  v.description("The shipping option's details."),
)

export type AdminShippingOption = v.InferOutput<typeof AdminShippingOptionSchema>

export const AdminServiceZoneSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The service zone's ID.")),
    name: v.pipe(v.string(), v.description("The service zone's name.")),
    fulfillment_set_id: v.pipe(v.string(), v.description("The service zone's fulfillment set id.")),
    fulfillment_set: v.object({}),
    geo_zones: v.pipe(v.array(AdminGeoZoneSchema), v.description("The service zone's geo zones.")),
    shipping_options: v.pipe(
      v.array(AdminShippingOptionSchema),
      v.description("The service zone's shipping options."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The service zone's created at."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The service zone's updated at."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The service zone's deleted at."),
    ),
  }),
  v.description("The shipping option's service zone."),
)

export type AdminServiceZone = v.InferOutput<typeof AdminServiceZoneSchema>

export const AdminFulfillmentSetSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment set's ID.")),
    name: v.pipe(v.string(), v.description("The fulfillment set's name.")),
    type: v.pipe(v.string(), v.description("The fulfillment set's type.")),
    location: AdminStockLocationSchema,
    service_zones: v.pipe(
      v.array(AdminServiceZoneSchema),
      v.description("The fulfillment set's service zones."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The fulfillment set's created at."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The fulfillment set's updated at."),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The fulfillment set's deleted at."),
    ),
  }),
  v.description("The service zone's fulfillment set."),
)

export type AdminFulfillmentSet = v.InferOutput<typeof AdminFulfillmentSetSchema>

export const AdminFulfillmentSetDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment set's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'fulfillment_set'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the fulfillment set was deleted.')),
  }),
  v.description('The deletion details.'),
)

export type AdminFulfillmentSetDeleteResponse = v.InferOutput<
  typeof AdminFulfillmentSetDeleteResponseSchema
>

export const AdminFulfillmentSetResponseSchema = v.pipe(
  v.object({ fulfillment_set: AdminFulfillmentSetSchema }),
  v.description("The fulfillment set's details."),
)

export type AdminFulfillmentSetResponse = v.InferOutput<typeof AdminFulfillmentSetResponseSchema>

export const AdminGetInviteAcceptParamsSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.pipe(v.string(), v.email()), v.description("The invite's email.")),
      first_name: v.pipe(v.string(), v.description("The invited user's first name.")),
      last_name: v.pipe(v.string(), v.description("The invited user's last name.")),
    }),
  ),
  v.description('The details of the user to be created.'),
)

export type AdminGetInviteAcceptParams = v.InferOutput<typeof AdminGetInviteAcceptParamsSchema>

export const AdminGiftCardSchema = v.pipe(
  v.object({
    line_item: AdminOrderLineItemSchema,
    customer: AdminCustomerSchema,
    id: v.pipe(v.string(), v.description("The gift card's ID.")),
    code: v.pipe(v.string(), v.description("The gift card's code.")),
    status: v.pipe(v.picklist(['pending', 'redeemed']), v.description("The gift card's status.")),
    value: v.pipe(v.number(), v.description("The gift card's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The gift card's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer associated with the gift card.'),
    ),
    reference_id: v.pipe(v.string(), v.description("The gift card's reference ID.")),
    note: v.pipe(v.string(), v.description("The gift card's note.")),
    reference: v.pipe(v.string(), v.description("The gift card's reference.")),
    expires_at: v.pipe(v.string(), v.description('The date the gift card expires at.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the gift card was created at.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the gift card was updated at.'),
    ),
  }),
  v.description("The gift card's details."),
)

export type AdminGiftCard = v.InferOutput<typeof AdminGiftCardSchema>

export const AdminGiftCardResponseSchema = v.pipe(
  v.object({ gift_card: AdminGiftCardSchema }),
  v.description("The gift card's details."),
)

export type AdminGiftCardResponse = v.InferOutput<typeof AdminGiftCardResponseSchema>

export const AdminGiftCardsResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of gift cards to return.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of gift cards to skip before retrieving the results.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of gift cards available.')),
    gift_cards: v.pipe(v.array(AdminGiftCardSchema), v.description('The list of gift cards.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description("The gift card's estimate count."),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of gift cards.'),
)

export type AdminGiftCardsResponse = v.InferOutput<typeof AdminGiftCardsResponseSchema>

export const AdminImportProductRequestSchema = v.pipe(
  v.object({
    file: v.pipe(
      v.object({}),
      v.description('A File to upload.'),
      v.metadata({
        externalDocs: {
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File',
          description: 'Learn more about the File API',
        },
      }),
    ),
  }),
  v.description("The import's details."),
)

export type AdminImportProductRequest = v.InferOutput<typeof AdminImportProductRequestSchema>

export const AdminImportProductResponseSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
      ),
    ),
    summary: v.pipe(
      v.object({
        toCreate: v.pipe(
          v.number(),
          v.description('The number of products that will be created by this import.'),
        ),
        toUpdate: v.pipe(
          v.number(),
          v.description('The number of products that will be updated by this import.'),
        ),
      }),
      v.description("The import's summary."),
    ),
  }),
  v.description("The import process's details."),
)

export type AdminImportProductResponse = v.InferOutput<typeof AdminImportProductResponseSchema>

export const AdminImportProductsSchema = v.pipe(
  v.object({
    file_key: v.pipe(
      v.string(),
      v.description('The name of the file as stored in the configured File Module Provider.'),
    ),
    originalname: v.pipe(v.string(), v.description("The file's original name.")),
    extension: v.pipe(
      v.string(),
      v.description("The file's extension."),
      v.metadata({ examples: ['csv'] }),
    ),
    size: v.pipe(v.number(), v.description("The file's size in bytes.")),
    mime_type: v.pipe(
      v.string(),
      v.description("The file's mime type."),
      v.metadata({ examples: ['text/csv'] }),
    ),
  }),
  v.description("The details of the product's import file."),
)

export type AdminImportProducts = v.InferOutput<typeof AdminImportProductsSchema>

export const IndexInfoSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The index's ID.")),
    entity: v.pipe(v.string(), v.description("The index's entity.")),
    status: v.pipe(
      v.picklist(['pending', 'error', 'done', 'processing']),
      v.description("The index's syncing or ingesting status."),
    ),
    fields: v.pipe(
      v.array(v.pipe(v.string(), v.description("The index's fields."))),
      v.description("The index's fields."),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the index was last updated.'),
    ),
    last_synced_key: v.pipe(v.string(), v.description('The key of the last index sync.')),
  }),
  v.description("The index's metadata information."),
)

export type IndexInfo = v.InferOutput<typeof IndexInfoSchema>

export const AdminIndexDetailsResponseSchema = v.pipe(
  v.object({ metadata: v.pipe(v.array(IndexInfoSchema), v.description("The index's metadata.")) }),
  v.description("The index's metadata details."),
)

export type AdminIndexDetailsResponse = v.InferOutput<typeof AdminIndexDetailsResponseSchema>

export const AdminIndexSyncPayloadSchema = v.pipe(
  v.object({
    strategy: v.pipe(
      v.picklist(['full', 'reset']),
      v.description(
        'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
      ),
    ),
  }),
  v.description('The details of the index sync.'),
)

export type AdminIndexSyncPayload = v.InferOutput<typeof AdminIndexSyncPayloadSchema>

export const AdminInitializePaymentSessionSchema = v.pipe(
  v.object({
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider to initialize the session with.'),
      v.metadata({ examples: ['pp_stripe_stripe'] }),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description('Any data necessary for the payment provider to process the payment.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
        }),
      ),
    ),
  }),
  v.description('The details of the payment session to initialize in the payment collection.'),
)

export type AdminInitializePaymentSession = v.InferOutput<
  typeof AdminInitializePaymentSessionSchema
>

export const AdminInitiateReceiveReturnSchema = v.pipe(
  v.partial(
    v.object({
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      description: v.pipe(v.string(), v.description("The return's description.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The return's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The return receival details.'),
)

export type AdminInitiateReceiveReturn = v.InferOutput<typeof AdminInitiateReceiveReturnSchema>

export const AdminInitiateReturnRequestSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order the return belongs to.')),
    location_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the location the items are returned to.')),
    ),
    description: v.optional(v.pipe(v.string(), v.description("The return's description."))),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to send the customer a notification about the created return.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The return's details."),
)

export type AdminInitiateReturnRequest = v.InferOutput<typeof AdminInitiateReturnRequestSchema>

export const AdminInventoryItemResponseSchema = v.pipe(
  v.object({ inventory_item: AdminInventoryItemSchema }),
  v.description("The inventory item's details."),
)

export type AdminInventoryItemResponse = v.InferOutput<typeof AdminInventoryItemResponseSchema>

export const AdminRbacPolicySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The policy's ID.")),
    key: v.pipe(v.string(), v.description("The policy's key.")),
    resource: v.pipe(
      v.string(),
      v.description('The resource that the policy applies to.'),
      v.metadata({ examples: ['product'] }),
    ),
    operation: v.pipe(
      v.string(),
      v.description('The operation that the policy allows or denies.'),
      v.metadata({ examples: ['create'] }),
    ),
    name: v.pipe(v.string(), v.description("The policy's name. Used for display purposes.")),
    description: v.pipe(v.string(), v.description("The policy's description.")),
    metadata: v.pipe(
      v.object({}),
      v.description('Key-value pairs that hold additional information about the policy.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the policy was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the policy was last updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the policy was deleted.'),
    ),
  }),
  v.description('The details of an RBAC policy.'),
)

export type AdminRbacPolicy = v.InferOutput<typeof AdminRbacPolicySchema>

export const AdminRbacRoleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the RBAC role.')),
    name: v.pipe(v.string(), v.description('The name of the RBAC role.')),
    description: v.pipe(v.string(), v.description('The description of the RBAC role.')),
    metadata: v.pipe(
      v.object({}),
      v.description('Key-value pairs that hold additional information about the RBAC role.'),
    ),
    policies: v.optional(
      v.pipe(v.array(AdminRbacPolicySchema), v.description("The RBAC role's policies.")),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the RBAC role was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the RBAC role was last updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the RBAC role was deleted.'),
    ),
    scope: v.optional(
      v.pipe(
        v.object({
          type: v.pipe(
            v.string(),
            v.description("The type of the scope's entity, such as `organization`."),
          ),
          id: v.pipe(v.string(), v.description("The ID of the scope's entity, such as `org_123`.")),
        }),
        v.description('The scope the role is constrained to, if any.'),
      ),
    ),
  }),
  v.description('The details of an RBAC role.'),
)

export type AdminRbacRole = v.InferOutput<typeof AdminRbacRoleSchema>

export const AdminInviteSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The invite's ID.")),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description("The invite's email.")),
    accepted: v.pipe(v.boolean(), v.description('Whether the invite has been accepted.')),
    token: v.optional(v.pipe(v.string(), v.description("The invite's token."))),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The invite's expiry date."),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The invite's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the invite was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the invite was updated.'),
    ),
    rbac_roles: v.optional(
      v.pipe(v.array(AdminRbacRoleSchema), v.description('The roles of the invited user.')),
    ),
  }),
  v.description("The invite's details."),
)

export type AdminInvite = v.InferOutput<typeof AdminInviteSchema>

export const AdminInviteResponseSchema = v.pipe(
  v.object({ invite: AdminInviteSchema }),
  v.description("The invite's details."),
)

export type AdminInviteResponse = v.InferOutput<typeof AdminInviteResponseSchema>

export const AdminLayoutConfigurationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The layout configuration's ID.")),
    zone: v.pipe(v.string(), v.description("The layout configuration's zone.")),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user who created the layout configuration.'),
    ),
    is_system_default: v.pipe(
      v.boolean(),
      v.description('Whether the layout configuration is a system default.'),
    ),
    configuration: v.pipe(
      v.object({
        widgets: v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                hidden: v.pipe(v.boolean(), v.description('Whether the widget is hidden.')),
                section: v.pipe(
                  v.string(),
                  v.description('The section of the layout where the widget is placed.'),
                ),
                order: v.pipe(v.number(), v.description("The widget's order.")),
              }),
            ),
          ),
          v.description(
            "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
          ),
        ),
      }),
      v.description("The configuration's details."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the layout configuration was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the layout configuration was last updated.'),
    ),
  }),
  v.description("The layout configuration's details."),
)

export type AdminLayoutConfiguration = v.InferOutput<typeof AdminLayoutConfigurationSchema>

export const AdminLayoutConfigurationResponseSchema = v.pipe(
  v.object({
    personal_configuration: AdminLayoutConfigurationSchema,
    default_configuration: AdminLayoutConfigurationSchema,
    active_scope: v.pipe(
      v.picklist(['default', 'personal']),
      v.description('The active scope of the layout configuration.'),
    ),
  }),
  v.description('The details for a layout configuration response.'),
)

export type AdminLayoutConfigurationResponse = v.InferOutput<
  typeof AdminLayoutConfigurationResponseSchema
>

export const AdminLinkPriceListProductsSchema = v.pipe(
  v.partial(
    v.object({
      remove: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of a product.'))),
        v.description('The products to remove from the price list.'),
      ),
    }),
  ),
  v.description('The products removal details.'),
)

export type AdminLinkPriceListProducts = v.InferOutput<typeof AdminLinkPriceListProductsSchema>

export const AdminLinkProductOptionWithValuesSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The option's ID.")),
    value_ids: v.pipe(
      v.array(v.pipe(v.string(), v.description("The value's ID."))),
      v.description('The values to add to the product.'),
    ),
  }),
  v.description('The details for linking a product option with its values.'),
)

export type AdminLinkProductOptionWithValues = v.InferOutput<
  typeof AdminLinkProductOptionWithValuesSchema
>

export const AdminUpdateProductOptionValuesSchema = v.pipe(
  v.object({
    product_option_id: v.pipe(v.string(), v.description('The ID of the product option to update.')),
    add: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.pipe(v.string(), v.description('The value to add to the product option.')),
            v.pipe(
              v.object({
                value: v.pipe(v.string(), v.description('The value to add to the product option.')),
              }),
              v.description('The details of the value to add to the product option.'),
            ),
          ]),
        ),
        v.description('The values to add to the product option.'),
      ),
    ),
    remove: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The ID of the value to remove from the product option.'),
          ),
        ),
        v.description('The values to remove from the product option.'),
      ),
    ),
  }),
  v.description("The details to update a product option's values."),
)

export type AdminUpdateProductOptionValues = v.InferOutput<
  typeof AdminUpdateProductOptionValuesSchema
>

export const AdminLinkProductOptionsSchema = v.pipe(
  v.partial(
    v.object({
      add: v.pipe(
        v.array(
          v.union([
            v.pipe(v.string(), v.description('The details of the product option to add.')),
            AdminCreateProductOptionSchema,
            AdminLinkProductOptionWithValuesSchema,
          ]),
        ),
        v.description('The options to add to the product.'),
      ),
      remove: v.pipe(
        v.array(v.pipe(v.string(), v.description('The ID of the product option to remove.'))),
        v.description('The IDs of the product options to remove from the product.'),
      ),
      update: v.pipe(
        v.array(AdminUpdateProductOptionValuesSchema),
        v.description("The product's update."),
      ),
    }),
  ),
  v.description('The details of linking product options to a product.'),
)

export type AdminLinkProductOptions = v.InferOutput<typeof AdminLinkProductOptionsSchema>

export const AdminLocaleSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description("The locale's code in BCP 47 format."),
      v.metadata({ examples: ['fr-FR'] }),
    ),
    name: v.pipe(v.string(), v.description("The locale's display name.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time at which the locale was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time at which the locale was last updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time at which the locale was deleted.'),
    ),
  }),
  v.description("The locale's details."),
)

export type AdminLocale = v.InferOutput<typeof AdminLocaleSchema>

export const AdminLocaleListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of locales returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of locales skipped before retrieving the returned locales.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of locales matching the query.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    locales: v.pipe(v.array(AdminLocaleSchema), v.description('The list of locales.')),
  }),
  v.description('The list of locales with pagination details.'),
)

export type AdminLocaleListResponse = v.InferOutput<typeof AdminLocaleListResponseSchema>

export const AdminLocaleResponseSchema = v.pipe(
  v.object({ locale: AdminLocaleSchema }),
  v.description("The locale's details."),
)

export type AdminLocaleResponse = v.InferOutput<typeof AdminLocaleResponseSchema>

export const AdminMarkOrderFulfillmentAsDeliveredSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description(
          'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
        ),
      ),
    }),
  ),
  v.description('The details of marking an order fulfillment as delivered.'),
)

export type AdminMarkOrderFulfillmentAsDelivered = v.InferOutput<
  typeof AdminMarkOrderFulfillmentAsDeliveredSchema
>

export const AdminMarkPaymentCollectionAsPaidSchema = v.pipe(
  v.object({
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order associated with the payment collection.'),
    ),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
        ),
      ),
    ),
  }),
  v.description('The payment details.'),
)

export type AdminMarkPaymentCollectionAsPaid = v.InferOutput<
  typeof AdminMarkPaymentCollectionAsPaidSchema
>

export const AdminModuleSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description("The module's key, such as `rbac` or a custom module's name."),
    ),
  }),
  v.description('A module installed in the Medusa application.'),
)

export type AdminModule = v.InferOutput<typeof AdminModuleSchema>

export const AdminModulesListResponseSchema = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(AdminModuleSchema),
      v.description('The modules installed in the Medusa application.'),
    ),
  }),
  v.description('The list of installed modules.'),
)

export type AdminModulesListResponse = v.InferOutput<typeof AdminModulesListResponseSchema>

export const AdminNotificationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The notification's ID.")),
    to: v.pipe(
      v.string(),
      v.description(
        'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
      ),
    ),
    channel: v.pipe(
      v.string(),
      v.description('Through which channel is the notification sent through.'),
      v.metadata({ examples: ['email'] }),
    ),
    template: v.pipe(
      v.string(),
      v.description(
        "The ID of the template in a third-party service used as the notification's shape.",
      ),
    ),
    data: v.optional(
      v.pipe(v.object({}), v.description('Data payload to send with the notification.')),
    ),
    trigger_type: v.optional(
      v.pipe(
        v.string(),
        v.description('What triggered this notification.'),
        v.metadata({ examples: ['order.created'] }),
      ),
    ),
    resource_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
        ),
      ),
    ),
    resource_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the resource that triggered the notification.'),
        v.metadata({ examples: ['order'] }),
      ),
    ),
    receiver_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The ID of the user or customer that's receiving this notification."),
      ),
    ),
    original_notification_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the original notification, if this notification is resent.'),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the notification in an external or third-party system.'),
      ),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the provider used to send the notification.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the notification was created.'),
    ),
  }),
  v.description("The notification's details."),
)

export type AdminNotification = v.InferOutput<typeof AdminNotificationSchema>

export const AdminNotificationListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total count of items.')),
    notifications: v.pipe(
      v.array(AdminNotificationSchema),
      v.description('The list of notifications.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of notifications.'),
)

export type AdminNotificationListResponse = v.InferOutput<
  typeof AdminNotificationListResponseSchema
>

export const AdminNotificationResponseSchema = v.pipe(
  v.object({ notification: AdminNotificationSchema }),
  v.description("The notification's details."),
)

export type AdminNotificationResponse = v.InferOutput<typeof AdminNotificationResponseSchema>

export const AdminOrderChangeResponseSchema = v.pipe(
  v.object({ order_change: AdminOrderChangeSchema }),
  v.description('The details of the order change.'),
)

export type AdminOrderChangeResponse = v.InferOutput<typeof AdminOrderChangeResponseSchema>

export const AdminOrderChangesResponseSchema = v.pipe(
  v.object({
    order_changes: v.pipe(v.array(AdminOrderChangeSchema), v.description("An order's changes.")),
  }),
  v.description("The details of an order's changes."),
)

export type AdminOrderChangesResponse = v.InferOutput<typeof AdminOrderChangesResponseSchema>

export const AdminOrderEditPreviewResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema }),
  v.description('The preview of an order edit.'),
)

export type AdminOrderEditPreviewResponse = v.InferOutput<
  typeof AdminOrderEditPreviewResponseSchema
>

export const AdminOrderEditResponseSchema = v.pipe(
  v.object({ order_change: AdminOrderChangeSchema }),
  v.description("An order edit's details."),
)

export type AdminOrderEditResponse = v.InferOutput<typeof AdminOrderEditResponseSchema>

export const AdminOrderItemSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order this item belongs to.')),
    item_id: v.pipe(v.string(), v.description('The ID of the associated line item.')),
    version: v.pipe(v.number(), v.description("The order item's version.")),
    history: v.pipe(
      v.object({
        version: v.pipe(
          v.object({
            from: v.pipe(v.number(), v.description('The original version.')),
            to: v.pipe(v.number(), v.description('The new version.')),
          }),
          v.description('The version changes of the item.'),
        ),
      }),
      v.description("The order item's history."),
    ),
    item: AdminOrderLineItemSchema,
  }),
  v.description("The order item's details."),
)

export type AdminOrderItem = v.InferOutput<typeof AdminOrderItemSchema>

export const AdminOrderPreviewResponseSchema = v.pipe(
  v.object({ order: AdminOrderPreviewSchema }),
  v.description('The preview of an order.'),
)

export type AdminOrderPreviewResponse = v.InferOutput<typeof AdminOrderPreviewResponseSchema>

export const AdminOrderResponseSchema = v.pipe(
  v.object({ order: AdminOrderSchema }),
  v.description("An order's details."),
)

export type AdminOrderResponse = v.InferOutput<typeof AdminOrderResponseSchema>

export const AdminOrderReturnResponseSchema = v.pipe(
  v.object({ order: OrderSchema, return: AdminReturnSchema }),
  v.description('The order return details.'),
)

export type AdminOrderReturnResponse = v.InferOutput<typeof AdminOrderReturnResponseSchema>

export const AdminPaymentCollectionResponseSchema = v.pipe(
  v.object({ payment_collection: AdminPaymentCollectionSchema }),
  v.description("The payment collection's details."),
)

export type AdminPaymentCollectionResponse = v.InferOutput<
  typeof AdminPaymentCollectionResponseSchema
>

export const AdminPaymentResponseSchema = v.pipe(
  v.object({ payment: AdminPaymentSchema }),
  v.description("The payment's details."),
)

export type AdminPaymentResponse = v.InferOutput<typeof AdminPaymentResponseSchema>

export const AdminPluginSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description("The plugin's name.")) }),
  v.description("The plugin's details."),
)

export type AdminPlugin = v.InferOutput<typeof AdminPluginSchema>

export const AdminPluginsListResponseSchema = v.pipe(
  v.object({ plugins: v.pipe(v.array(AdminPluginSchema), v.description('The list of plugins.')) }),
  v.description('The list of plugins.'),
)

export type AdminPluginsListResponse = v.InferOutput<typeof AdminPluginsListResponseSchema>

export const AdminPostCancelClaimReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description("Whether to send the customer a notification about the claim's cancelation."),
      ),
    }),
  ),
  v.description('The details of canceling a claim.'),
)

export type AdminPostCancelClaimReqSchema = v.InferOutput<
  typeof AdminPostCancelClaimReqSchemaSchema
>

export const AdminPostCancelExchangeReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description(
          "Whether to send a notification to the customer about the exchange's cancelation.",
        ),
      ),
    }),
  ),
  v.description('The details of canceling an exchange.'),
)

export type AdminPostCancelExchangeReqSchema = v.InferOutput<
  typeof AdminPostCancelExchangeReqSchemaSchema
>

export const AdminPostCancelReturnReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description(
          "Whether to send the customer a notification about the return's cancelation.",
        ),
      ),
    }),
  ),
  v.description('The details of canceling a return.'),
)

export type AdminPostCancelReturnReqSchema = v.InferOutput<
  typeof AdminPostCancelReturnReqSchemaSchema
>

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      reason_id: v.pipe(v.string(), v.description('The ID of the associated return reason.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in an inbound (returned) item.'),
)

export type AdminPostExchangesRequestItemsReturnActionReqSchema = v.InferOutput<
  typeof AdminPostExchangesRequestItemsReturnActionReqSchemaSchema
>

export const AdminPostOrderEditsAddItemsReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              variant_id: v.pipe(
                v.string(),
                v.description('The ID of the associated product variant.'),
              ),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
              allow_backorder: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the item can be added even if there's no available invenotory quantity of the variant.",
                  ),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
              ),
              compare_at_unit_price: v.optional(
                v.pipe(
                  v.number(),
                  v.description('The original price of the item before a promotion or sale.'),
                ),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description('The details of items to be edited.'),
      ),
    }),
  ),
  v.description('The details of items to be edited.'),
)

export type AdminPostOrderEditsAddItemsReqSchema = v.InferOutput<
  typeof AdminPostOrderEditsAddItemsReqSchemaSchema
>

export const AdminPostOrderEditsItemsActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      unit_price: v.pipe(v.number(), v.description("The item's unit price.")),
      compare_at_unit_price: v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    }),
  ),
  v.description('The details to update in the item.'),
)

export type AdminPostOrderEditsItemsActionReqSchema = v.InferOutput<
  typeof AdminPostOrderEditsItemsActionReqSchemaSchema
>

export const AdminPostOrderEditsReqSchemaSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order this edit is for.')),
    description: v.optional(v.pipe(v.string(), v.description("The order edit's description."))),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order edit's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The order edit's details."),
)

export type AdminPostOrderEditsReqSchema = v.InferOutput<typeof AdminPostOrderEditsReqSchemaSchema>

export const AdminPostOrderEditsShippingActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(
        v.number(),
        v.description('Set a custom price for the shipping method.'),
      ),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The order edit's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description("The shipping method's details."),
)

export type AdminPostOrderEditsShippingActionReqSchema = v.InferOutput<
  typeof AdminPostOrderEditsShippingActionReqSchemaSchema
>

export const AdminPostOrderEditsShippingReqSchemaSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(v.number(), v.description('Set a custom price for the shipping method.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The shipping method's details."),
)

export type AdminPostOrderEditsShippingReqSchema = v.InferOutput<
  typeof AdminPostOrderEditsShippingReqSchemaSchema
>

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = v.pipe(
  v.object({
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description('Key-value pairs of custom data.'))),
  }),
  v.description("The order item's details to update."),
)

export type AdminPostOrderEditsUpdateItemQuantityReqSchema = v.InferOutput<
  typeof AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema
>

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    }),
  ),
  v.description('The details to update of the damaged item.'),
)

export type AdminPostReturnsDismissItemsActionReqSchema = v.InferOutput<
  typeof AdminPostReturnsDismissItemsActionReqSchemaSchema
>

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    }),
  ),
  v.description('The details of the received item.'),
)

export type AdminPostReturnsReceiveItemsActionReqSchema = v.InferOutput<
  typeof AdminPostReturnsReceiveItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      reason_id: v.pipe(v.string(), v.description('The ID of the associated return reason.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the item.'),
)

export type AdminPostReturnsRequestItemsActionReqSchema = v.InferOutput<
  typeof AdminPostReturnsRequestItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsReqSchemaSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description("The item's ID.")),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              description: v.optional(v.pipe(v.string(), v.description("The item's description."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
              reason_id: v.optional(
                v.pipe(v.string(), v.description('The ID of the associated return reason.')),
              ),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description("The items' details."),
      ),
    }),
  ),
  v.description("The items' details."),
)

export type AdminPostReturnsRequestItemsReqSchema = v.InferOutput<
  typeof AdminPostReturnsRequestItemsReqSchemaSchema
>

export const AdminPostReturnsShippingReqSchemaSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(v.number(), v.description('Set the price of the shipping method.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The exchange's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The shipping method's details."),
)

export type AdminPostReturnsShippingReqSchema = v.InferOutput<
  typeof AdminPostReturnsShippingReqSchemaSchema
>

export const AdminPriceListPriceSchema = v.pipe(
  v.object({
    variant_id: v.pipe(
      v.string(),
      v.description('The ID of the product variant this price list is for.'),
    ),
    rules: v.pipe(v.object({}), v.description("The price's rules.")),
    id: v.pipe(v.string(), v.description("The price's ID.")),
    title: v.pipe(v.string(), v.description("The price's title.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The price's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    raw_amount: v.pipe(v.object({}), v.description("The price's raw amount.")),
    min_quantity: v.pipe(
      v.number(),
      v.description(
        'The minimum quantity that must be available in the cart for the price to be applied.',
      ),
    ),
    max_quantity: v.pipe(
      v.number(),
      v.description(
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
      ),
    ),
    price_set_id: v.pipe(
      v.string(),
      v.description('The ID of the price set this price belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price was deleted.'),
    ),
  }),
  v.description("The details of a price list's price."),
)

export type AdminPriceListPrice = v.InferOutput<typeof AdminPriceListPriceSchema>

export const AdminPriceListSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price list's ID.")),
    title: v.pipe(v.string(), v.description("The price list's title.")),
    description: v.pipe(v.string(), v.description("The price list's description.")),
    rules: v.pipe(v.object({}), v.description("The price list's rules.")),
    starts_at: v.pipe(v.string(), v.description('The date the price list starts.')),
    ends_at: v.pipe(v.string(), v.description('The date the price list ends.')),
    status: v.pipe(v.picklist(['draft', 'active']), v.description("The price list's status.")),
    type: v.pipe(v.picklist(['sale', 'override']), v.description("The price list's type.")),
    prices: v.pipe(v.array(AdminPriceListPriceSchema), v.description("The price list's prices.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price list was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price list was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price list was deleted.'),
    ),
    metadata: v.pipe(v.object({}), v.description('Key-value pairs of custom data.')),
  }),
  v.description("The price list's details."),
)

export type AdminPriceList = v.InferOutput<typeof AdminPriceListSchema>

export const AdminPriceListBatchResponseSchema = v.pipe(
  v.object({
    created: v.pipe(v.array(AdminPriceSchema), v.description('The created prices.')),
    updated: v.pipe(v.array(AdminPriceSchema), v.description('The updated prices.')),
    deleted: v.pipe(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.description("A price's ID."))),
          v.description('The IDs of the deleted prices.'),
        ),
        object: v.pipe(
          v.optional(v.string(), 'price'),
          v.description('The name of the deleted object.'),
        ),
        deleted: v.pipe(v.boolean(), v.description('Whether the prices were deleted.')),
      }),
      v.description('The details of the deleted prices.'),
    ),
  }),
  v.description('The details of the created, updated, and deleted prices in a price list.'),
)

export type AdminPriceListBatchResponse = v.InferOutput<typeof AdminPriceListBatchResponseSchema>

export const AdminPriceListDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price list's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'price_list'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the price list was deleted.')),
  }),
  v.description('The details of the deleted price list.'),
)

export type AdminPriceListDeleteResponse = v.InferOutput<typeof AdminPriceListDeleteResponseSchema>

export const AdminPriceListListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    price_lists: v.pipe(v.array(AdminPriceListSchema), v.description('The list of price lists.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of price lists.'),
)

export type AdminPriceListListResponse = v.InferOutput<typeof AdminPriceListListResponseSchema>

export const AdminPriceListPriceListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of prices to return.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the prices.'),
    ),
    count: v.pipe(v.number(), v.description('The maximum number of prices available.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    prices: v.pipe(
      v.array(AdminPriceSchema),
      v.description('The list of prices associated with the price list.'),
    ),
  }),
  v.description('The list of prices associated with a price list.'),
)

export type AdminPriceListPriceListResponse = v.InferOutput<
  typeof AdminPriceListPriceListResponseSchema
>

export const AdminPriceListResponseSchema = v.pipe(
  v.object({ price_list: AdminPriceListSchema }),
  v.description("The price list's details."),
)

export type AdminPriceListResponse = v.InferOutput<typeof AdminPriceListResponseSchema>

export const AdminPricePreferenceSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price preference's ID.")),
    attribute: v.pipe(
      v.string(),
      v.description("The price preference's attribute."),
      v.metadata({ examples: ['region_id'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description("The price preference's value."),
      v.metadata({ examples: ['reg_123'] }),
    ),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description('Whether prices matching this preference include taxes.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price preference was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price preference was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the price preference was deleted.'),
    ),
  }),
  v.description("The price preference's details."),
)

export type AdminPricePreference = v.InferOutput<typeof AdminPricePreferenceSchema>

export const AdminPricePreferenceDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price preference's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'price_preference'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the price preference was deleted.')),
  }),
  v.description('The details of the deleted price preference.'),
)

export type AdminPricePreferenceDeleteResponse = v.InferOutput<
  typeof AdminPricePreferenceDeleteResponseSchema
>

export const AdminPricePreferenceListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total count of items.')),
    price_preferences: v.pipe(
      v.array(AdminPricePreferenceSchema),
      v.description('The list of price preferences.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of price preferences.'),
)

export type AdminPricePreferenceListResponse = v.InferOutput<
  typeof AdminPricePreferenceListResponseSchema
>

export const AdminPricePreferenceResponseSchema = v.pipe(
  v.object({ price_preference: AdminPricePreferenceSchema }),
  v.description("The price preference's details."),
)

export type AdminPricePreferenceResponse = v.InferOutput<typeof AdminPricePreferenceResponseSchema>

export const AdminProductCategoryDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product category's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'product_category'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the product category was deleted.')),
  }),
  v.description('The details of deleting the category.'),
)

export type AdminProductCategoryDeleteResponse = v.InferOutput<
  typeof AdminProductCategoryDeleteResponseSchema
>

export const AdminProductCategoryListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    product_categories: v.pipe(
      v.array(AdminProductCategorySchema),
      v.description('The list of product categories.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product categories.'),
)

export type AdminProductCategoryListResponse = v.InferOutput<
  typeof AdminProductCategoryListResponseSchema
>

export const AdminProductCategoryResponseSchema = v.pipe(
  v.object({ product_category: AdminProductCategorySchema }),
  v.description("The product category's details."),
)

export type AdminProductCategoryResponse = v.InferOutput<typeof AdminProductCategoryResponseSchema>

export const AdminProductDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'product'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the product was deleted.')),
  }),
  v.description('The details of the product deletion.'),
)

export type AdminProductDeleteResponse = v.InferOutput<typeof AdminProductDeleteResponseSchema>

export const AdminProductOptionDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product option's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'product_option'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the product option was deleted.')),
    parent: v.optional(AdminProductSchema),
  }),
  v.description('The details of the product option deletion.'),
)

export type AdminProductOptionDeleteResponse = v.InferOutput<
  typeof AdminProductOptionDeleteResponseSchema
>

export const AdminProductOptionResponseSchema = v.pipe(
  v.object({ product_option: AdminProductOptionSchema }),
  v.description("The product option's details."),
)

export type AdminProductOptionResponse = v.InferOutput<typeof AdminProductOptionResponseSchema>

export const AdminProductOptionValueDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the deleted product option value.')),
    object: v.pipe(
      v.optional(v.string(), 'product_option_value'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the Product Option Value was deleted.')),
    parent: v.optional(AdminProductOptionSchema),
  }),
  v.description('The details of the product option value deletion.'),
)

export type AdminProductOptionValueDeleteResponse = v.InferOutput<
  typeof AdminProductOptionValueDeleteResponseSchema
>

export const AdminProductOptionValueResponseSchema = v.pipe(
  v.object({ product_option_value: AdminProductOptionValueSchema }),
  v.description('The details of a product option value.'),
)

export type AdminProductOptionValueResponse = v.InferOutput<
  typeof AdminProductOptionValueResponseSchema
>

export const AdminProductResponseSchema = v.pipe(
  v.object({ product: AdminProductSchema }),
  v.description("The product's details."),
)

export type AdminProductResponse = v.InferOutput<typeof AdminProductResponseSchema>

export const AdminProductTagDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product tag's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'product_tag'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the product tag was deleted.')),
  }),
  v.description('The details of the product tag deletion.'),
)

export type AdminProductTagDeleteResponse = v.InferOutput<
  typeof AdminProductTagDeleteResponseSchema
>

export const AdminProductTagListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    product_tags: v.pipe(
      v.array(AdminProductTagSchema),
      v.description('The list of product tags.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product tags.'),
)

export type AdminProductTagListResponse = v.InferOutput<typeof AdminProductTagListResponseSchema>

export const AdminProductTagResponseSchema = v.pipe(
  v.object({ product_tag: AdminProductTagSchema }),
  v.description("The product tag's details."),
)

export type AdminProductTagResponse = v.InferOutput<typeof AdminProductTagResponseSchema>

export const AdminProductTypeDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product type's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'product_type'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the product type was deleted.')),
  }),
  v.description('The details of the product type deletion.'),
)

export type AdminProductTypeDeleteResponse = v.InferOutput<
  typeof AdminProductTypeDeleteResponseSchema
>

export const AdminProductTypeListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    product_types: v.pipe(
      v.array(AdminProductTypeSchema),
      v.description('The list of product types.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product types.'),
)

export type AdminProductTypeListResponse = v.InferOutput<typeof AdminProductTypeListResponseSchema>

export const AdminProductTypeResponseSchema = v.pipe(
  v.object({ product_type: AdminProductTypeSchema }),
  v.description("The product type's details."),
)

export type AdminProductTypeResponse = v.InferOutput<typeof AdminProductTypeResponseSchema>

export const AdminProductVariantDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product variant's ID.")),
    object: v.pipe(v.string(), v.description('The name of the deleted object.')),
    deleted: v.pipe(v.boolean(), v.description('Whether the product variant was deleted.')),
    parent: v.optional(AdminProductSchema),
  }),
  v.description("The details of the product variant's deletion."),
)

export type AdminProductVariantDeleteResponse = v.InferOutput<
  typeof AdminProductVariantDeleteResponseSchema
>

export const AdminProductVariantInventoryLinkSchema = v.pipe(
  v.object({
    Product: v.pipe(
      v.object({ variant_id: v.pipe(v.string(), v.description('The ID of the product variant.')) }),
      v.description("The product variant's details."),
    ),
    Inventory: v.pipe(
      v.object({
        inventory_item_id: v.pipe(v.string(), v.description('The ID of the inventory item.')),
      }),
      v.description("The inventory item's details."),
    ),
  }),
  v.description('A created association between a product variant and an inventory item.'),
)

export type AdminProductVariantInventoryLink = v.InferOutput<
  typeof AdminProductVariantInventoryLinkSchema
>

export const AdminProductVariantInventoryBatchResponseSchema = v.pipe(
  v.object({
    created: v.union([
      AdminProductVariantInventoryLinkSchema,
      v.pipe(
        v.array(AdminProductVariantInventoryLinkSchema),
        v.description('The created associations between product variants and inventory items.'),
      ),
    ]),
    updated: v.union([
      AdminProductVariantInventoryLinkSchema,
      v.pipe(
        v.array(AdminProductVariantInventoryLinkSchema),
        v.description('The updated associations between product variants and inventory items.'),
      ),
    ]),
    deleted: v.union([
      AdminProductVariantInventoryLinkSchema,
      v.pipe(
        v.array(AdminProductVariantInventoryLinkSchema),
        v.description('The deleted associations between product variants and inventory items.'),
      ),
    ]),
  }),
  v.description(
    'The created, updated, and deleted associations between variants and inventory items.',
  ),
)

export type AdminProductVariantInventoryBatchResponse = v.InferOutput<
  typeof AdminProductVariantInventoryBatchResponseSchema
>

export const AdminProductVariantInventoryLinkDeleteResponseSchema = v.pipe(
  v.object({
    id: AdminProductVariantInventoryLinkSchema,
    object: v.pipe(
      v.optional(v.string(), 'variant-inventory-item-link'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the association was deleted.')),
    parent: AdminProductVariantSchema,
  }),
  v.description(
    'The details of the deleted associated between a product variant and an inventory item.',
  ),
)

export type AdminProductVariantInventoryLinkDeleteResponse = v.InferOutput<
  typeof AdminProductVariantInventoryLinkDeleteResponseSchema
>

export const AdminProductVariantResponseSchema = v.pipe(
  v.object({ variant: AdminProductVariantSchema }),
  v.description("The product variant's details."),
)

export type AdminProductVariantResponse = v.InferOutput<typeof AdminProductVariantResponseSchema>

export const AdminPromotionSchema = v.pipe(
  v.object({
    application_method: v.optional(AdminApplicationMethodSchema),
    rules: v.optional(
      v.pipe(v.array(AdminPromotionRuleSchema), v.description("The promotion's rules.")),
    ),
    id: v.pipe(v.string(), v.description("The promotion's ID.")),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description("The promotion's code."),
        v.metadata({ examples: ['OFF50'] }),
      ),
    ),
    type: v.optional(
      v.pipe(v.picklist(['standard', 'buyget']), v.description("The promotion's type.")),
    ),
    is_automatic: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
        ),
      ),
    ),
    campaign_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the campaign this promotion belongs to.')),
    ),
    campaign: v.optional(AdminCampaignSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the promotion was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the promotion was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the promotion was deleted.'),
    ),
    status: v.optional(
      v.pipe(v.picklist(['draft', 'active', 'inactive']), v.description("The promotion's status.")),
    ),
    is_tax_inclusive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
        ),
      ),
    ),
    limit: v.optional(
      v.pipe(v.number(), v.description('The limit of times the promotion can be used.')),
    ),
    used: v.optional(
      v.pipe(v.number(), v.description('The number of times the promotion has been used.')),
    ),
    metadata: v.optional(
      v.pipe(v.object({}), v.description('Custom key-value pairs for the promotion.')),
    ),
  }),
  v.description("The promotion's details."),
)

export type AdminPromotion = v.InferOutput<typeof AdminPromotionSchema>

export const AdminPromotionResponseSchema = v.pipe(
  v.object({ promotion: AdminPromotionSchema }),
  v.description("The promotion's details."),
)

export type AdminPromotionResponse = v.InferOutput<typeof AdminPromotionResponseSchema>

export const AdminPropertyLabelDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the deleted property label.')),
    object: v.pipe(
      v.string(),
      v.description('The type of the deleted object, which is `property_label`.'),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Whether the property label was successfully deleted.'),
    ),
  }),
  v.description('The details of deleting a property label.'),
)

export type AdminPropertyLabelDeleteResponse = v.InferOutput<
  typeof AdminPropertyLabelDeleteResponseSchema
>

export const AdminPropertyLabelListResponseSchema = v.pipe(
  v.object({
    property_labels: v.pipe(
      v.array(AdminPropertyLabelSchema),
      v.description('TThe list of property labels.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of property labels.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
  }),
  v.description('The paginated list of property labels.'),
)

export type AdminPropertyLabelListResponse = v.InferOutput<
  typeof AdminPropertyLabelListResponseSchema
>

export const AdminPropertyLabelResponseSchema = v.pipe(
  v.object({ property_label: AdminPropertyLabelSchema }),
  v.description('The details of a property label.'),
)

export type AdminPropertyLabelResponse = v.InferOutput<typeof AdminPropertyLabelResponseSchema>

export const AdminRbacRoleAssignmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The assignment's ID.")),
    role_id: v.pipe(v.string(), v.description('The ID of the role the assignment is for.')),
    reference: v.pipe(
      v.string(),
      v.description('The type of entity the role is assigned to (e.g. `user`, `invite`).'),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the entity the role is assigned to.'),
    ),
    scope: v.pipe(
      v.string(),
      v.description(
        "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
      ),
    ),
    scope_id: v.pipe(
      v.string(),
      v.description(
        "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
      ),
    ),
    metadata: v.pipe(v.object({}), v.description("The assignment's metadata.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the assignment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the assignment was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the assignment was deleted.'),
    ),
  }),
  v.description('The assignment of an RBAC role to an entity, such as a user.'),
)

export type AdminRbacRoleAssignment = v.InferOutput<typeof AdminRbacRoleAssignmentSchema>

export const AdminReceiveItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the item in the order.')),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              description: v.optional(v.pipe(v.string(), v.description("The item's description."))),
              internal_note: v.optional(
                v.pipe(v.string(), v.description('A note viewed only by admin users.')),
              ),
            }),
            v.description("An item's details."),
          ),
        ),
        v.description('The items details.'),
      ),
    }),
  ),
  v.description('The items details.'),
)

export type AdminReceiveItems = v.InferOutput<typeof AdminReceiveItemsSchema>

export const AdminRefundPaymentSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description('The amount to refund.')),
      refund_reason_id: v.pipe(v.string(), v.description('The ID of a refund reason.')),
      note: v.pipe(v.string(), v.description('A note to attach to the refund.')),
      idempotency_key: v.pipe(v.string(), v.description("The payment's idempotency key.")),
    }),
  ),
  v.description("The refund's details."),
)

export type AdminRefundPayment = v.InferOutput<typeof AdminRefundPaymentSchema>

export const AdminRefundReasonSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The refund reason's ID.")),
    label: v.pipe(v.string(), v.description("The refund reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The refund reason's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The refund reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund reason was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the refund reason was updated.'),
    ),
    code: v.pipe(v.string(), v.description("The refund reason's code.")),
  }),
  v.description("The refund reason's details."),
)

export type AdminRefundReason = v.InferOutput<typeof AdminRefundReasonSchema>

export const AdminRefundReasonDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The refund reason's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'refund_reason'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the refund reason was deleted.')),
  }),
  v.description("The deletion's details."),
)

export type AdminRefundReasonDeleteResponse = v.InferOutput<
  typeof AdminRefundReasonDeleteResponseSchema
>

export const AdminRegionResponseSchema = v.pipe(
  v.object({ region: AdminRegionSchema }),
  v.description("The region's details."),
)

export type AdminRegionResponse = v.InferOutput<typeof AdminRegionResponseSchema>

export const AdminReindexSearchIndexSchema = v.pipe(
  v.object({
    since: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
        ),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions',
            description: 'Learn about search index definitions and their seed function',
          },
        }),
      ),
    ),
    strategy: v.pipe(
      v.optional(v.picklist(['swap', 'in_place']), 'swap'),
      v.description(
        "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
      ),
    ),
  }),
  v.description(
    'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  ),
)

export type AdminReindexSearchIndex = v.InferOutput<typeof AdminReindexSearchIndexSchema>

export const AdminRemoveDraftOrderPromotionsSchema = v.pipe(
  v.object({
    promo_codes: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('A promotion code to remove from the draft order.')),
      ),
      v.description('The promotion codes to remove from the draft order.'),
    ),
  }),
  v.description('The promotion codes to remove from the draft order.'),
)

export type AdminRemoveDraftOrderPromotions = v.InferOutput<
  typeof AdminRemoveDraftOrderPromotionsSchema
>

export const AdminRequestOrderEditSchema = v.pipe(
  v.partial(
    v.object({
      no_notification: v.pipe(
        v.boolean(),
        v.description(
          "Whether to send notifications to the customer regarding the order edit's updates.",
        ),
      ),
    }),
  ),
  v.description('The details of the request to edit an order.'),
)

export type AdminRequestOrderEdit = v.InferOutput<typeof AdminRequestOrderEditSchema>

export const AdminRequestOrderTransferSchema = v.pipe(
  v.object({
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer to transfer the order to.'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
        ),
      ),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('An internal note viewable only by admin users.')),
    ),
    update_order_email: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
      ),
    ),
  }),
  v.description('The details of the request to transfer the order.'),
)

export type AdminRequestOrderTransfer = v.InferOutput<typeof AdminRequestOrderTransferSchema>

export const AdminReservationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The reservation's ID.")),
    line_item_id: v.pipe(
      v.string(),
      v.description('The ID of the line item this reservation is for.'),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the quantity is reserved from.'),
    ),
    quantity: v.pipe(v.number(), v.description("The reservation's quantity.")),
    external_id: v.pipe(v.string(), v.description('An ID in an external system')),
    description: v.pipe(v.string(), v.description("The reservation's description.")),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the inventory item this reservation is associated with.'),
    ),
    inventory_item: v.optional(AdminInventoryItemSchema),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The reservation's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created this reservation.')),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date this reservation was deleted.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date this reservation was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date this reservation was updated.'),
      ),
    ),
  }),
  v.description("The reservation's details."),
)

export type AdminReservation = v.InferOutput<typeof AdminReservationSchema>

export const AdminReservationResponseSchema = v.pipe(
  v.object({ reservation: AdminReservationSchema }),
  v.description("The reservation's details."),
)

export type AdminReservationResponse = v.InferOutput<typeof AdminReservationResponseSchema>

export const AdminReturnPreviewResponseSchema = v.pipe(
  v.object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema }),
  v.description('The details of a return and a preview of the order once the return is applied.'),
)

export type AdminReturnPreviewResponse = v.InferOutput<typeof AdminReturnPreviewResponseSchema>

export const AdminReturnReasonSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return reason's ID.")),
    value: v.pipe(v.string(), v.description("The return reason's value.")),
    label: v.pipe(v.string(), v.description("The return reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The return reason's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return reason was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return reason was updated.'),
    ),
  }),
  v.description("The return reason's details."),
)

export type AdminReturnReason = v.InferOutput<typeof AdminReturnReasonSchema>

export const AdminReturnReasonDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return reason's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'return_reason'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the return reason was deleted.')),
  }),
  v.description('The details of the return reason deletion.'),
)

export type AdminReturnReasonDeleteResponse = v.InferOutput<
  typeof AdminReturnReasonDeleteResponseSchema
>

export const AdminReturnReasonListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    return_reasons: v.pipe(
      v.array(AdminReturnReasonSchema),
      v.description('The list of return reasons.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of return reasons.'),
)

export type AdminReturnReasonListResponse = v.InferOutput<
  typeof AdminReturnReasonListResponseSchema
>

export const AdminReturnReasonResponseSchema = v.pipe(
  v.object({ return_reason: AdminReturnReasonSchema }),
  v.description("The return reason's details."),
)

export type AdminReturnReasonResponse = v.InferOutput<typeof AdminReturnReasonResponseSchema>

export const AdminReturnResponseSchema = v.pipe(
  v.object({ return: AdminReturnSchema }),
  v.description("The return's details."),
)

export type AdminReturnResponse = v.InferOutput<typeof AdminReturnResponseSchema>

export const AdminRevokeApiKeySchema = v.pipe(
  v.partial(
    v.object({
      revoke_in: v.pipe(
        v.number(),
        v.description(
          'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
        ),
      ),
    }),
  ),
  v.description('The details of revoking the API key.'),
)

export type AdminRevokeApiKey = v.InferOutput<typeof AdminRevokeApiKeySchema>

export const BaseRuleOperatorOptionsSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The operator's ID."), v.metadata({ examples: ['in'] })),
    value: v.pipe(
      v.string(),
      v.description("The operator's value."),
      v.metadata({ examples: ['in'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description("The operator's label."),
      v.metadata({ examples: ['In'] }),
    ),
  }),
  v.description("The operator's details."),
)

export type BaseRuleOperatorOptions = v.InferOutput<typeof BaseRuleOperatorOptionsSchema>

export const AdminRuleAttributeOptionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description("The rule attribute's ID, which is a rule's `attribute` it refers to."),
      v.metadata({ examples: ['customer_group'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description("The rule attribute's value."),
      v.metadata({ examples: ['customer.groups.id'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description("The rule attribute option's label."),
      v.metadata({ examples: ['Customer Group'] }),
    ),
    operators: v.pipe(
      v.array(BaseRuleOperatorOptionsSchema),
      v.description("The attribute's operators."),
    ),
  }),
  v.description('The details of a potential rule attribute.'),
)

export type AdminRuleAttributeOption = v.InferOutput<typeof AdminRuleAttributeOptionSchema>

export const AdminRuleValueOptionSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.string(),
      v.description("The rule value's value."),
      v.metadata({ examples: ['reg_123'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description("The rule value's label."),
      v.metadata({ examples: ['Europe Region'] }),
    ),
  }),
  v.description('The details of a potential rule value.'),
)

export type AdminRuleValueOption = v.InferOutput<typeof AdminRuleValueOptionSchema>

export const AdminSalesChannelDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The sales channel's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'sales-channel'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the sales channel was deleted.')),
  }),
  v.description('The details of deleting a sales channel.'),
)

export type AdminSalesChannelDeleteResponse = v.InferOutput<
  typeof AdminSalesChannelDeleteResponseSchema
>

export const AdminSalesChannelResponseSchema = v.pipe(
  v.object({ sales_channel: AdminSalesChannelSchema }),
  v.description("The sales channel's details."),
)

export type AdminSalesChannelResponse = v.InferOutput<typeof AdminSalesChannelResponseSchema>

export const AdminSearchIndexFieldSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description("The field's dotted path in the index, such as `title` or `variants.sku`."),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
      ),
    ),
    searchable: v.pipe(
      v.boolean(),
      v.description('Whether the field is matched against a free-text search query.'),
    ),
    filterable: v.pipe(
      v.boolean(),
      v.description("Whether the field can be used in a search query's filters."),
    ),
    sortable: v.pipe(
      v.boolean(),
      v.description('Whether search results can be sorted by this field.'),
    ),
    facetable: v.pipe(
      v.boolean(),
      v.description('Whether the field can be used to build facets of search results.'),
    ),
  }),
  v.description('A leaf field stored in a search index, with the capabilities declared on it.'),
  v.metadata({
    externalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
  }),
)

export type AdminSearchIndexField = v.InferOutput<typeof AdminSearchIndexFieldSchema>

export const AdminSearchIndexSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
      ),
    ),
    entity: v.pipe(
      v.string(),
      v.description(
        "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description(
        'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/providers',
          description: 'Learn about Search Module Providers',
        },
      }),
    ),
    status: v.pipe(
      v.picklist(['error', 'pending', 'building', 'ready']),
      v.description(
        "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
      ),
    ),
    fields: v.pipe(
      v.array(AdminSearchIndexFieldSchema),
      v.description(
        'The leaf fields stored in the index, each with the capabilities declared on it.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
          description: 'Learn about search index field types and modifiers',
        },
      }),
    ),
  }),
  v.description('A search index registered in the application, and the fields it stores.'),
)

export type AdminSearchIndex = v.InferOutput<typeof AdminSearchIndexSchema>

export const AdminSearchIndexDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The name of the deleted search index.')),
    object: v.pipe(
      v.optional(v.string(), 'search_index'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Whether the search index was deleted successfully.'),
    ),
    deleted_versions: v.pipe(
      v.number(),
      v.description(
        "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
      ),
    ),
  }),
  v.description(
    'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  ),
)

export type AdminSearchIndexDeleteResponse = v.InferOutput<
  typeof AdminSearchIndexDeleteResponseSchema
>

export const AdminSearchIndexListResponseSchema = v.pipe(
  v.object({
    search_indexes: v.pipe(
      v.array(AdminSearchIndexSchema),
      v.description('The registered search indexes.'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
      ),
    ),
  }),
  v.description('The list of search indexes registered in the application.'),
)

export type AdminSearchIndexListResponse = v.InferOutput<typeof AdminSearchIndexListResponseSchema>

export const AdminSearchIndexReindexResponseSchema = v.pipe(
  v.object({
    job_id: v.pipe(v.string(), v.description('The ID of the triggered reindexing job.')),
    indexes: v.pipe(
      v.array(v.pipe(v.string(), v.description("The search index's name."))),
      v.description('The names of the indexes being reindexed.'),
    ),
  }),
  v.description(
    "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  ),
)

export type AdminSearchIndexReindexResponse = v.InferOutput<
  typeof AdminSearchIndexReindexResponseSchema
>

export const AdminServiceZoneDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The service zone's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'service_zone'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the service zone was deleted.')),
    parent: v.optional(AdminFulfillmentSetSchema),
  }),
  v.description('The details of the service zone deletion.'),
)

export type AdminServiceZoneDeleteResponse = v.InferOutput<
  typeof AdminServiceZoneDeleteResponseSchema
>

export const AdminServiceZoneResponseSchema = v.pipe(
  v.object({ service_zone: AdminServiceZoneSchema }),
  v.description("The service zone's details."),
)

export type AdminServiceZoneResponse = v.InferOutput<typeof AdminServiceZoneResponseSchema>

export const AdminSetActiveViewConfigurationSchema = v.pipe(
  v.object({
    view_configuration_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
      ),
    ),
  }),
  v.description('The details of a view configuration to set as active for the given entity.'),
)

export type AdminSetActiveViewConfiguration = v.InferOutput<
  typeof AdminSetActiveViewConfigurationSchema
>

export const AdminSetLayoutConfigurationSchema = v.pipe(
  v.object({
    is_default: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the layout configuration is set as the default for the zone.'),
      ),
    ),
    configuration: v.pipe(
      v.object({
        widgets: v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                hidden: v.pipe(
                  v.boolean(),
                  v.description('Whether the widget is hidden in the layout.'),
                ),
                section: v.pipe(
                  v.string(),
                  v.description('The section of the layout where the widget is placed.'),
                ),
                order: v.pipe(v.number(), v.description("The widget's order.")),
              }),
            ),
          ),
          v.description(
            "The widgets configuration for the layout. Each key represents a widget's ID, and the value is an object containing the widget's configuration details.",
          ),
        ),
      }),
      v.description("The layout's configuration."),
    ),
  }),
  v.description(
    'The details of setting the layout configuration for a zone in the admin dashboard.',
  ),
)

export type AdminSetLayoutConfiguration = v.InferOutput<typeof AdminSetLayoutConfigurationSchema>

export const AdminShippingOptionDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'shipping_option'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the shipping option was deleted.')),
  }),
  v.description("The details of the shipping option's deletion."),
)

export type AdminShippingOptionDeleteResponse = v.InferOutput<
  typeof AdminShippingOptionDeleteResponseSchema
>

export const AdminShippingOptionResponseSchema = v.pipe(
  v.object({ shipping_option: AdminShippingOptionSchema }),
  v.description("The shipping option's details."),
)

export type AdminShippingOptionResponse = v.InferOutput<typeof AdminShippingOptionResponseSchema>

export const AdminShippingOptionTypeDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option type's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'shipping_option_type'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the Shipping Option Type was deleted.')),
  }),
  v.description('The response returned after deleting a shipping option type.'),
)

export type AdminShippingOptionTypeDeleteResponse = v.InferOutput<
  typeof AdminShippingOptionTypeDeleteResponseSchema
>

export const AdminShippingOptionTypeListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before returning the results.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    shipping_option_types: v.pipe(
      v.array(AdminShippingOptionTypeSchema),
      v.description('The list of shipping option types.'),
    ),
  }),
  v.description('The paginated list of shipping option types.'),
)

export type AdminShippingOptionTypeListResponse = v.InferOutput<
  typeof AdminShippingOptionTypeListResponseSchema
>

export const AdminShippingOptionTypeResponseSchema = v.pipe(
  v.object({ shipping_option_type: AdminShippingOptionTypeSchema }),
  v.description("The shipping option type's details."),
)

export type AdminShippingOptionTypeResponse = v.InferOutput<
  typeof AdminShippingOptionTypeResponseSchema
>

export const AdminShippingProfileDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping profile's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'shipping_profile'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the shipping profile was deleted.')),
  }),
  v.description("The details of the shipping profile's deletion."),
)

export type AdminShippingProfileDeleteResponse = v.InferOutput<
  typeof AdminShippingProfileDeleteResponseSchema
>

export const AdminShippingProfileResponseSchema = v.pipe(
  v.object({ shipping_profile: AdminShippingProfileSchema }),
  v.description("The shipping profile's details."),
)

export type AdminShippingProfileResponse = v.InferOutput<typeof AdminShippingProfileResponseSchema>

export const AdminStockLocationDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The stock location's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'stock_location'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the stock location was deleted.')),
  }),
  v.description("The details of the stock location's deletion."),
)

export type AdminStockLocationDeleteResponse = v.InferOutput<
  typeof AdminStockLocationDeleteResponseSchema
>

export const AdminStockLocationListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    stock_locations: v.pipe(
      v.array(AdminStockLocationSchema),
      v.description('The list of stock locations.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of stock locations.'),
)

export type AdminStockLocationListResponse = v.InferOutput<
  typeof AdminStockLocationListResponseSchema
>

export const AdminStockLocationResponseSchema = v.pipe(
  v.object({ stock_location: AdminStockLocationSchema }),
  v.description("The stock location's details."),
)

export type AdminStockLocationResponse = v.InferOutput<typeof AdminStockLocationResponseSchema>

export const AdminStoreCurrencySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The currency's ID.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The currency's code."),
      v.metadata({ examples: ['usd'] }),
    ),
    store_id: v.pipe(v.string(), v.description('The ID of the store this currency belongs to.')),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this currency is the default in the store.'),
    ),
    currency: AdminCurrencySchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was deleted.'),
    ),
  }),
  v.description("The details of a store's currency."),
)

export type AdminStoreCurrency = v.InferOutput<typeof AdminStoreCurrencySchema>

export const AdminStoreLocaleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The locale's ID.")),
    locale_code: v.pipe(v.string(), v.description("The locale's code in BCP 47 format.")),
    store_id: v.pipe(v.string(), v.description('The ID of the store to which the locale belongs.')),
    locale: AdminLocaleSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the locale was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the locale was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the locale was deleted.'),
    ),
  }),
  v.description("The details of a store's locale."),
)

export type AdminStoreLocale = v.InferOutput<typeof AdminStoreLocaleSchema>

export const AdminStoreSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The store's ID.")),
    name: v.pipe(v.string(), v.description("The store's name.")),
    supported_currencies: v.pipe(
      v.array(AdminStoreCurrencySchema),
      v.description("The store's supported currencies."),
    ),
    default_sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel used by default in the store.'),
    ),
    default_region_id: v.pipe(
      v.string(),
      v.description('The ID of the region used by default in the store.'),
    ),
    default_location_id: v.pipe(
      v.string(),
      v.description('The ID of the stock location used by default in the store.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The store's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store was updated.'),
    ),
    supported_locales: v.pipe(
      v.array(AdminStoreLocaleSchema),
      v.description("The store's supported locales."),
    ),
  }),
  v.description("The store's details."),
)

export type AdminStore = v.InferOutput<typeof AdminStoreSchema>

export const AdminStoreCreditAccountSchema = v.pipe(
  v.object({
    customer: AdminCustomerSchema,
    id: v.pipe(v.string(), v.description("The store credit account's ID.")),
    customer_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the customer that the store credit account belongs to.'),
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The store credit account's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    credits: v.pipe(v.number(), v.description("The account's credits.")),
    debits: v.pipe(v.number(), v.description("The account's debits.")),
    balance: v.pipe(v.number(), v.description("The account's balance.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The store credit account's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store credit account was created at.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store credit account was updated at.'),
    ),
    code: v.optional(v.pipe(v.string(), v.description("The store credit account's code."))),
  }),
  v.description("The store credit account's details."),
)

export type AdminStoreCreditAccount = v.InferOutput<typeof AdminStoreCreditAccountSchema>

export const AdminStoreCreditAccountResponseSchema = v.pipe(
  v.object({ store_credit_account: AdminStoreCreditAccountSchema }),
  v.description("The store credit account's details."),
)

export type AdminStoreCreditAccountResponse = v.InferOutput<
  typeof AdminStoreCreditAccountResponseSchema
>

export const AdminStoreCreditAccountsResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.number(),
      v.description('The maximum number of store credit accounts to return.'),
    ),
    offset: v.pipe(
      v.number(),
      v.description('The number of store credit accounts to skip before retrieving the results.'),
    ),
    count: v.pipe(
      v.number(),
      v.description('The total number of store credit accounts available.'),
    ),
    store_credit_accounts: v.pipe(
      v.array(AdminStoreCreditAccountSchema),
      v.description('The list of store credit accounts.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description("The store credit account's estimate count."),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of store credit accounts.'),
)

export type AdminStoreCreditAccountsResponse = v.InferOutput<
  typeof AdminStoreCreditAccountsResponseSchema
>

export const AdminStoreListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    stores: v.pipe(v.array(AdminStoreSchema), v.description('The list of stores.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of stores.'),
)

export type AdminStoreListResponse = v.InferOutput<typeof AdminStoreListResponseSchema>

export const AdminStoreResponseSchema = v.pipe(
  v.object({ store: AdminStoreSchema }),
  v.description("The store's details."),
)

export type AdminStoreResponse = v.InferOutput<typeof AdminStoreResponseSchema>

export const AdminTaxProviderSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description("The tax provider's ID."),
      v.metadata({ examples: ['tp_taxjar_taxjar'] }),
    ),
    is_enabled: v.pipe(
      v.boolean(),
      v.description('Whether the tax provider is enabled in the Medusa application.'),
    ),
  }),
  v.description("The tax provider's details."),
)

export type AdminTaxProvider = v.InferOutput<typeof AdminTaxProviderSchema>

export const AdminTaxRegionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tax region's ID.")),
    country_code: v.pipe(
      v.string(),
      v.description("The tax region's country code."),
      v.metadata({ examples: ['us'] }),
    ),
    province_code: v.pipe(
      v.string(),
      v.description("The tax region's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The tax region's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    parent_id: v.pipe(v.string(), v.description('The ID of the parent tax region.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax region was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax region was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax region was deleted.'),
    ),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the tax region.'),
    ),
    tax_rates: v.pipe(v.array(v.object({})), v.description("The tax region's rates.")),
    parent: v.object({}),
    children: v.pipe(v.array(v.object({})), v.description("The tax region's children.")),
  }),
  v.description("The tax region's details."),
)

export type AdminTaxRegion = v.InferOutput<typeof AdminTaxRegionSchema>

export const AdminTaxRateRuleSchema = v.pipe(
  v.object({
    reference: v.pipe(
      v.string(),
      v.description('The name of the table this rule references.'),
      v.metadata({ examples: ['product_type'] }),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of a record in the table that this rule references.'),
      v.metadata({ examples: ['ptyp_1'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax rate rule was created.'),
    ),
  }),
  v.description("The tax rate rule's details."),
)

export type AdminTaxRateRule = v.InferOutput<typeof AdminTaxRateRuleSchema>

export const AdminTaxRateSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tax rate's ID.")),
    rate: v.pipe(v.number(), v.description('The rate to charge.'), v.metadata({ examples: [10] })),
    code: v.pipe(v.string(), v.description('The code the tax rate is identified by.')),
    name: v.pipe(v.string(), v.description("The tax rate's name.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The tax rate's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    tax_region_id: v.pipe(
      v.string(),
      v.description('The ID of the tax region this rate belongs to.'),
    ),
    is_combinable: v.pipe(
      v.boolean(),
      v.description('Whether the tax rate should be combined with parent rates.'),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this tax rate is the default in the tax region.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax rate was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax rate was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax rate was deleted.'),
    ),
    created_by: v.pipe(v.string(), v.description('The ID of the user that created the tax rate.')),
    tax_region: AdminTaxRegionSchema,
    rules: v.pipe(v.array(AdminTaxRateRuleSchema), v.description("The tax rate's rules.")),
  }),
  v.description("The tax rate's details."),
)

export type AdminTaxRate = v.InferOutput<typeof AdminTaxRateSchema>

export const AdminTaxRateDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tax rate's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'tax_rate'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the tax rate was deleted.')),
  }),
  v.description('The details of the tax rate deletion.'),
)

export type AdminTaxRateDeleteResponse = v.InferOutput<typeof AdminTaxRateDeleteResponseSchema>

export const AdminTaxRateResponseSchema = v.pipe(
  v.object({ tax_rate: AdminTaxRateSchema }),
  v.description("The tax rate's details."),
)

export type AdminTaxRateResponse = v.InferOutput<typeof AdminTaxRateResponseSchema>

export const AdminTaxRegionDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tax region's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'tax_region'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the tax region was deleted.')),
  }),
  v.description('The details of the tax region deletion.'),
)

export type AdminTaxRegionDeleteResponse = v.InferOutput<typeof AdminTaxRegionDeleteResponseSchema>

export const AdminTaxRegionResponseSchema = v.pipe(
  v.object({ tax_region: AdminTaxRegionSchema }),
  v.description("The tax region's details."),
)

export type AdminTaxRegionResponse = v.InferOutput<typeof AdminTaxRegionResponseSchema>

export const AdminTransactionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The transaction's ID.")),
    account_id: v.pipe(
      v.string(),
      v.description('The ID of the store credit account that the transaction belongs to.'),
    ),
    type: v.pipe(v.picklist(['credit', 'debit']), v.description("The transaction's type.")),
    amount: v.pipe(v.number(), v.description("The transaction's amount.")),
    account: AdminStoreCreditAccountSchema,
    note: v.optional(v.pipe(v.string(), v.description("The transaction's note."))),
    reference: v.optional(v.pipe(v.string(), v.description("The transaction's reference."))),
    reference_id: v.optional(v.pipe(v.string(), v.description("The transaction's reference ID."))),
    metadata: v.pipe(
      v.object({}),
      v.description("The transaction's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the transaction was created at.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the transaction was updated at.'),
    ),
  }),
  v.description("The transaction's details."),
)

export type AdminTransaction = v.InferOutput<typeof AdminTransactionSchema>

export const AdminTransactionsResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of transactions to return.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of transactions to skip before retrieving the results.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of transactions available.')),
    transactions: v.pipe(
      v.array(AdminTransactionSchema),
      v.description('The list of transactions.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description("The store credit account's estimate count."),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of transactions.'),
)

export type AdminTransactionsResponse = v.InferOutput<typeof AdminTransactionsResponseSchema>

export const AdminTransferOrderToGuestSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email to which the order will be transferred.'),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('The internal note for the order transfer.')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Details of the order transfer to a guest.')),
    ),
  }),
  v.description('The details of the order transfer to a guest.'),
)

export type AdminTransferOrderToGuest = v.InferOutput<typeof AdminTransferOrderToGuestSchema>

export const AdminTranslationEntitiesResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description("The entity's ID.")),
          translations: v.pipe(
            v.array(AdminTranslationSchema),
            v.description("The entity's translations."),
          ),
        }),
      ),
      v.description('The list of translatable entities.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of translatable entities.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    limit: v.pipe(
      v.number(),
      v.description('The maximum number of items returned in the response.'),
    ),
  }),
  v.description('The list of translatable entities.'),
)

export type AdminTranslationEntitiesResponse = v.InferOutput<
  typeof AdminTranslationEntitiesResponseSchema
>

export const AdminTranslationSettingsResponseSchema = v.pipe(
  v.object({
    translation_settings: v.pipe(v.object({}), v.description('The translation settings details.')),
  }),
  v.description("The translation settings' details."),
)

export type AdminTranslationSettingsResponse = v.InferOutput<
  typeof AdminTranslationSettingsResponseSchema
>

export const AdminTranslationStatisticsResponseSchema = v.pipe(
  v.object({
    statistics: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            by_locale: v.pipe(
              v.record(
                v.string(),
                v.partial(
                  v.object({
                    expected: v.pipe(
                      v.number(),
                      v.description('The total number of translatable fields.'),
                    ),
                    translated: v.pipe(
                      v.number(),
                      v.description('The number of translated fields.'),
                    ),
                    missing: v.pipe(
                      v.number(),
                      v.description('The number of fields that are yet to be translated.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
              ),
              v.metadata({
                examples: [{ 'fr-FR': { expected: 150, translated: 120, missing: 30 } }],
              }),
            ),
            expected: v.pipe(
              v.number(),
              v.description('The total number of translatable fields across specified locales.'),
            ),
            translated: v.pipe(
              v.number(),
              v.description('The number of translated fields across specified locales.'),
            ),
            missing: v.pipe(
              v.number(),
              v.description(
                'The number of fields that are yet to be translated across specified locales.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'The translation statistics for different entity types. The key is the entity type, and the value is an object containing the statistics for that entity type.',
      ),
      v.metadata({
        examples: [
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
    ),
  }),
  v.description('The translation statistics details.'),
)

export type AdminTranslationStatisticsResponse = v.InferOutput<
  typeof AdminTranslationStatisticsResponseSchema
>

export const AdminTranslationsBatchResponseSchema = v.pipe(
  v.object({
    created: v.pipe(v.array(AdminTranslationSchema), v.description('The created translations.')),
    updated: v.pipe(v.array(AdminTranslationSchema), v.description('The updated translations.')),
    deleted: v.pipe(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.description('A translation ID.'))),
          v.description('The IDs of the deleted translations.'),
        ),
        object: v.pipe(
          v.optional(v.string(), 'translation'),
          v.description('The type of object deleted.'),
        ),
        deleted: v.pipe(
          v.boolean(),
          v.description('Whether the translations were successfully deleted.'),
        ),
      }),
      v.description('Summary of the deleted translations.'),
    ),
  }),
  v.description('The batch response for managing translations.'),
)

export type AdminTranslationsBatchResponse = v.InferOutput<
  typeof AdminTranslationsBatchResponseSchema
>

export const AdminUnassignUserRoleSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        v.string(),
        v.description(
          "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
        ),
      ),
      scope_id: v.pipe(
        v.string(),
        v.description(
          "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
        ),
      ),
    }),
  ),
  v.description('The scope to unassign the role from the user in.'),
)

export type AdminUnassignUserRole = v.InferOutput<typeof AdminUnassignUserRoleSchema>

export const AdminUnassignUserRolesSchema = v.pipe(
  v.partial(
    v.object({
      assignments: v.pipe(
        v.array(
          v.pipe(
            v.object({
              role_id: v.pipe(
                v.string(),
                v.description('The ID of the role to unassign from the user.'),
              ),
              scope: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
                  ),
                ),
              ),
              scope_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
                  ),
                ),
              ),
            }),
            v.description('A role to unassign from the user.'),
          ),
        ),
        v.description('The roles to unassign from the user.'),
      ),
    }),
  ),
  v.description('The RBAC roles to unassign from a user.'),
)

export type AdminUnassignUserRoles = v.InferOutput<typeof AdminUnassignUserRolesSchema>

export const AdminUpdateApiKeySchema = v.pipe(
  v.object({ title: v.pipe(v.string(), v.description("The API key's title.")) }),
  v.description('The details to update in an API key.'),
)

export type AdminUpdateApiKey = v.InferOutput<typeof AdminUpdateApiKeySchema>

export const AdminUpdateClaimItemSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      reason_id: v.pipe(
        v.string(),
        v.description('The ID of the return reason associated with the item.'),
      ),
      internal_note: v.pipe(v.string(), v.description("A note that's only viewed by admin users.")),
    }),
  ),
  v.description('The details to update in the item.'),
)

export type AdminUpdateClaimItem = v.InferOutput<typeof AdminUpdateClaimItemSchema>

export const AdminUpdateClaimOutboundItemSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      reason_id: v.pipe(
        v.string(),
        v.description('The ID of the return reason associated with the item.'),
      ),
      internal_note: v.pipe(v.string(), v.description("A note that's only viewed by admin users.")),
    }),
  ),
  v.description('The details to update in the item.'),
)

export type AdminUpdateClaimOutboundItem = v.InferOutput<typeof AdminUpdateClaimOutboundItemSchema>

export const AdminUpdateCustomerGroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The customer group's name.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The customer group's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in a customer group.'),
)

export type AdminUpdateCustomerGroup = v.InferOutput<typeof AdminUpdateCustomerGroupSchema>

export const AdminUpdateDraftOrderSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The customer email associated with the draft order.'),
      ),
      shipping_address: OrderAddressSchema,
      billing_address: OrderAddressSchema,
      metadata: v.pipe(
        v.object({}),
        v.description("The draft order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      customer_id: v.pipe(
        v.string(),
        v.description('The ID of the customer associated with the draft order.'),
      ),
      sales_channel_id: v.pipe(
        v.string(),
        v.description('The ID of the sales channel associated with the draft order.'),
      ),
      locale: v.pipe(v.string(), v.description("The draft order's locale.")),
    }),
  ),
  v.description('The data to update in the draft order.'),
)

export type AdminUpdateDraftOrder = v.InferOutput<typeof AdminUpdateDraftOrderSchema>

export const AdminUpdateDraftOrderActionItemSchema = v.pipe(
  v.object({
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users about the item.')),
    ),
  }),
  v.description("The updates to make on a draft order's item."),
)

export type AdminUpdateDraftOrderActionItem = v.InferOutput<
  typeof AdminUpdateDraftOrderActionItemSchema
>

export const AdminUpdateDraftOrderActionShippingMethodSchema = v.pipe(
  v.object({
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    custom_amount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    internal_note: v.optional(
      v.pipe(
        v.string(),
        v.description('A note viewed only by admin users about the shipping method.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The updates to make on a changed shipping method.'),
)

export type AdminUpdateDraftOrderActionShippingMethod = v.InferOutput<
  typeof AdminUpdateDraftOrderActionShippingMethodSchema
>

export const AdminUpdateDraftOrderItemSchema = v.pipe(
  v.object({
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    unit_price: v.optional(v.pipe(v.number(), v.description("The item's unit price."))),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    internal_note: v.optional(
      v.pipe(v.string(), v.description('A note viewed only by admin users about the item.')),
    ),
    metadata: v.optional(v.pipe(v.object({}), v.description('Key-value pairs of custom data.'))),
  }),
  v.description("The updates to make on a draft order's item."),
)

export type AdminUpdateDraftOrderItem = v.InferOutput<typeof AdminUpdateDraftOrderItemSchema>

export const AdminUpdateDraftOrderShippingMethodSchema = v.pipe(
  v.partial(
    v.object({
      shipping_option_id: v.pipe(
        v.string(),
        v.description('The ID of the associated shipping option.'),
      ),
      custom_amount: v.pipe(
        v.number(),
        v.description(
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
        ),
      ),
      internal_note: v.pipe(
        v.string(),
        v.description('A note viewed only by admin users about the shipping method.'),
      ),
    }),
  ),
  v.description("The updates to make on a draft order's shipping method."),
)

export type AdminUpdateDraftOrderShippingMethod = v.InferOutput<
  typeof AdminUpdateDraftOrderShippingMethodSchema
>

export const AdminUpdateExchangeOutboundItemSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note only viewed by admin users.')),
    }),
  ),
  v.description('The details to update in an outbound item.'),
)

export type AdminUpdateExchangeOutboundItem = v.InferOutput<
  typeof AdminUpdateExchangeOutboundItemSchema
>

export const AdminUpdateFulfillmentSetServiceZoneSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The service zone's name.")),
      geo_zones: v.pipe(
        v.array(
          v.union([
            v.pipe(
              v.object({
                type: v.pipe(
                  v.optional(v.string(), 'country'),
                  v.description("The geo zone's type."),
                ),
                metadata: v.pipe(
                  v.object({}),
                  v.description("The geo zone's metadata."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
                country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
                id: v.optional(
                  v.pipe(v.string(), v.description('The ID of an existing geo zone.')),
                ),
              }),
              v.description('A country geo zone.'),
            ),
            v.pipe(
              v.object({
                type: v.pipe(
                  v.optional(v.string(), 'province'),
                  v.description("The geo zone's type."),
                ),
                metadata: v.pipe(
                  v.object({}),
                  v.description("The geo zone's metadata."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
                country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
                province_code: v.pipe(
                  v.string(),
                  v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                  v.metadata({
                    examples: ['us-ca'],
                    externalDocs: {
                      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                      description: 'Learn more about ISO 3166-2',
                    },
                  }),
                ),
                id: v.optional(
                  v.pipe(v.string(), v.description('The ID of an existing geo zone.')),
                ),
              }),
              v.description('A province geo zone.'),
            ),
            v.pipe(
              v.object({
                type: v.pipe(v.optional(v.string(), 'city'), v.description("The geo zone's type.")),
                metadata: v.pipe(
                  v.object({}),
                  v.description("The geo zone's metadata."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
                city: v.pipe(v.string(), v.description("The geo zone's city.")),
                country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
                province_code: v.pipe(
                  v.string(),
                  v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                  v.metadata({
                    examples: ['us-ca'],
                    externalDocs: {
                      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                      description: 'Learn more about ISO 3166-2',
                    },
                  }),
                ),
                id: v.optional(
                  v.pipe(v.string(), v.description('The ID of an existing geo zone.')),
                ),
              }),
              v.description('A city geo zone'),
            ),
            v.pipe(
              v.object({
                type: v.pipe(v.optional(v.string(), 'zip'), v.description("The geo zone's type.")),
                metadata: v.pipe(
                  v.object({}),
                  v.description("The geo zone's metadata."),
                  v.metadata({
                    externalDocs: {
                      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                      description: 'Learn how to manage metadata',
                    },
                  }),
                ),
                city: v.pipe(v.string(), v.description("The geo zone's city.")),
                country_code: v.pipe(v.string(), v.description("The geo zone's country code.")),
                province_code: v.pipe(
                  v.string(),
                  v.description("The geo zone's ISO 3166-2 province code. Must be lower-case."),
                  v.metadata({
                    examples: ['us-ca'],
                    externalDocs: {
                      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                      description: 'Learn more about ISO 3166-2',
                    },
                  }),
                ),
                postal_expression: v.pipe(
                  v.object({}),
                  v.description("The geo zone's postal expression or ZIP code."),
                ),
                id: v.optional(
                  v.pipe(v.string(), v.description('The ID of an existing geo zone.')),
                ),
              }),
              v.description('A ZIP geo zone.'),
            ),
          ]),
        ),
        v.description("The service zone's associated geo zones."),
      ),
    }),
  ),
  v.description("The service zone's details."),
)

export type AdminUpdateFulfillmentSetServiceZone = v.InferOutput<
  typeof AdminUpdateFulfillmentSetServiceZoneSchema
>

export const AdminUpdateGiftCardParamsSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(v.picklist(['pending', 'redeemed']), v.description("The gift card's status.")),
      value: v.pipe(v.number(), v.description("The gift card's amount.")),
      customer_id: v.pipe(
        v.string(),
        v.description('The ID of the customer that the gift card belongs to.'),
      ),
      currency_code: v.pipe(
        v.string(),
        v.description("The gift card's currency code."),
        v.metadata({ examples: ['usd'] }),
      ),
      note: v.pipe(v.string(), v.description("The gift card's note.")),
      expires_at: v.pipe(v.string(), v.description('The date the gift card expires at.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The gift card's metadata."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the gift card.'),
)

export type AdminUpdateGiftCardParams = v.InferOutput<typeof AdminUpdateGiftCardParamsSchema>

export const AdminUpdateInventoryItemSchema = v.pipe(
  v.partial(
    v.object({
      sku: v.pipe(v.string(), v.description("The inventory item's SKU.")),
      hs_code: v.pipe(v.string(), v.description("The inventory item's HS code.")),
      weight: v.pipe(v.number(), v.description("The inventory item's weight.")),
      length: v.pipe(v.number(), v.description("The inventory item's length.")),
      height: v.pipe(v.number(), v.description("The inventory item's height.")),
      width: v.pipe(v.number(), v.description("The inventory item's width.")),
      origin_country: v.pipe(v.string(), v.description("The inventory item's origin country.")),
      mid_code: v.pipe(v.string(), v.description("The inventory item's MID code.")),
      material: v.pipe(v.string(), v.description("The inventory item's material.")),
      title: v.pipe(v.string(), v.description("The inventory item's title.")),
      description: v.pipe(v.string(), v.description("The inventory item's description.")),
      requires_shipping: v.pipe(
        v.boolean(),
        v.description('Whether the inventory item requires shipping.'),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description(
          "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
        ),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The inventory item's metadata. Can be custom data in key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      unit_of_measure: v.pipe(
        v.string(),
        v.description("The inventory item's unit of measure."),
        v.metadata({ examples: ['kg'] }),
      ),
    }),
  ),
  v.description('The properties to update in the inventory item.'),
)

export type AdminUpdateInventoryItem = v.InferOutput<typeof AdminUpdateInventoryItemSchema>

export const AdminUpdateInventoryLevelSchema = v.pipe(
  v.partial(
    v.object({
      stocked_quantity: v.pipe(
        v.number(),
        v.description("The inventory level's stocked quantity."),
      ),
      incoming_quantity: v.pipe(
        v.number(),
        v.description("The inventory level's incoming quantity."),
      ),
    }),
  ),
  v.description('The properties to update in the inventory level.'),
)

export type AdminUpdateInventoryLevel = v.InferOutput<typeof AdminUpdateInventoryLevelSchema>

export const AdminUpdateOrderSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.pipe(v.string(), v.email()), v.description("The order's email.")),
      shipping_address: OrderAddressSchema,
      billing_address: OrderAddressSchema,
      metadata: v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    }),
  ),
  v.description('The details to update in the order.'),
)

export type AdminUpdateOrder = v.InferOutput<typeof AdminUpdateOrderSchema>

export const AdminUpdateOrderChangeSchema = v.pipe(
  v.partial(
    v.object({
      carry_over_promotions: v.pipe(
        v.boolean(),
        v.description(
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
        ),
      ),
      internal_note: v.pipe(v.string(), v.description("The order change's internal note.")),
    }),
  ),
  v.description('The data to update in the order change.'),
)

export type AdminUpdateOrderChange = v.InferOutput<typeof AdminUpdateOrderChangeSchema>

export const AdminUpdatePriceListSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description("The price list's title.")),
      description: v.pipe(v.string(), v.description("The price list's description.")),
      starts_at: v.pipe(v.string(), v.description('The date the price list starts.')),
      ends_at: v.pipe(v.string(), v.description('The date the price list ends.')),
      status: v.pipe(v.picklist(['active', 'draft']), v.description("The price list's status.")),
      type: v.pipe(v.picklist(['sale', 'override']), v.description("The price list's type.")),
      rules: v.pipe(
        v.object({}),
        v.description("The price list's rules."),
        v.metadata({ examples: [{ customer_group_id: ['cusgrp_123'] }] }),
      ),
      metadata: v.pipe(v.object({}), v.description('Key-value pairs of custom data.')),
    }),
  ),
  v.description('the details to update in a price list.'),
)

export type AdminUpdatePriceList = v.InferOutput<typeof AdminUpdatePriceListSchema>

export const AdminUpdatePricePreferenceSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description("The price preference's attribute."),
        v.metadata({ examples: ['region_id'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description("The price preference's value."),
        v.metadata({ examples: ['reg_123'] }),
      ),
      is_tax_inclusive: v.pipe(
        v.boolean(),
        v.description('Whether prices are tax inclusive for this price preference.'),
      ),
    }),
  ),
  v.description('The details to update in the price preference.'),
)

export type AdminUpdatePricePreference = v.InferOutput<typeof AdminUpdatePricePreferenceSchema>

export const AdminUpdateProductOptionSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description("The option's title.")),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.description('An option value.'))),
        v.description("The option's values."),
      ),
      id: v.pipe(v.string(), v.description("The option's ID.")),
      ranks: v.pipe(v.object({}), v.description("The product option's ranks.")),
      is_exclusive: v.pipe(
        v.boolean(),
        v.description(
          'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
        ),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description('Key-value pairs that hold additional information about the product option.'),
      ),
    }),
  ),
  v.description('The details to update in a product option.'),
)

export type AdminUpdateProductOption = v.InferOutput<typeof AdminUpdateProductOptionSchema>

export const AdminUpdateProductSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description("The product's title.")),
      subtitle: v.pipe(v.string(), v.description("The product's subtitle.")),
      description: v.pipe(v.string(), v.description("The product's description.")),
      is_giftcard: v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
      discountable: v.pipe(
        v.boolean(),
        v.description('Whether discounts can be applied on the product.'),
      ),
      images: v.pipe(
        v.array(
          v.pipe(
            v.object({ url: v.pipe(v.string(), v.description("The image's URL.")) }),
            v.description("The image's details."),
          ),
        ),
        v.description("The product's images."),
      ),
      thumbnail: v.pipe(v.string(), v.description("The product's thumbnail URL.")),
      handle: v.pipe(v.string(), v.description("The product's unique handle.")),
      status: v.pipe(
        v.picklist(['draft', 'proposed', 'published', 'rejected']),
        v.description("The product's status."),
      ),
      type_id: v.pipe(v.string(), v.description("The ID of the product's type.")),
      collection_id: v.pipe(v.string(), v.description("The ID of the product's collection.")),
      categories: v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The category's ID.")) }),
            v.description("The product's category."),
          ),
        ),
        v.description("The product's categories."),
      ),
      tags: v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The tag's ID.")) }),
            v.description("The product's tag."),
          ),
        ),
        v.description("The product's tags."),
      ),
      options: v.pipe(
        v.array(AdminUpdateProductOptionSchema),
        v.description("The product's options."),
      ),
      variants: v.pipe(
        v.array(v.union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema])),
        v.description(
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
        ),
      ),
      sales_channels: v.pipe(
        v.array(
          v.pipe(
            v.object({ id: v.pipe(v.string(), v.description("The sales channel's ID.")) }),
            v.description("The sales channel's details."),
          ),
        ),
        v.description('The sales channels that the product is available in.'),
      ),
      weight: v.pipe(v.number(), v.description("The product's weight.")),
      length: v.pipe(v.number(), v.description("The product's length.")),
      height: v.pipe(v.number(), v.description("The product's height.")),
      width: v.pipe(v.number(), v.description("The product's width.")),
      hs_code: v.pipe(v.string(), v.description("The product's HS code.")),
      mid_code: v.pipe(v.string(), v.description("The product's MID code.")),
      origin_country: v.pipe(v.string(), v.description("The product's origin country.")),
      material: v.pipe(v.string(), v.description("The product's material.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The product's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      external_id: v.pipe(
        v.string(),
        v.description('The ID of the product in an external or third-party system.'),
      ),
    }),
  ),
  v.description("The product's details."),
)

export type AdminUpdateProduct = v.InferOutput<typeof AdminUpdateProductSchema>

export const AdminUpdateProductCategorySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The product category's name.")),
      description: v.pipe(v.string(), v.description("The product category's description.")),
      handle: v.pipe(
        v.string(),
        v.description("The product category's handle. Must be a unique value."),
      ),
      is_internal: v.pipe(
        v.boolean(),
        v.description(
          "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
        ),
      ),
      is_active: v.pipe(v.boolean(), v.description('Whether the product category is active.')),
      parent_category_id: v.pipe(v.string(), v.description('The ID of a parent category.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The product category's metadata. Can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      rank: v.pipe(
        v.number(),
        v.description("The product category's rank among other categories."),
      ),
      external_id: v.pipe(
        v.string(),
        v.description("The product category's external ID used to link it with external systems."),
      ),
    }),
  ),
  v.description('The properties to update in the product category.'),
)

export type AdminUpdateProductCategory = v.InferOutput<typeof AdminUpdateProductCategorySchema>

export const AdminUpdateProductOptionValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description("The product option's value.")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Key-value pairs that hold additional information about the product option value.',
        ),
      ),
    }),
  ),
  v.description('The details of updating a product option value.'),
)

export type AdminUpdateProductOptionValue = v.InferOutput<
  typeof AdminUpdateProductOptionValueSchema
>

export const AdminUpdateProductTagSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description("The product tag's value.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The product tag's metadata. Can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      external_id: v.pipe(
        v.string(),
        v.description("The product tag's external ID used to link it with external systems."),
      ),
    }),
  ),
  v.description('The properties to update in the product tag.'),
)

export type AdminUpdateProductTag = v.InferOutput<typeof AdminUpdateProductTagSchema>

export const AdminUpdateProductTypeSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description("The product type's value.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The product type's metadata. Can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      external_id: v.pipe(
        v.string(),
        v.description("The product type's external ID used to link it with external systems."),
      ),
    }),
  ),
  v.description('The properties to update in the product type.'),
)

export type AdminUpdateProductType = v.InferOutput<typeof AdminUpdateProductTypeSchema>

export const AdminUpdatePromotionRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The buy rule's ID.")),
    operator: v.optional(
      v.pipe(
        v.picklist(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in']),
        v.description(
          "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description("The buy rule's description."))),
    attribute: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The attribute to compare against when checking whether a promotion can be applied on a cart.',
        ),
        v.metadata({ examples: ['items.product.id'] }),
      ),
    ),
    values: v.union([
      v.pipe(
        v.string(),
        v.description("The attribute's value."),
        v.metadata({ examples: ['prod_123'] }),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('An attribute value.'),
            v.metadata({ examples: ['prod_123'] }),
          ),
        ),
        v.description('The allowed attribute values.'),
      ),
    ]),
  }),
  v.description('The properties to update in a buy rule.'),
)

export type AdminUpdatePromotionRule = v.InferOutput<typeof AdminUpdatePromotionRuleSchema>

export const AdminUpdatePropertyLabelSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('The label of the property.')),
      description: v.pipe(v.string(), v.description("The property label's description.")),
    }),
  ),
  v.description('The details to update in a property label.'),
)

export type AdminUpdatePropertyLabel = v.InferOutput<typeof AdminUpdatePropertyLabelSchema>

export const AdminUpdateRefundReasonSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description("The refund reason's label.")),
      description: v.pipe(v.string(), v.description("The refund reason's description.")),
      code: v.pipe(v.string(), v.description("The refund reason's code.")),
    }),
  ),
  v.description('The properties to update in the refund reason.'),
)

export type AdminUpdateRefundReason = v.InferOutput<typeof AdminUpdateRefundReasonSchema>

export const AdminUpdateRegionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The region's name.")),
      currency_code: v.pipe(v.string(), v.description("The region's currency code.")),
      countries: v.pipe(
        v.array(v.pipe(v.string(), v.description('A country code.'))),
        v.description("The region's countries."),
      ),
      automatic_taxes: v.pipe(
        v.boolean(),
        v.description('Whether taxes are calculated automatically for carts in the region.'),
      ),
      payment_providers: v.pipe(
        v.array(v.pipe(v.string(), v.description("A payment provider's ID."))),
        v.description('The payment providers enabled in the region.'),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The region's metadata. Can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      is_tax_inclusive: v.pipe(
        v.boolean(),
        v.description('Whether the prices in the region are tax inclusive.'),
      ),
    }),
  ),
  v.description('The propeties to update in the region.'),
)

export type AdminUpdateRegion = v.InferOutput<typeof AdminUpdateRegionSchema>

export const AdminUpdateReservationSchema = v.pipe(
  v.partial(
    v.object({
      location_id: v.pipe(v.string(), v.description('The ID of the associated location.')),
      quantity: v.pipe(v.number(), v.description('The reserved quantity.')),
      description: v.pipe(v.string(), v.description("The reservation's description.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The reservation's metadata. Can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in the reservation.'),
)

export type AdminUpdateReservation = v.InferOutput<typeof AdminUpdateReservationSchema>

export const AdminUpdateReturnItemsSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description("The item's quantity.")),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      reason_id: v.pipe(v.string(), v.description('The ID of the associated return reason.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The claim's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the item.'),
)

export type AdminUpdateReturnItems = v.InferOutput<typeof AdminUpdateReturnItemsSchema>

export const AdminUpdateReturnReasonSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.description("The return reason's label.")),
    value: v.pipe(v.string(), v.description("The return reason's value.")),
    description: v.optional(v.pipe(v.string(), v.description("The return reason's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details to update in a return reason.'),
)

export type AdminUpdateReturnReason = v.InferOutput<typeof AdminUpdateReturnReasonSchema>

export const AdminUpdateReturnRequestSchema = v.pipe(
  v.partial(
    v.object({
      location_id: v.pipe(v.string(), v.description('The ID of the location to return items to.')),
      no_notification: v.pipe(
        v.boolean(),
        v.description(
          'Whether the customer should receive notifications about updates to the return.',
        ),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The return's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description("The return's details."),
)

export type AdminUpdateReturnRequest = v.InferOutput<typeof AdminUpdateReturnRequestSchema>

export const AdminUpdateReturnShippingSchema = v.pipe(
  v.partial(
    v.object({
      custom_amount: v.pipe(
        v.number(),
        v.description('Set a custom price for the shipping method.'),
      ),
      internal_note: v.pipe(v.string(), v.description('A note viewed only by admin users.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The return's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description("The shipping method's details."),
)

export type AdminUpdateReturnShipping = v.InferOutput<typeof AdminUpdateReturnShippingSchema>

export const AdminUpdateSalesChannelSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The sales channel's name.")),
      description: v.pipe(v.string(), v.description("The sales channel's description.")),
      is_disabled: v.pipe(v.boolean(), v.description('Whether the sales channel is disabled.')),
      metadata: v.pipe(
        v.object({}),
        v.description("The sales channel's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in the sales channel.'),
)

export type AdminUpdateSalesChannel = v.InferOutput<typeof AdminUpdateSalesChannelSchema>

export const PriceRuleSchema = v.pipe(
  v.object({
    attribute: v.pipe(v.string(), v.description("The rule's attribute.")),
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'lte', 'gte']),
      v.description("The rule's operator."),
    ),
    value: v.pipe(v.number(), v.description("The rule's value.")),
  }),
  v.description("The price rule's details."),
)

export type PriceRule = v.InferOutput<typeof PriceRuleSchema>

export const AdminUpdateShippingOptionPriceWithCurrencySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
        ),
      ),
      currency_code: v.pipe(
        v.string(),
        v.description("The price's currency code."),
        v.metadata({ examples: ['usd'] }),
      ),
      amount: v.pipe(v.number(), v.description("The price's amount.")),
      rules: v.pipe(
        v.array(PriceRuleSchema),
        v.description(
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
        ),
      ),
    }),
  ),
  v.description('The properties to update in a shipping option price with a currency.'),
)

export type AdminUpdateShippingOptionPriceWithCurrency = v.InferOutput<
  typeof AdminUpdateShippingOptionPriceWithCurrencySchema
>

export const AdminUpdateShippingOptionPriceWithRegionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
        ),
      ),
      region_id: v.pipe(
        v.string(),
        v.description('The ID of the region the price is associated with.'),
      ),
      amount: v.pipe(v.number(), v.description("The price's amount.")),
      rules: v.pipe(
        v.array(PriceRuleSchema),
        v.description(
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
        ),
      ),
    }),
  ),
  v.description('The properties to update in a shipping option price with a region.'),
)

export type AdminUpdateShippingOptionPriceWithRegion = v.InferOutput<
  typeof AdminUpdateShippingOptionPriceWithRegionSchema
>

export const AdminUpdateShippingOptionRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The rule's ID.")),
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']),
      v.description('The operator used to check whether a rule applies.'),
    ),
    attribute: v.pipe(
      v.string(),
      v.description('The name of a property or table that the rule applies to.'),
      v.metadata({ examples: ['customer_group'] }),
    ),
    value: v.union([
      v.pipe(
        v.string(),
        v.description('A value of the attribute that enables this rule.'),
        v.metadata({ examples: ['cusgroup_123'] }),
      ),
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A value of the attribute that enables this rule.'),
            v.metadata({ examples: ['cusgroup_123'] }),
          ),
        ),
        v.description('Values of the attribute that enable this rule.'),
      ),
    ]),
  }),
  v.description('The properties to update in the shipping option rule.'),
)

export type AdminUpdateShippingOptionRule = v.InferOutput<
  typeof AdminUpdateShippingOptionRuleSchema
>

export const AdminUpdateShippingOptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The shipping option's name.")),
      data: v.pipe(v.object({}), v.description("The shipping option's data.")),
      price_type: v.pipe(
        v.picklist(['flat', 'calculated']),
        v.description("The shipping option's price type."),
      ),
      provider_id: v.pipe(v.string(), v.description("The shipping option's provider id.")),
      shipping_profile_id: v.pipe(
        v.string(),
        v.description("The shipping option's shipping profile id."),
      ),
      type: AdminCreateShippingOptionTypeSchema,
      type_id: v.pipe(v.string(), v.description("The shipping option's type id.")),
      prices: v.pipe(
        v.array(
          v.union([
            AdminUpdateShippingOptionPriceWithCurrencySchema,
            AdminUpdateShippingOptionPriceWithRegionSchema,
          ]),
        ),
        v.description(
          "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
        ),
      ),
      rules: v.pipe(
        v.array(
          v.union([AdminCreateShippingOptionRuleSchema, AdminUpdateShippingOptionRuleSchema]),
        ),
        v.description("The shipping option's rules."),
      ),
      metadata: v.pipe(v.object({}), v.description("The shipping option's metadata.")),
    }),
  ),
  v.description('The properties to update in the shipping option type.'),
)

export type AdminUpdateShippingOption = v.InferOutput<typeof AdminUpdateShippingOptionSchema>

export const AdminUpdateShippingOptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description("The shipping option type's code.")),
      description: v.pipe(v.string(), v.description("The shipping option type's description.")),
      label: v.pipe(v.string(), v.description("The shipping option type's label.")),
    }),
  ),
  v.description('The properties to update in the shipping option type.'),
)

export type AdminUpdateShippingOptionType = v.InferOutput<
  typeof AdminUpdateShippingOptionTypeSchema
>

export const AdminUpdateShippingProfileSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The shipping profile's name.")),
      type: v.pipe(v.string(), v.description("The shipping profile's type.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The shipping profile's metadata."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in the shipping profile.'),
)

export type AdminUpdateShippingProfile = v.InferOutput<typeof AdminUpdateShippingProfileSchema>

export const AdminUpdateStockLocationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The stock location's name.")),
      address: AdminUpsertStockLocationAddressSchema,
      address_id: v.pipe(
        v.string(),
        v.description(
          'The ID of an existing stock location address to associate the stock location with.',
        ),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The stock location's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in a stock location.'),
)

export type AdminUpdateStockLocation = v.InferOutput<typeof AdminUpdateStockLocationSchema>

export const AdminUpdateStoreSupportedCurrencySchema = v.pipe(
  v.object({
    currency_code: v.pipe(
      v.string(),
      v.description("The currency's code."),
      v.metadata({ examples: ['usd'] }),
    ),
    is_default: v.optional(
      v.pipe(v.boolean(), v.description('Whether the currency is the default in the store.')),
    ),
    is_tax_inclusive: v.optional(
      v.pipe(v.boolean(), v.description('Whether prices using this currency are tax inclusive.')),
    ),
  }),
  v.description('The details to update in a supported currency of the store.'),
)

export type AdminUpdateStoreSupportedCurrency = v.InferOutput<
  typeof AdminUpdateStoreSupportedCurrencySchema
>

export const AdminUpdateStoreSupportedLocaleSchema = v.pipe(
  v.object({
    locale_code: v.pipe(
      v.string(),
      v.description(
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
      ),
      v.metadata({ examples: ['fr-FR'] }),
    ),
  }),
  v.description("The payload to update a store's supported locale."),
)

export type AdminUpdateStoreSupportedLocale = v.InferOutput<
  typeof AdminUpdateStoreSupportedLocaleSchema
>

export const AdminUpdateStoreSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("The store's name.")),
      supported_currencies: v.pipe(
        v.array(AdminUpdateStoreSupportedCurrencySchema),
        v.description("The store's supported currencies."),
      ),
      default_sales_channel_id: v.pipe(
        v.string(),
        v.description('The ID of the default sales channel in the store.'),
      ),
      default_region_id: v.pipe(
        v.string(),
        v.description('The ID of the default region in the store.'),
      ),
      default_location_id: v.pipe(
        v.string(),
        v.description('The ID of the default stock location in the store.'),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The store's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      supported_locales: v.pipe(
        v.array(AdminUpdateStoreSupportedLocaleSchema),
        v.description("The store's supported locales."),
      ),
    }),
  ),
  v.description('The properties to update in a store.'),
)

export type AdminUpdateStore = v.InferOutput<typeof AdminUpdateStoreSchema>

export const AdminUpdateTaxRateSchema = v.pipe(
  v.partial(
    v.object({
      rate: v.pipe(v.number(), v.description('The rate to charge.')),
      code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
      rules: v.pipe(v.array(AdminCreateTaxRateRuleSchema), v.description("The tax rate's rules.")),
      name: v.pipe(v.string(), v.description("The tax rate's name.")),
      is_default: v.pipe(
        v.boolean(),
        v.description('Whether the tax rate is the default in the store.'),
      ),
      is_combinable: v.pipe(
        v.boolean(),
        v.description('Whether the tax rate should be combined with parent rates.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
          },
        }),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The tax rate's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in the tax rate.'),
)

export type AdminUpdateTaxRate = v.InferOutput<typeof AdminUpdateTaxRateSchema>

export const AdminUpdateTaxRegionSchema = v.pipe(
  v.partial(
    v.object({
      province_code: v.pipe(
        v.string(),
        v.description("The tax region's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The tax region's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
      provider_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the tax provider to use when calculating taxes for this tax region.',
        ),
      ),
    }),
  ),
  v.description('The details to update in a tax region.'),
)

export type AdminUpdateTaxRegion = v.InferOutput<typeof AdminUpdateTaxRegionSchema>

export const AdminUpdateTranslationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the translation to update.')),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('The resource that the translation belongs to.'),
        v.metadata({ examples: ['product'] }),
      ),
    ),
    reference_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
        ),
        v.metadata({ examples: ['prod_123'] }),
      ),
    ),
    locale_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The translation's locale code in BCP 47 format."),
        v.metadata({ examples: ['fr-FR'] }),
      ),
    ),
    translations: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        ),
        v.metadata({
          examples: [
            {
              title: 'Chaussures Modifiées',
              description: 'Des chaussures élégantes et modifiées.',
            },
          ],
        }),
      ),
    ),
  }),
  v.description('The data for updating a translation.'),
)

export type AdminUpdateTranslation = v.InferOutput<typeof AdminUpdateTranslationSchema>

export const AdminUpdateUserSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description("The user's first name.")),
      last_name: v.pipe(v.string(), v.description("The user's last name.")),
      avatar_url: v.pipe(v.string(), v.description("The URL of the user's avatar.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The user's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The properties to update in a user.'),
)

export type AdminUpdateUser = v.InferOutput<typeof AdminUpdateUserSchema>

export const AdminUpdateVariantInventoryItemSchema = v.pipe(
  v.object({
    required_quantity: v.pipe(
      v.number(),
      v.description(
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      ),
    ),
  }),
  v.description("The properties to update of the variant's inventory item association."),
)

export type AdminUpdateVariantInventoryItem = v.InferOutput<
  typeof AdminUpdateVariantInventoryItemSchema
>

export const AdminUpdateViewConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      set_active: v.pipe(v.boolean(), v.description('Whether the view is set as active.')),
      name: v.pipe(v.string(), v.description("The view's name.")),
      is_system_default: v.pipe(
        v.boolean(),
        v.description('Whether the view is the system default.'),
      ),
      configuration: v.pipe(
        v.partial(
          v.object({
            search: v.pipe(v.string(), v.description('The search query used in the view.')),
            visible_columns: v.pipe(
              v.array(v.pipe(v.string(), v.description("The visible column's name."))),
              v.description("The configuration's visible columns."),
            ),
            column_order: v.pipe(
              v.array(v.pipe(v.string(), v.description("The column's name."))),
              v.description('The columns in the order they should be displayed.'),
            ),
            column_widths: v.pipe(v.object({}), v.description('The column widths in the view.')),
            filters: v.pipe(v.object({}), v.description('The filters applied to the view.')),
            sorting: v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the sorting column.')),
                desc: v.pipe(v.boolean(), v.description('Whether the sorting is descending.')),
              }),
              v.description('The sorting applied to the view.'),
            ),
          }),
        ),
        v.description("The view's configuration."),
      ),
    }),
  ),
  v.description('The details to update in a view configuration.'),
)

export type AdminUpdateViewConfiguration = v.InferOutput<typeof AdminUpdateViewConfigurationSchema>

export const AdminUploadPreSignedUrlSchema = v.pipe(
  v.object({
    originalname: v.pipe(v.string(), v.description("The file's original name.")),
    size: v.pipe(v.number(), v.description("The file's size in bytes.")),
    mime_type: v.pipe(
      v.string(),
      v.description("The file's mime type."),
      v.metadata({ examples: ['text/csv'] }),
    ),
    access: v.optional(
      v.pipe(
        v.picklist(['public', 'private']),
        v.description(
          'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
        ),
      ),
    ),
  }),
  v.description('The details of the file to upload.'),
)

export type AdminUploadPreSignedUrl = v.InferOutput<typeof AdminUploadPreSignedUrlSchema>

export const AdminUploadPreSignedUrlResponseSchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description("The file's pre-signed upload URL.")),
    filename: v.pipe(v.string(), v.description("The file's filename.")),
    originalname: v.pipe(v.string(), v.description("The file's orignal name.")),
    mime_type: v.pipe(
      v.string(),
      v.description("The file's mime type."),
      v.metadata({ examples: ['text/csv'] }),
    ),
    extension: v.pipe(
      v.string(),
      v.description("The file's extension."),
      v.metadata({ examples: ['csv'] }),
    ),
    size: v.pipe(v.number(), v.description("The file's size in bytes.")),
  }),
  v.description('The result of the pre-signed URL upload request.'),
)

export type AdminUploadPreSignedUrlResponse = v.InferOutput<
  typeof AdminUploadPreSignedUrlResponseSchema
>

export const AdminUserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The user's ID.")),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description("The user's email.")),
    first_name: v.pipe(v.string(), v.description("The user's first name.")),
    last_name: v.pipe(v.string(), v.description("The user's last name.")),
    avatar_url: v.pipe(v.string(), v.description("The URL of the user's avatar.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The user's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the user was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the user was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the user was deleted.'),
    ),
    roles: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description("The role's roles."))),
        v.description("The user's roles."),
      ),
    ),
  }),
  v.description("The user's details."),
)

export type AdminUser = v.InferOutput<typeof AdminUserSchema>

export const AdminUserAuthProvidersResponseSchema = v.pipe(
  v.object({
    providers: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description("The provider's identifier."),
          v.metadata({ examples: ['emailpass'] }),
        ),
      ),
      v.description(
        'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
      ),
    ),
  }),
  v.description(
    'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  ),
)

export type AdminUserAuthProvidersResponse = v.InferOutput<
  typeof AdminUserAuthProvidersResponseSchema
>

export const AdminUserDeleteResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The user's ID.")),
    object: v.pipe(
      v.optional(v.string(), 'user'),
      v.description('The name of the deleted object.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the user was deleted.')),
  }),
  v.description('The details of the deleted user.'),
)

export type AdminUserDeleteResponse = v.InferOutput<typeof AdminUserDeleteResponseSchema>

export const AdminUserListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    users: v.pipe(v.array(AdminUserSchema), v.description('The list of users.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of users.'),
)

export type AdminUserListResponse = v.InferOutput<typeof AdminUserListResponseSchema>

export const AdminUserResetPasswordTokenResponseSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description(
        "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
      ),
    ),
  }),
  v.description(
    "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  ),
)

export type AdminUserResetPasswordTokenResponse = v.InferOutput<
  typeof AdminUserResetPasswordTokenResponseSchema
>

export const AdminUserResponseSchema = v.pipe(
  v.object({ user: AdminUserSchema }),
  v.description("The user's details."),
)

export type AdminUserResponse = v.InferOutput<typeof AdminUserResponseSchema>

export const AdminUserRoleListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items retrieved.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items to skip before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    roles: v.pipe(v.array(AdminRbacRoleSchema), v.description('The list of roles.')),
  }),
  v.description('The paginated list of roles assigned to the user.'),
)

export type AdminUserRoleListResponse = v.InferOutput<typeof AdminUserRoleListResponseSchema>

export const AdminViewConfigurationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The view configuration's ID.")),
    entity: v.pipe(v.string(), v.description('The entity the view configuration belongs to.')),
    name: v.pipe(v.string(), v.description("The view configuration's name.")),
    user_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
      ),
    ),
    is_system_default: v.pipe(
      v.boolean(),
      v.description('Whether the view configuration is the system default.'),
    ),
    configuration: v.optional(
      v.pipe(
        v.object({
          visible_columns: v.pipe(
            v.array(v.pipe(v.string(), v.description("The visible column's name."))),
            v.description("The configuration's visible columns."),
          ),
          column_order: v.pipe(
            v.array(v.pipe(v.string(), v.description("The column's name."))),
            v.description('The columns in the order they should be displayed.'),
          ),
          column_widths: v.optional(
            v.pipe(v.object({}), v.description('The column widths in the view.')),
          ),
          filters: v.optional(
            v.pipe(v.object({}), v.description('The filters applied to the view.')),
          ),
          sorting: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the sorting column.')),
                desc: v.pipe(v.boolean(), v.description('Whether the sorting is descending.')),
              }),
              v.description('The sorting applied to the view.'),
            ),
          ),
          search: v.optional(v.pipe(v.string(), v.description("The configuration's search."))),
        }),
        v.description("The view's configuration."),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the view configuration was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the view configuration was updated.'),
    ),
  }),
  v.description('The details of a view configuration.'),
)

export type AdminViewConfiguration = v.InferOutput<typeof AdminViewConfigurationSchema>

export const AdminViewConfigurationResponseSchema = v.pipe(
  v.object({ view_configuration: AdminViewConfigurationSchema }),
  v.description('The details of a view configuration.'),
)

export type AdminViewConfigurationResponse = v.InferOutput<
  typeof AdminViewConfigurationResponseSchema
>

export const AdminViewsEntityColumnsResponseSchema = v.pipe(
  v.object({ columns: v.pipe(v.array(AdminColumnSchema), v.description("The view's columns.")) }),
  v.description("The view's columns."),
)

export type AdminViewsEntityColumnsResponse = v.InferOutput<
  typeof AdminViewsEntityColumnsResponseSchema
>

export const WorkflowExecutionFnSchema = v.pipe(
  v.object({
    state: v.pipe(
      v.picklist([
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
      ]),
      v.description("The invokation step's state."),
    ),
    status: v.pipe(
      v.picklist(['idle', 'ok', 'waiting_response', 'temp_failure', 'permanent_failure']),
      v.description("The invokation step's state."),
    ),
  }),
  v.description("The state of the step's invokation function."),
)

export type WorkflowExecutionFn = v.InferOutput<typeof WorkflowExecutionFnSchema>

export const WorkflowExecutionDefinitionSchema = v.pipe(
  v.object({
    async: v.optional(v.pipe(v.boolean(), v.description('Whether the step is async.'))),
    compensateAsync: v.optional(
      v.pipe(v.boolean(), v.description('Whether the compensation function of the step is async.')),
    ),
    noCompensation: v.optional(
      v.pipe(v.boolean(), v.description("Whether the step doesn't have a compensation function.")),
    ),
    continueOnPermanentFailure: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the workflow should continue executing even if its status is changed to failed.',
        ),
      ),
    ),
    skipOnPermanentFailure: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.description('The ID of the step to skip to in case of a permanent failure.'),
        ),
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the workflow should skip subsequent steps in case of a permanent failure.',
          ),
        ),
      ]),
    ),
    maxRetries: v.optional(
      v.pipe(v.number(), v.description('The maximum number of times to retry the step.')),
    ),
    noWait: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
      ),
    ),
    retryInterval: v.optional(
      v.pipe(
        v.number(),
        v.description('The interval in seconds between retry attempts when the step fails.'),
      ),
    ),
    retryIntervalAwaiting: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The interval in seconds to retry a step even if its status is `waiting_response`.',
        ),
      ),
    ),
    saveResponse: v.optional(
      v.pipe(v.boolean(), v.description("Whether the step's response is stored.")),
    ),
    timeout: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
        ),
      ),
    ),
    autoRetry: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the step should be automatically retried if it fails.'),
      ),
    ),
    maxAwaitingRetries: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The maximum number of times to retry the step while it's in the `waiting_response` state.",
        ),
      ),
    ),
  }),
  v.description("The step's definition details."),
)

export type WorkflowExecutionDefinition = v.InferOutput<typeof WorkflowExecutionDefinitionSchema>

export const AdminWorkflowExecutionExecutionSchema = v.pipe(
  v.object({
    steps: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description("The step's ID.")),
            invoke: WorkflowExecutionFnSchema,
            definition: WorkflowExecutionDefinitionSchema,
            compensate: WorkflowExecutionFnSchema,
            depth: v.pipe(
              v.number(),
              v.description("The step's depth in the workflow's execution."),
            ),
            startedAt: v.pipe(
              v.number(),
              v.description('The timestamp the step started executing.'),
            ),
          }),
        ),
      ),
      v.description(
        "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
      ),
    ),
  }),
  v.description("The workflow execution's steps details."),
)

export type AdminWorkflowExecutionExecution = v.InferOutput<
  typeof AdminWorkflowExecutionExecutionSchema
>

export const WorkflowExecutionContextSchema = v.pipe(
  v.object({
    data: v.optional(
      v.pipe(
        v.object({
          invoke: v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  output: v.pipe(
                    v.object({
                      output: v.pipe(v.any(), v.description("the step's output")),
                      compensateInput: v.pipe(
                        v.any(),
                        v.description("the compensation function's input."),
                      ),
                    }),
                    v.description("The invokation's details."),
                  ),
                }),
              ),
            ),
            v.description("The step's invokation details."),
          ),
          payload: v.optional(v.pipe(v.any(), v.description('the payload of the transaction.'))),
        }),
        v.description("The context's data."),
      ),
    ),
    compensate: v.pipe(v.object({}), v.description("The context's compensate.")),
    errors: v.pipe(
      v.array(
        v.pipe(
          v.object({
            error: v.pipe(v.object({}), v.description("The error's details.")),
            action: v.pipe(v.string(), v.description("The error's action.")),
            handlerType: v.pipe(v.string(), v.description("The error's handler type.")),
          }),
          v.description("The error's details."),
        ),
      ),
      v.description("The context's errors."),
    ),
  }),
  v.description("The workflow execution's context."),
)

export type WorkflowExecutionContext = v.InferOutput<typeof WorkflowExecutionContextSchema>

export const AdminWorkflowExecutionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The workflow execution's ID.")),
    workflow_id: v.pipe(v.string(), v.description('The ID of the workflow.')),
    transaction_id: v.pipe(v.string(), v.description("The workflow execution's transaction ID.")),
    execution: AdminWorkflowExecutionExecutionSchema,
    context: WorkflowExecutionContextSchema,
    state: v.pipe(
      v.picklist([
        'not_started',
        'invoking',
        'waiting_to_compensate',
        'compensating',
        'done',
        'reverted',
        'failed',
      ]),
      v.description("The workflow execution's state."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the workflow execution was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the workflow execution was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the workflow execution was deleted.'),
      ),
    ),
  }),
  v.description("The workflows execution's details."),
)

export type AdminWorkflowExecution = v.InferOutput<typeof AdminWorkflowExecutionSchema>

export const AdminWorkflowExecutionResponseSchema = v.pipe(
  v.object({ workflow_execution: AdminWorkflowExecutionSchema }),
  v.description("The workflow execution's details."),
)

export type AdminWorkflowExecutionResponse = v.InferOutput<
  typeof AdminWorkflowExecutionResponseSchema
>

export const ApiKeyResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The API key's ID.")),
    token: v.pipe(v.string(), v.description("The API key's token.")),
    redacted: v.pipe(
      v.string(),
      v.description(
        "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
      ),
    ),
    title: v.pipe(v.string(), v.description("The API key's title.")),
    type: v.pipe(
      v.picklist(['secret', 'publishable']),
      v.description(
        "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
      ),
    ),
    last_used_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the API key was last used.'),
    ),
    created_by: v.pipe(v.string(), v.description('The ID of the user that created the API key.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the API key was created.'),
    ),
    revoked_by: v.pipe(v.string(), v.description('The ID of the user that revoked the API key.')),
    revoked_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the API key was revoked.'),
    ),
  }),
  v.description("The API key's details."),
)

export type ApiKeyResponse = v.InferOutput<typeof ApiKeyResponseSchema>

export const AuthAdminSessionResponseSchema = v.pipe(
  v.object({ user: v.pipe(AdminUserSchema, v.description('The logged-in user.')) }),
  v.description("The authenticated user's details."),
)

export type AuthAdminSessionResponse = v.InferOutput<typeof AuthAdminSessionResponseSchema>

export const AuthCallbackResponseSchema = v.pipe(
  v.object({
    location: v.pipe(
      v.string(),
      v.description(
        'The location to redirect the user to for further authentication with the third-party provider.',
      ),
    ),
  }),
  v.description("The authentication's details."),
)

export type AuthCallbackResponse = v.InferOutput<typeof AuthCallbackResponseSchema>

export const AuthProviderSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description("The provider's static identifier (for example, `oidc` or `emailpass`)."),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The name to display for the provider in a frontend application.'),
    ),
    flow: v.pipe(
      v.picklist(['credentials', 'redirect']),
      v.description(
        'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
      ),
    ),
  }),
  v.description(
    'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  ),
)

export type AuthProvider = v.InferOutput<typeof AuthProviderSchema>

export const AuthProvidersListResponseSchema = v.pipe(
  v.object({
    providers: v.pipe(v.array(AuthProviderSchema), v.description('The list of auth providers.')),
  }),
  v.description('The response of listing the auth providers available.'),
)

export type AuthProvidersListResponse = v.InferOutput<typeof AuthProvidersListResponseSchema>

export const AuthResponseSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('The JWT token used for registration or authentication.'),
    ),
  }),
  v.description("The authentication's details."),
)

export type AuthResponse = v.InferOutput<typeof AuthResponseSchema>

export const StoreCustomerAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    address_name: v.pipe(v.string(), v.description("The address's name.")),
    is_default_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the address is used for shipping by default.'),
    ),
    is_default_billing: v.pipe(
      v.boolean(),
      v.description('Whether the address is used for billing by default.'),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer the address belongs to.'),
    ),
    company: v.pipe(v.string(), v.description("The address's company.")),
    first_name: v.pipe(v.string(), v.description("The address's first name.")),
    last_name: v.pipe(v.string(), v.description("The address's last name.")),
    address_1: v.pipe(v.string(), v.description("The address's first line.")),
    address_2: v.pipe(v.string(), v.description("The address's second line.")),
    city: v.pipe(v.string(), v.description("The address's city.")),
    country_code: v.pipe(
      v.string(),
      v.description("The address's country code."),
      v.metadata({ examples: ['usd'] }),
    ),
    province: v.pipe(
      v.string(),
      v.description("The address's lower-case ISO 3166-2 province code."),
      v.metadata({
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
    phone: v.pipe(v.string(), v.description("The address's phone.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description("The customer address's details"),
)

export type StoreCustomerAddress = v.InferOutput<typeof StoreCustomerAddressSchema>

export const StoreCustomerSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The customer's ID.")),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description("The customer's email.")),
    default_billing_address_id: v.pipe(
      v.string(),
      v.description('The ID of the address used for billing by default.'),
    ),
    default_shipping_address_id: v.pipe(
      v.string(),
      v.description('The ID of the address used for shipping by default.'),
    ),
    company_name: v.pipe(v.string(), v.description("The customer's company name.")),
    first_name: v.pipe(v.string(), v.description("The customer's first name.")),
    last_name: v.pipe(v.string(), v.description("The customer's last name.")),
    addresses: v.pipe(
      v.array(StoreCustomerAddressSchema),
      v.description("The customer's addresses."),
    ),
    phone: v.optional(v.pipe(v.string(), v.description("The customer's phone."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The customer's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the customer was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the customer was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the customer was deleted.'),
      ),
    ),
  }),
  v.description("The customer's details."),
)

export type StoreCustomer = v.InferOutput<typeof StoreCustomerSchema>

export const AuthStoreSessionResponseSchema = v.pipe(
  v.object({ user: v.pipe(StoreCustomerSchema, v.description('The logged-in customer.')) }),
  v.description("The authenticated customer's details."),
)

export type AuthStoreSessionResponse = v.InferOutput<typeof AuthStoreSessionResponseSchema>

export const BaseRegionCountrySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The country's ID.")),
    iso_2: v.optional(
      v.pipe(v.string(), v.description("The country's iso 2."), v.metadata({ examples: ['us'] })),
    ),
    iso_3: v.optional(
      v.pipe(v.string(), v.description("The country's iso 3."), v.metadata({ examples: ['usa'] })),
    ),
    num_code: v.optional(
      v.pipe(v.string(), v.description("The country's num code."), v.metadata({ examples: [840] })),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The country's name."))),
    display_name: v.optional(v.pipe(v.string(), v.description("The country's display name."))),
  }),
  v.description("The country's details."),
)

export type BaseRegionCountry = v.InferOutput<typeof BaseRegionCountrySchema>

export const BaseRegionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The region's ID.")),
    name: v.pipe(v.string(), v.description("The region's name.")),
    currency_code: v.pipe(v.string(), v.description("The region's currency code.")),
    automatic_taxes: v.optional(
      v.pipe(v.boolean(), v.description("The region's automatic taxes.")),
    ),
    countries: v.optional(
      v.pipe(v.array(BaseRegionCountrySchema), v.description("The region's countries.")),
    ),
    payment_providers: v.optional(
      v.pipe(v.array(AdminPaymentProviderSchema), v.description("The region's payment providers.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The region's metadata."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The region's created at."),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The region's updated at."),
      ),
    ),
  }),
  v.description("The region's details."),
)

export type BaseRegion = v.InferOutput<typeof BaseRegionSchema>

export const BaseCartAddressSchema = v.pipe(
  v.object({}),
  v.description("The cart's shipping address."),
)

export type BaseCartAddress = v.InferOutput<typeof BaseCartAddressSchema>

export const BaseShippingMethodTaxLineSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method this tax line belongs to.'),
    ),
    total: v.pipe(v.number(), v.description("The method's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The method's total excluding taxes, including promotions."),
    ),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The charged rate.')),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the tax provider used to calculate the tax line.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
  }),
  v.description("The tax line's details"),
)

export type BaseShippingMethodTaxLine = v.InferOutput<typeof BaseShippingMethodTaxLineSchema>

export const BaseShippingMethodAdjustmentSchema = v.pipe(
  v.object({
    shipping_method: v.object({}),
    shipping_method_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping method this adjustment applies on.'),
    ),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    cart_id: v.pipe(v.string(), v.description('The ID of the associated cart.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied promotion.'))),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
  }),
  v.description("The adjustment's details."),
)

export type BaseShippingMethodAdjustment = v.InferOutput<typeof BaseShippingMethodAdjustmentSchema>

export const BaseCartShippingMethodSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    cart_id: v.pipe(
      v.string(),
      v.description('The ID of the cart this shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount is tax inclusive."),
    ),
    shipping_option_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the shipping option this method was created from.'),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The shipping method's data, useful for fulfillment handling by third-party services.",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    tax_lines: v.optional(
      v.pipe(
        v.array(BaseShippingMethodTaxLineSchema),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(BaseShippingMethodAdjustmentSchema),
        v.description("The shipping method's adjustments, such as applied promotions."),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
    original_total: v.optional(
      v.pipe(
        v.number(),
        v.description("The shipping method's original total before discounts, including taxes."),
      ),
    ),
    original_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description("The shipping method's original subtotal before discounts, excluding taxes."),
      ),
    ),
    original_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description("The shipping method's original tax total before discounts."),
      ),
    ),
    total: v.optional(
      v.pipe(
        v.number(),
        v.description("The shipping method's total after discounts, including taxes."),
      ),
    ),
    subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description("The shipping method's subtotal before discounts, excluding taxes."),
      ),
    ),
    tax_total: v.optional(
      v.pipe(v.number(), v.description("The shipping method's tax total after discounts.")),
    ),
    discount_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
        ),
      ),
    ),
    discount_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
        ),
      ),
    ),
  }),
  v.description("A cart's shipping method."),
)

export type BaseCartShippingMethod = v.InferOutput<typeof BaseCartShippingMethodSchema>

export const BaseCartSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The cart's ID.")),
    region: v.optional(BaseRegionSchema),
    region_id: v.optional(v.pipe(v.string(), v.description("The cart's region id."))),
    customer_id: v.optional(v.pipe(v.string(), v.description("The cart's customer id."))),
    sales_channel_id: v.optional(v.pipe(v.string(), v.description("The cart's sales channel id."))),
    email: v.optional(v.pipe(v.pipe(v.string(), v.email()), v.description("The cart's email."))),
    currency_code: v.pipe(v.string(), v.description("The cart's currency code.")),
    shipping_address: v.optional(BaseCartAddressSchema),
    billing_address: v.optional(BaseCartAddressSchema),
    items: v.optional(v.pipe(v.array(v.object({})), v.description("The cart's items."))),
    shipping_methods: v.optional(
      v.pipe(v.array(BaseCartShippingMethodSchema), v.description("The cart's shipping methods.")),
    ),
    payment_collection: v.optional(BasePaymentCollectionSchema),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The cart's metadata."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The cart's created at."),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The cart's updated at."),
      ),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original totals before discounts, including taxes.",
      ),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' original tax totals before discounts."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' totals after discounts, including taxes."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The sum of all line items' subtotals before discounts, excluding taxes."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' tax totals after discounts."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description(
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      ),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description(
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      ),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description(
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description("The cart's final total after discounts and credit lines, including taxes."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description(
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      ),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description(
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      ),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
      ),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description(
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
      ),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The cart's gift card total.")),
    gift_card_tax_total: v.pipe(v.number(), v.description("The cart's gift card tax total.")),
    shipping_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' totals after discounts, including taxes."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      ),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' tax totals after discounts."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original totals before discounts, including taxes.",
      ),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' original tax totals before discounts."),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the cart was completed.'),
      ),
    ),
  }),
  v.description("The item's cart."),
)

export type BaseCart = v.InferOutput<typeof BaseCartSchema>

export const BaseLineItemAdjustmentSchema = v.pipe(
  v.object({
    item: v.object({}),
    item_id: v.pipe(v.string(), v.description('The ID of the item this adjustment applies on.')),
    id: v.pipe(v.string(), v.description("The adjustment's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The adjustment's code."))),
    amount: v.pipe(v.number(), v.description("The adjustment's amount.")),
    cart_id: v.pipe(v.string(), v.description('The ID of the cart this adjustment belongs to.')),
    description: v.optional(v.pipe(v.string(), v.description("The adjustment's description."))),
    promotion_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the promotion applied by this adjustment.')),
    ),
    provider_id: v.optional(v.pipe(v.string(), v.description("The adjustment's provider ID."))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the adjustment was updated.'),
    ),
  }),
  v.description("The adjustment's details."),
)

export type BaseLineItemAdjustment = v.InferOutput<typeof BaseLineItemAdjustmentSchema>

export const BaseCartLineItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    subtitle: v.optional(v.pipe(v.string(), v.description("The item's subtitle."))),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The item's thumbnail."))),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    product: v.optional(BaseProductSchema),
    product_id: v.optional(v.pipe(v.string(), v.description("The item's product id."))),
    product_title: v.optional(v.pipe(v.string(), v.description("The item's product title."))),
    product_description: v.optional(
      v.pipe(v.string(), v.description("The item's product description.")),
    ),
    product_subtitle: v.optional(v.pipe(v.string(), v.description("The item's product subtitle."))),
    product_type: v.optional(v.pipe(v.string(), v.description("The item's product type."))),
    product_collection: v.optional(
      v.pipe(v.string(), v.description("The item's product collection.")),
    ),
    product_handle: v.optional(v.pipe(v.string(), v.description("The item's product handle."))),
    variant: v.optional(BaseProductVariantSchema),
    variant_id: v.optional(v.pipe(v.string(), v.description("The item's variant id."))),
    variant_sku: v.optional(v.pipe(v.string(), v.description("The item's variant sku."))),
    variant_barcode: v.optional(v.pipe(v.string(), v.description("The item's variant barcode."))),
    variant_title: v.optional(v.pipe(v.string(), v.description("The item's variant title."))),
    variant_option_values: v.optional(
      v.pipe(v.object({}), v.description("The item's variant option values.")),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description("The item's requires shipping.")),
    is_discountable: v.pipe(v.boolean(), v.description("The item's is discountable.")),
    is_tax_inclusive: v.pipe(v.boolean(), v.description("The item's is tax inclusive.")),
    compare_at_unit_price: v.optional(
      v.pipe(v.number(), v.description("The item's compare at unit price.")),
    ),
    unit_price: v.pipe(v.number(), v.description("The item's unit price.")),
    tax_lines: v.optional(v.pipe(v.array(v.object({})), v.description("The item's tax lines."))),
    adjustments: v.optional(
      v.pipe(v.array(BaseLineItemAdjustmentSchema), v.description("The item's adjustments.")),
    ),
    cart: BaseCartSchema,
    cart_id: v.pipe(v.string(), v.description("The item's cart id.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The item's created at."),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The item's updated at."),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The item's deleted at."),
      ),
    ),
    original_total: v.optional(
      v.pipe(
        v.number(),
        v.description("The line item's original total before discounts, including taxes."),
      ),
    ),
    original_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description("The line item's original subtotal before discounts, excluding taxes."),
      ),
    ),
    original_tax_total: v.optional(
      v.pipe(v.number(), v.description("The line item's original tax total before discounts.")),
    ),
    item_total: v.optional(
      v.pipe(v.number(), v.description("The line item's total after discounts, including taxes.")),
    ),
    item_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description("The line item's subtotal before discounts, excluding taxes."),
      ),
    ),
    item_tax_total: v.optional(
      v.pipe(v.number(), v.description("The line item's tax total after discounts.")),
    ),
    total: v.optional(
      v.pipe(v.number(), v.description("The line item's total after discounts, including taxes.")),
    ),
    subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description("The line item's subtotal before discounts, excluding taxes."),
      ),
    ),
    tax_total: v.optional(
      v.pipe(v.number(), v.description("The line item's tax total after discounts.")),
    ),
    discount_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount of discounts applied to the line item, including the tax portion of discounts.',
        ),
      ),
    ),
    discount_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
        ),
      ),
    ),
  }),
  v.description("The tax line's item."),
)

export type BaseCartLineItem = v.InferOutput<typeof BaseCartLineItemSchema>

export const BaseFulfillmentProviderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The provider's ID.")),
    is_enabled: v.pipe(v.boolean(), v.description('Whether the provider is enabled.')),
  }),
  v.description("The fulfillment provider's details."),
)

export type BaseFulfillmentProvider = v.InferOutput<typeof BaseFulfillmentProviderSchema>

export const BaseLineItemTaxLineSchema = v.pipe(
  v.object({
    item: BaseCartLineItemSchema,
    item_id: v.pipe(v.string(), v.description('The ID of the line item this tax line belongs to.')),
    total: v.pipe(v.number(), v.description("The item's total including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    id: v.pipe(v.string(), v.description("The tax line's ID.")),
    description: v.optional(v.pipe(v.string(), v.description("The tax line's description."))),
    tax_rate_id: v.optional(v.pipe(v.string(), v.description('The ID of the applied tax rate.'))),
    code: v.pipe(v.string(), v.description('The code that the tax rate is identified by.')),
    rate: v.pipe(v.number(), v.description('The charged rate.')),
    provider_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the tax provider used to calculate the tax line.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tax line was updated.'),
    ),
  }),
  v.description("The tax line's details."),
)

export type BaseLineItemTaxLine = v.InferOutput<typeof BaseLineItemTaxLineSchema>

export const CampaignResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The campaign's ID.")),
    name: v.pipe(v.string(), v.description("The campaign's name.")),
    description: v.pipe(v.string(), v.description("The campaign's description.")),
    currency: v.pipe(v.string(), v.description("The campaign's currency.")),
    campaign_identifier: v.pipe(v.string(), v.description("The campaign's campaign identifier.")),
    starts_at: v.pipe(v.string(), v.description("The campaign's starts at.")),
    ends_at: v.pipe(v.string(), v.description("The campaign's ends at.")),
    budget: v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description("The budget's ID.")),
        type: v.picklist(['spend', 'usage']),
        currency_code: v.pipe(v.string(), v.description("The budget's currency code.")),
        limit: v.pipe(v.number(), v.description("The budget's limit.")),
        used: v.pipe(v.number(), v.description("The budget's used.")),
      }),
      v.description("The campaign's budget."),
    ),
  }),
  v.description("The campaign's details."),
)

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const CreateAddressSchema = v.pipe(
  v.partial(
    v.object({
      customer_id: v.pipe(
        v.string(),
        v.description('The ID of the customer this address belongs to.'),
      ),
      company: v.pipe(v.string(), v.description("The address's company.")),
      first_name: v.pipe(v.string(), v.description("The address's first name.")),
      last_name: v.pipe(v.string(), v.description("The address's last name.")),
      address_1: v.pipe(v.string(), v.description("The address's first line.")),
      address_2: v.pipe(v.string(), v.description("The address's second line.")),
      city: v.pipe(v.string(), v.description("The address's city.")),
      country_code: v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
      province: v.pipe(
        v.string(),
        v.description("The address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
      postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
      phone: v.pipe(v.string(), v.description("The address's phone.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The address's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The address to create.'),
)

export type CreateAddress = v.InferOutput<typeof CreateAddressSchema>

export const CustomerGroupInCustomerFiltersSchema = v.pipe(
  v.object({
    id: v.union([
      v.pipe(v.string(), v.description("Filter by a group's ID.")),
      v.pipe(
        v.array(v.pipe(v.string(), v.description("A group's ID."))),
        v.description('Filter by group IDs.'),
      ),
    ]),
    name: v.union([
      v.pipe(v.string(), v.description("Filter by a group's name.")),
      v.pipe(
        v.array(v.pipe(v.string(), v.description("A group's name."))),
        v.description('Filter by group names.'),
      ),
    ]),
    created_at: v.pipe(
      v.partial(
        v.object({
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $eq: v.union([
            v.pipe(v.string(), v.description('Filter by an exact match.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
              v.description('Filter by exact matches.'),
            ),
          ]),
          $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
          $in: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
            v.description('Filter by values in this array.'),
          ),
          $nin: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
            v.description('Filter by values not in this array.'),
          ),
          $not: v.union([
            v.pipe(
              v.string(),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.object({}),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
              ),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
          ]),
          $gt: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $gte: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lt: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lte: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $like: v.pipe(
            v.string(),
            v.description('Apply a `like` filter. Useful for strings only.'),
          ),
          $re: v.pipe(v.string(), v.description('Apply a regex filter. Useful for strings only.')),
          $ilike: v.pipe(
            v.string(),
            v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
          ),
          $fulltext: v.pipe(v.string(), v.description('Filter to apply on full-text properties.')),
          $overlap: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
            ),
            v.description('Filter arrays that have overlapping values with this parameter.'),
          ),
          $contains: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain some of the values of this parameter.'),
          ),
          $contained: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain all values of this parameter.'),
          ),
          $exists: v.pipe(
            v.boolean(),
            v.description('Filter by whether a value for this parameter exists (not `null`).'),
          ),
        }),
      ),
      v.description("Filter by the group's creation date."),
    ),
    updated_at: v.pipe(
      v.partial(
        v.object({
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $eq: v.union([
            v.pipe(v.string(), v.description('Filter by an exact match.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
              v.description('Filter by exact matches.'),
            ),
          ]),
          $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
          $in: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
            v.description('Filter by values in this array.'),
          ),
          $nin: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
            v.description('Filter by values not in this array.'),
          ),
          $not: v.union([
            v.pipe(
              v.string(),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.object({}),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
              ),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
          ]),
          $gt: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $gte: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lt: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lte: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $like: v.pipe(
            v.string(),
            v.description('Apply a `like` filter. Useful for strings only.'),
          ),
          $re: v.pipe(v.string(), v.description('Apply a regex filter. Useful for strings only.')),
          $ilike: v.pipe(
            v.string(),
            v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
          ),
          $fulltext: v.pipe(v.string(), v.description('Filter to apply on full-text properties.')),
          $overlap: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
            ),
            v.description('Filter arrays that have overlapping values with this parameter.'),
          ),
          $contains: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain some of the values of this parameter.'),
          ),
          $contained: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain all values of this parameter.'),
          ),
          $exists: v.pipe(
            v.boolean(),
            v.description('Filter by whether a value for this parameter exists (not `null`).'),
          ),
        }),
      ),
      v.description("Filter by the group's update date."),
    ),
    deleted_at: v.pipe(
      v.partial(
        v.object({
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $eq: v.union([
            v.pipe(v.string(), v.description('Filter by an exact match.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
              v.description('Filter by exact matches.'),
            ),
          ]),
          $ne: v.pipe(v.string(), v.description('Filter by values not equal to this parameter.')),
          $in: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
            v.description('Filter by values in this array.'),
          ),
          $nin: v.pipe(
            v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
            v.description('Filter by values not in this array.'),
          ),
          $not: v.union([
            v.pipe(
              v.string(),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.object({}),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
              ),
              v.description('Filter by values not matching the conditions in this parameter.'),
            ),
          ]),
          $gt: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $gte: v.pipe(
            v.string(),
            v.description(
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lt: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than this parameter. Useful for numbers and dates only.',
            ),
          ),
          $lte: v.pipe(
            v.string(),
            v.description(
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            ),
          ),
          $like: v.pipe(
            v.string(),
            v.description('Apply a `like` filter. Useful for strings only.'),
          ),
          $re: v.pipe(v.string(), v.description('Apply a regex filter. Useful for strings only.')),
          $ilike: v.pipe(
            v.string(),
            v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
          ),
          $fulltext: v.pipe(v.string(), v.description('Filter to apply on full-text properties.')),
          $overlap: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
            ),
            v.description('Filter arrays that have overlapping values with this parameter.'),
          ),
          $contains: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain some of the values of this parameter.'),
          ),
          $contained: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
            ),
            v.description('Filter arrays that contain all values of this parameter.'),
          ),
          $exists: v.pipe(
            v.boolean(),
            v.description('Filter by whether a value for this parameter exists (not `null`).'),
          ),
        }),
      ),
      v.description("Filter by the group's deletion date."),
    ),
  }),
  v.description('Filter by customer groups to get their associated customers.'),
)

export type CustomerGroupInCustomerFilters = v.InferOutput<
  typeof CustomerGroupInCustomerFiltersSchema
>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(
      v.picklist(['invalid_state_error', 'invalid_request_error', 'api_error', 'unknown_error']),
      v.description('A slug code to indicate the type of the error.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Description of the error that occurred.'),
      v.metadata({ examples: ['first_name must be a string'] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('A slug indicating the type of the error.'),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const InventoryLevelSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The inventory level's ID.")),
    inventory_item_id: v.pipe(
      v.string(),
      v.description('The ID of the associated inventory item.'),
    ),
    location_id: v.pipe(v.string(), v.description('The ID of the associated location.')),
    stocked_quantity: v.pipe(v.number(), v.description("The inventory level's stocked quantity.")),
    reserved_quantity: v.pipe(
      v.number(),
      v.description("The inventory level's reserved quantity."),
    ),
    available_quantity: v.pipe(
      v.number(),
      v.description("The inventory level's available quantity."),
    ),
    incoming_quantity: v.pipe(
      v.number(),
      v.description("The inventory level's incoming quantity."),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The inventory level's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The inventory level's details"),
)

export type InventoryLevel = v.InferOutput<typeof InventoryLevelSchema>

export const OrderReturnItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return item's ID.")),
    quantity: v.pipe(v.number(), v.description("The return item's quantity.")),
    received_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
        ),
      ),
    ),
    reason_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the return reason associated with the item.')),
    ),
    item_id: v.pipe(v.string(), v.description('The ID of the associated order item.')),
    return_id: v.pipe(
      v.string(),
      v.description('The ID of the return this return item belongs to.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the order the return belongs to.')),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was updated.'),
      ),
    ),
    damaged_quantity: v.optional(v.pipe(v.number(), v.description("The item's damaged quantity."))),
  }),
  v.description("The item's items."),
)

export type OrderReturnItem = v.InferOutput<typeof OrderReturnItemSchema>

export const OrderClaimSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The claim's ID.")),
    order_id: v.pipe(v.string(), v.description('The ID of the order associated with the claim.')),
    claim_items: v.pipe(
      v.array(BaseClaimItemSchema),
      v.description('The order items targetted by the claim.'),
    ),
    additional_items: v.pipe(
      v.array(BaseClaimItemSchema),
      v.description('The outbound or new items of the claim.'),
    ),
    return: v.optional(v.object({})),
    return_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated return.'))),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the customer should be notified about changes in the claim.'),
      ),
    ),
    refund_amount: v.optional(v.pipe(v.number(), v.description('The amount to be refunded.'))),
    display_id: v.pipe(v.number(), v.description("The claim's display ID.")),
    shipping_methods: v.optional(
      v.pipe(v.array(OrderShippingMethodSchema), v.description("The claim's shipping methods.")),
    ),
    transactions: v.optional(
      v.pipe(
        v.array(OrderTransactionSchema),
        v.description("The claim's transactions."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
            description: 'Learn more about transactions of orders and associated models.',
          },
        }),
      ),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The claim's metadata, used to store custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The claim's creation date."),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The claim's update date."),
      ),
    ),
    type: v.pipe(v.picklist(['replace', 'refund']), v.description("The claim's type.")),
    order: v.optional(OrderSchema),
    order_version: v.pipe(v.number(), v.description("The claim's order version.")),
    raw_refund_amount: v.optional(
      v.union([
        v.pipe(v.string(), v.description("The claim's raw refund amount.")),
        v.pipe(v.number(), v.description("The claim's raw refund amount.")),
        v.pipe(v.string(), v.description("The claim's raw refund amount.")),
        v.pipe(v.number(), v.description("The claim's raw refund amount.")),
      ]),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the claim.')),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the claim was deleted.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the claim was canceled.'),
      ),
    ),
  }),
  v.description("The order change's claim."),
)

export type OrderClaim = v.InferOutput<typeof OrderClaimSchema>

export const ReturnSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return's ID.")),
    status: v.pipe(
      v.picklist(['canceled', 'requested', 'received', 'partially_received']),
      v.description("The return's status."),
    ),
    refund_amount: v.optional(
      v.pipe(v.number(), v.description('The amount refunded by this return.')),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the associated order.')),
    items: v.pipe(v.array(OrderReturnItemSchema), v.description("The return's items.")),
    shipping_methods: v.optional(
      v.pipe(v.array(OrderShippingMethodSchema), v.description("The return's shipping methods.")),
    ),
    transactions: v.optional(
      v.pipe(v.array(OrderTransactionSchema), v.description("The return's transactions.")),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The return's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was updated.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was canceled.'),
      ),
    ),
    raw_refund_amount: v.optional(
      v.union([
        v.pipe(v.string(), v.description("The return order's raw refund amount.")),
        v.pipe(v.number(), v.description("The return order's raw refund amount.")),
        v.pipe(v.string(), v.description("The return order's raw refund amount.")),
        v.pipe(v.number(), v.description("The return order's raw refund amount.")),
      ]),
    ),
    order: v.optional(OrderSchema),
    exchange_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the exchange this return belongs to, if any.')),
    ),
    exchange: v.optional(v.object({})),
    claim_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the claim this return belongs to, if any.')),
    ),
    claim: v.optional(OrderClaimSchema),
    display_id: v.pipe(v.number(), v.description("The return order's display ID.")),
    location_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the stock location the items are returned to.')),
    ),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to notify the customer about changes in the return.'),
      ),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the return.')),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was deleted.'),
      ),
    ),
    requested_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was requested.'),
      ),
    ),
    received_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the return was received.'),
      ),
    ),
  }),
  v.description("The return's details."),
)

export type Return = v.InferOutput<typeof ReturnSchema>

export const OrderExchangeSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order the exchange is created for.')),
    additional_items: v.pipe(
      v.array(BaseExchangeItemSchema),
      v.description('The new items (outbound) sent by the exchange.'),
    ),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to send the customer notifications when the exchange is updated.'),
      ),
    ),
    difference_due: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
        ),
      ),
    ),
    return: v.optional(ReturnSchema),
    return_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated exchange.'))),
    id: v.pipe(v.string(), v.description("The exchange's ID.")),
    display_id: v.pipe(v.number(), v.description("The exchange's display ID.")),
    shipping_methods: v.optional(
      v.pipe(
        v.array(OrderShippingMethodSchema),
        v.description('The shipping methods used to send the new (outbound) items.'),
      ),
    ),
    transactions: v.optional(
      v.pipe(
        v.array(OrderTransactionSchema),
        v.description("The exchange's transactions."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          },
        }),
      ),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The exchange's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date that the exchange was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date that the exchange was updated.'),
      ),
    ),
    order: v.optional(OrderSchema),
    order_version: v.pipe(
      v.number(),
      v.description('The version of the order when the exchange is applied.'),
    ),
    raw_difference_due: v.optional(
      v.union([
        v.pipe(v.string(), v.description("The exchange's raw difference due.")),
        v.pipe(v.number(), v.description("The exchange's raw difference due.")),
        v.pipe(v.string(), v.description("The exchange's raw difference due.")),
        v.pipe(v.number(), v.description("The exchange's raw difference due.")),
      ]),
    ),
    allow_backorder: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether variants that are out of stock can be added to the exchange as outbound items.',
        ),
      ),
    ),
    created_by: v.optional(
      v.pipe(v.string(), v.description('The ID of the user that created the exchange.')),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the exchange was deleted.'),
      ),
    ),
    canceled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the exchange was canceled.'),
      ),
    ),
  }),
  v.description("The order change's exchange."),
)

export type OrderExchange = v.InferOutput<typeof OrderExchangeSchema>

export const OrderChangeActionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The action's ID.")),
    order_change_id: v.pipe(
      v.string(),
      v.description('The ID of the order change that the action belongs to.'),
    ),
    order_change: v.object({}),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order the associated change is for.'),
    ),
    return_id: v.pipe(v.string(), v.description('The ID of the associated return.')),
    claim_id: v.pipe(v.string(), v.description('The ID of the associated claim.')),
    exchange_id: v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    order: OrderSchema,
    reference: v.pipe(
      v.picklist(['claim', 'exchange', 'return', 'order_shipping_method']),
      v.description('The name of the table this action applies on.'),
    ),
    reference_id: v.pipe(
      v.string(),
      v.description('The ID of the record in the referenced table.'),
    ),
    action: v.pipe(
      v.picklist([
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
      ]),
      v.description('The applied action.'),
    ),
    details: v.pipe(
      v.object({}),
      v.description("The action's details."),
      v.metadata({ examples: [{ reference_id: 123, quantity: 1 }] }),
    ),
    internal_note: v.pipe(v.string(), v.description("A note that's viewed only by admin users.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the action was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the action was updated.'),
    ),
    ordering: v.pipe(
      v.number(),
      v.description("The action's ordering among other actions in the same order change."),
    ),
  }),
  v.description("The order change action's details."),
)

export type OrderChangeAction = v.InferOutput<typeof OrderChangeActionSchema>

export const OrderChangeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The order change's ID.")),
    version: v.pipe(
      v.number(),
      v.description(
        "The order change's version. This will be the order's version when the change is applied.",
      ),
    ),
    change_type: v.optional(
      v.pipe(
        v.picklist(['return', 'exchange', 'claim', 'edit']),
        v.description("The order change's type."),
      ),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the order this change applies on.')),
    return_id: v.pipe(v.string(), v.description('The ID of the associated return.')),
    exchange_id: v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    claim_id: v.pipe(v.string(), v.description('The ID of the associated claim.')),
    order: v.object({}),
    return_order: v.object({}),
    exchange: OrderExchangeSchema,
    claim: OrderClaimSchema,
    actions: v.pipe(v.array(OrderChangeActionSchema), v.description("The order change's actions.")),
    status: v.pipe(
      v.picklist(['canceled', 'requested', 'pending', 'confirmed', 'declined']),
      v.description("The order change's status."),
    ),
    requested_by: v.pipe(
      v.string(),
      v.description('The ID of the user that requested the change.'),
    ),
    requested_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was requested.'),
    ),
    confirmed_by: v.pipe(
      v.string(),
      v.description('The ID of the user that confirmed the order change.'),
    ),
    confirmed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was confirmed.'),
    ),
    declined_by: v.pipe(
      v.string(),
      v.description('The ID of the user that declined the order change.'),
    ),
    declined_reason: v.pipe(v.string(), v.description('The reason the order change was declined.')),
    metadata: v.pipe(
      v.object({}),
      v.description("The order change's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    declined_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was declined.'),
    ),
    canceled_by: v.pipe(
      v.string(),
      v.description('The ID of the user that canceled the order change.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was canceled.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order change was updated.'),
    ),
    carry_over_promotions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
        ),
      ),
    ),
    no_notification: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether to send notifications to the customer regarding the order change's updates.",
        ),
      ),
    ),
  }),
  v.description("The order change's details."),
)

export type OrderChange = v.InferOutput<typeof OrderChangeSchema>

export const RefundReasonResponseSchema = v.pipe(
  v.object({ refund_reason: AdminRefundReasonSchema }),
  v.description("The refund reason's details."),
)

export type RefundReasonResponse = v.InferOutput<typeof RefundReasonResponseSchema>

export const SearchHighlightOptionsSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
      v.description('The dotted paths of the fields to highlight.'),
    ),
    pre_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('The tag inserted before a matched term. Defaults to `<mark>`.'),
      ),
    ),
    post_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('The tag inserted after a matched term. Defaults to `</mark>`.'),
      ),
    ),
    snippet: v.optional(
      v.union([
        v.pipe(
          v.boolean(),
          v.description(
            "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          ),
        ),
        v.pipe(
          v.object({
            length: v.pipe(v.number(), v.description('The length of the cropped fragment.')),
          }),
          v.description(
            "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          ),
        ),
      ]),
    ),
  }),
  v.description("How the matched terms are highlighted in a search result's hits."),
)

export type SearchHighlightOptions = v.InferOutput<typeof SearchHighlightOptionsSchema>

export const SearchVectorOptionsSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.string(),
        v.description(
          "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
        ),
      ),
      value: v.pipe(
        v.array(v.pipe(v.number(), v.description('A component of the embedding.'))),
        v.description(
          "A pre-computed embedding to search with. It's mutually exclusive with `query`.",
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
        ),
      ),
      semantic_ratio: v.pipe(
        v.number(),
        v.description(
          "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
        ),
      ),
    }),
  ),
  v.description('The options of a vector, or semantic, search.'),
)

export type SearchVectorOptions = v.InferOutput<typeof SearchVectorOptionsSchema>

export const SearchOptionsSchema = v.pipe(
  v.partial(
    v.object({
      attributes_to_search_on: v.pipe(
        v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
        v.description(
          'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
        ),
      ),
      match_strategy: v.pipe(
        v.picklist(['any', 'all', 'last']),
        v.description(
          'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
        ),
      ),
      typo_tolerance: v.pipe(
        v.boolean(),
        v.description(
          "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
        ),
      ),
      facets: v.pipe(
        v.array(
          v.union([
            v.pipe(v.string(), v.description('A facet to compute alongside the hits.')),
            v.pipe(
              v.object({
                field: v.pipe(
                  v.string(),
                  v.description('The dotted path of the field to facet on.'),
                ),
                type: v.optional(
                  v.pipe(
                    v.literal('value'),
                    v.description(
                      'Count the documents per distinct value of the field. This is the default\nfacet type.',
                    ),
                  ),
                ),
                limit: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('The maximum number of facet values to return.'),
                  ),
                ),
                sort: v.optional(
                  v.pipe(
                    v.picklist(['count', 'alpha']),
                    v.description(
                      'Whether to order the returned values by their count or alphabetically.',
                    ),
                  ),
                ),
                query: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Restrict the returned facet values to those matching this string.',
                    ),
                  ),
                ),
              }),
              v.description('A facet to compute alongside the hits.'),
            ),
            v.pipe(
              v.object({
                field: v.pipe(
                  v.string(),
                  v.description('The dotted path of the field to facet on.'),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Count the documents falling in each of the requested `ranges`.'),
                ),
                ranges: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description('A key identifying the range in the result.'),
                            ),
                            from: v.union([
                              v.pipe(
                                v.string(),
                                v.description("The range's inclusive lower bound."),
                              ),
                              v.pipe(
                                v.number(),
                                v.description("The range's inclusive lower bound."),
                              ),
                            ]),
                            to: v.union([
                              v.pipe(
                                v.string(),
                                v.description("The range's exclusive upper bound."),
                              ),
                              v.pipe(
                                v.number(),
                                v.description("The range's exclusive upper bound."),
                              ),
                            ]),
                          }),
                        ),
                        v.description('A range to count the documents of.'),
                      ),
                    ),
                    v.description('The ranges to count the documents of.'),
                  ),
                ),
              }),
              v.description('A facet to compute alongside the hits.'),
            ),
            v.pipe(
              v.object({
                field: v.pipe(
                  v.string(),
                  v.description('The dotted path of the field to facet on.'),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    "Aggregate the field's values, such as its minimum and maximum, over the\nmatching documents.",
                  ),
                ),
              }),
              v.description('A facet to compute alongside the hits.'),
            ),
          ]),
        ),
        v.description(
          'The facets to compute alongside the hits. A string is shorthand for a `value` facet on that field.',
        ),
      ),
      disjunctive_facets: v.pipe(
        v.boolean(),
        v.description(
          'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
        ),
      ),
      highlight: v.union([
        v.pipe(
          v.boolean(),
          v.description(
            "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
          ),
        ),
        SearchHighlightOptionsSchema,
      ]),
      distinct: v.pipe(
        v.string(),
        v.description('Return at most one hit per distinct value of this field.'),
      ),
      min_score: v.pipe(
        v.number(),
        v.description('Discard the hits scoring below this threshold.'),
      ),
      include_score: v.pipe(
        v.boolean(),
        v.description("Whether to return each hit's relevance score."),
      ),
      locales: v.pipe(
        v.array(v.pipe(v.string(), v.description('A locale in BCP 47 format.'))),
        v.description(
          'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
        ),
      ),
      vector: SearchVectorOptionsSchema,
      count: v.pipe(
        v.picklist(['estimated', 'exact', 'none']),
        v.description(
          'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
        ),
      ),
    }),
  ),
  v.description('The options changing how a search query is matched, scored, and aggregated.'),
)

export type SearchOptions = v.InferOutput<typeof SearchOptionsSchema>

export const SearchPaginationSchema = v.pipe(
  v.partial(
    v.object({
      skip: v.pipe(
        v.number(),
        v.description(
          "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
        ),
      ),
      take: v.pipe(v.number(), v.description('The maximum number of hits to return.')),
      order: v.pipe(
        v.object({}),
        v.description(
          "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
        ),
      ),
      cursor: v.pipe(
        v.string(),
        v.description(
          "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
        ),
      ),
    }),
  ),
  v.description("How a search query's results are paginated and sorted."),
)

export type SearchPagination = v.InferOutput<typeof SearchPaginationSchema>

export const SearchResultMetadataSchema = v.pipe(
  v.object({
    skip: v.pipe(
      v.number(),
      v.description('The number of documents skipped before the returned hits.'),
    ),
    take: v.pipe(v.number(), v.description('The maximum number of hits returned.')),
    count: v.pipe(
      v.number(),
      v.description(
        "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
      ),
    ),
    next_cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
        ),
      ),
    ),
    query: v.optional(
      v.pipe(v.string(), v.description('The free-text query that the result was computed for.')),
    ),
    processing_time_ms: v.optional(
      v.pipe(
        v.number(),
        v.description('How long the search engine took to run the query, in milliseconds.'),
      ),
    ),
  }),
  v.description('The pagination and timing details of a search result.'),
)

export type SearchResultMetadata = v.InferOutput<typeof SearchResultMetadataSchema>

export const StoreAcceptOrderTransferSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description("The order transfer's token issued when the transfer was requested."),
    ),
  }),
  v.description('The details of accepting the order transfer.'),
)

export type StoreAcceptOrderTransfer = v.InferOutput<typeof StoreAcceptOrderTransferSchema>

export const StoreAddCartShippingMethodsBaseSchema = v.pipe(
  v.object({
    option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option to add to the cart.'),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping#data-request-body-parameter',
            description: 'Learn more about the data parameter.',
          },
        }),
      ),
    ),
  }),
  v.description("The shipping method's details."),
)

export type StoreAddCartShippingMethodsBase = v.InferOutput<
  typeof StoreAddCartShippingMethodsBaseSchema
>

export const StoreAddGiftCardToCartSchema = v.pipe(
  v.object({ code: v.pipe(v.string(), v.description("The gift card's code.")) }),
  v.description('The details to add a gift card to the cart.'),
)

export type StoreAddGiftCardToCart = v.InferOutput<typeof StoreAddGiftCardToCartSchema>

export const StoreAddStoreCreditsToCartSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('The amount of store credits to add to the cart.')),
  }),
  v.description('The details to add store credits to the cart.'),
)

export type StoreAddStoreCreditsToCart = v.InferOutput<typeof StoreAddStoreCreditsToCartSchema>

export const StoreCalculatedPriceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the price set from which the price was selected.'),
    ),
    is_calculated_price_price_list: v.optional(
      v.pipe(v.boolean(), v.description('Whether the calculated price belongs to a price list.')),
    ),
    is_calculated_price_tax_inclusive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the calculated price is tax inclusive.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
          },
        }),
      ),
    ),
    calculated_amount: v.pipe(
      v.number(),
      v.description(
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
      ),
    ),
    calculated_amount_with_tax: v.optional(
      v.pipe(v.number(), v.description('The `calculated_amount` with taxes applied.')),
    ),
    calculated_amount_without_tax: v.optional(
      v.pipe(v.number(), v.description('The `calculated_amount` without taxes applied.')),
    ),
    is_original_price_price_list: v.optional(
      v.pipe(v.boolean(), v.description('Whether the original price belongs to a price list.')),
    ),
    is_original_price_tax_inclusive: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the original price is tax inclusive.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
          },
        }),
      ),
    ),
    original_amount: v.pipe(
      v.number(),
      v.description(
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description(
        "The currency code of the calculated price, or `null` if there isn't a calculated price.",
      ),
    ),
    calculated_price: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('The ID of the price.')),
          price_list_id: v.pipe(v.string(), v.description('The ID of the associated price list.')),
          price_list_type: v.pipe(
            v.string(),
            v.description("The price list's type. For example, `sale` or `override`."),
          ),
          min_quantity: v.pipe(
            v.number(),
            v.description('The minimum quantity required in the cart for the price to apply.'),
          ),
          max_quantity: v.pipe(
            v.number(),
            v.description('The maximum quantity required in the cart for the price to apply.'),
          ),
        }),
        v.description("The calculated price's details."),
      ),
    ),
    original_price: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('The ID of the price.')),
          price_list_id: v.pipe(v.string(), v.description('The ID of the associated price list.')),
          price_list_type: v.pipe(
            v.string(),
            v.description("The price list's type. For example, `sale` or `override`."),
          ),
          min_quantity: v.pipe(
            v.number(),
            v.description('The minimum quantity required in the cart for the price to apply.'),
          ),
          max_quantity: v.pipe(
            v.number(),
            v.description('The maximum quantity required in the cart for the price to apply.'),
          ),
        }),
        v.description("The origin price's details."),
      ),
    ),
    original_amount_with_tax: v.pipe(
      v.number(),
      v.description('The original amount with taxes applied.'),
    ),
    original_amount_without_tax: v.pipe(
      v.number(),
      v.description('The original amount without taxes.'),
    ),
  }),
  v.description("The shipping option's calculated price."),
)

export type StoreCalculatedPrice = v.InferOutput<typeof StoreCalculatedPriceSchema>

export const StoreRegionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The region's ID.")),
    name: v.pipe(v.string(), v.description("The region's name.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The region's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    automatic_taxes: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
        ),
      ),
    ),
    countries: v.optional(
      v.pipe(v.array(BaseRegionCountrySchema), v.description("The region's countries.")),
    ),
    payment_providers: v.optional(
      v.pipe(v.array(AdminPaymentProviderSchema), v.description("The region's payment providers.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The region's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the region was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the region was updated.'),
      ),
    ),
  }),
  v.description("The region's details."),
)

export type StoreRegion = v.InferOutput<typeof StoreRegionSchema>

export const StoreCartAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer the address belongs to.')),
    ),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
    ),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's lower-case ISO 3166-2 province code."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The address's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description("The address's details."),
)

export type StoreCartAddress = v.InferOutput<typeof StoreCartAddressSchema>

export const StoreProductTypeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The product type's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product type's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product type was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product type was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product type was deleted.'),
      ),
    ),
    value: v.pipe(v.string(), v.description("The type's value.")),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The type's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The product type's details."),
)

export type StoreProductType = v.InferOutput<typeof StoreProductTypeSchema>

export const StoreProductOptionValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The value's ID.")),
    value: v.pipe(v.string(), v.description('The value.')),
    option: v.optional(v.object({})),
    option_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the option this value belongs to.')),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The value's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the value was deleted.'),
      ),
    ),
    rank: v.optional(
      v.pipe(v.number(), v.description('The rank of the value among other option values.')),
    ),
  }),
  v.description("The product option value's details."),
)

export type StoreProductOptionValue = v.InferOutput<typeof StoreProductOptionValueSchema>

export const StoreProductOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The option's ID.")),
    title: v.pipe(v.string(), v.description("The option's title.")),
    product: v.optional(v.object({})),
    values: v.optional(
      v.pipe(v.array(StoreProductOptionValueSchema), v.description("The option's values.")),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The option's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the product option was deleted.'),
      ),
    ),
    products: v.optional(
      v.pipe(v.array(BaseProductSchema), v.description('The products that use the option.')),
    ),
    is_exclusive: v.pipe(
      v.boolean(),
      v.description('Whether the option is exclusive to a product.'),
    ),
  }),
  v.description("The product option's details."),
)

export type StoreProductOption = v.InferOutput<typeof StoreProductOptionSchema>

export const StoreProductVariantSchema = v.pipe(
  v.object({
    options: v.pipe(
      v.array(StoreProductOptionValueSchema),
      v.description("The variant's options."),
    ),
    product: v.optional(v.object({})),
    length: v.pipe(v.number(), v.description("The variant's length.")),
    title: v.pipe(v.string(), v.description("The variant's title.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The variant's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    id: v.pipe(v.string(), v.description("The variant's ID.")),
    width: v.pipe(v.number(), v.description("The variant's width.")),
    weight: v.pipe(v.number(), v.description("The variant's weight.")),
    height: v.pipe(v.number(), v.description("The variant's height.")),
    origin_country: v.pipe(v.string(), v.description("The variant's origin country.")),
    hs_code: v.pipe(v.string(), v.description("The variant's HS code.")),
    mid_code: v.pipe(v.string(), v.description("The variant's MID code.")),
    material: v.pipe(v.string(), v.description("The variant's material.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the variant was deleted.'),
    ),
    product_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the product this variant belongs to.')),
    ),
    sku: v.pipe(v.string(), v.description("The variant's SKU.")),
    barcode: v.pipe(v.string(), v.description("The variant's barcode.")),
    ean: v.pipe(v.string(), v.description("The variant's EAN.")),
    upc: v.pipe(v.string(), v.description("The variant's UPC.")),
    allow_backorder: v.pipe(
      v.boolean(),
      v.description("Whether the variant can be ordered even if it's not in stock."),
    ),
    manage_inventory: v.pipe(
      v.boolean(),
      v.description(
        "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
          description: "Storefront guide: How to retrieve a product variant's inventory details.",
        },
      }),
    ),
    inventory_quantity: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
            description: "Storefront guide: How to retrieve a product variant's inventory details.",
          },
        }),
      ),
    ),
    variant_rank: v.optional(
      v.pipe(v.number(), v.description("The variant's rank among its siblings.")),
    ),
    calculated_price: v.optional(BaseCalculatedPriceSetSchema),
    thumbnail: v.pipe(v.string(), v.description("The variant's thumbnail.")),
    images: v.optional(
      v.pipe(v.array(BaseProductImageSchema), v.description("The variant's images.")),
    ),
  }),
  v.description("The variant's details."),
)

export type StoreProductVariant = v.InferOutput<typeof StoreProductVariantSchema>

export const StoreCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The collection's ID.")),
    title: v.pipe(v.string(), v.description("The collection's title.")),
    handle: v.pipe(v.string(), v.description("The collection's handle.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the collection was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the collection was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the collection was deleted.'),
    ),
    products: v.optional(
      v.pipe(v.array(v.object({})), v.description("The collection's products.")),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The collection's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The collection's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The collection's details."),
)

export type StoreCollection = v.InferOutput<typeof StoreCollectionSchema>

export const StoreProductTagSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The tag's ID.")),
    value: v.pipe(v.string(), v.description("The tag's value.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the tag was updated.'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the tag was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The tag's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description("The tag's external ID used to link it with external systems."),
      ),
    ),
  }),
  v.description("The tag's details."),
)

export type StoreProductTag = v.InferOutput<typeof StoreProductTagSchema>

export const StoreProductImageSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The image's ID.")),
    url: v.pipe(v.string(), v.description("The image's URL.")),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the image was deleted.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The image's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    rank: v.pipe(v.number(), v.description("The image's rank among its sibling images")),
  }),
  v.description("The image's details."),
)

export type StoreProductImage = v.InferOutput<typeof StoreProductImageSchema>

export const StoreProductSchema = v.pipe(
  v.object({
    categories: v.optional(
      v.pipe(v.array(v.object({})), v.description("The product's categories.")),
    ),
    type: v.optional(StoreProductTypeSchema),
    length: v.pipe(v.number(), v.description("The product's length.")),
    title: v.pipe(v.string(), v.description("The product's title.")),
    status: v.pipe(
      v.picklist(['draft', 'proposed', 'published', 'rejected']),
      v.description("The product's status."),
    ),
    options: v.pipe(v.array(StoreProductOptionSchema), v.description("The product's options.")),
    description: v.pipe(v.string(), v.description("The product's description.")),
    id: v.pipe(v.string(), v.description("The product's ID.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The product's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was updated.'),
    ),
    variants: v.pipe(v.array(StoreProductVariantSchema), v.description("The product's variants.")),
    handle: v.pipe(v.string(), v.description("The product's handle.")),
    subtitle: v.pipe(v.string(), v.description("The product's subtitle.")),
    is_giftcard: v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
    thumbnail: v.pipe(v.string(), v.description("The product's thumbnail URL.")),
    width: v.pipe(v.number(), v.description("The product's width.")),
    weight: v.pipe(v.number(), v.description("The product's weight.")),
    height: v.pipe(v.number(), v.description("The product's height.")),
    origin_country: v.pipe(v.string(), v.description("The product's origin country.")),
    hs_code: v.pipe(v.string(), v.description("The product's HS code.")),
    mid_code: v.pipe(v.string(), v.description("The product's MID code.")),
    material: v.pipe(v.string(), v.description("The product's material.")),
    collection: v.optional(StoreCollectionSchema),
    collection_id: v.pipe(
      v.string(),
      v.description('The ID of the collection that the product belongs to.'),
    ),
    type_id: v.pipe(v.string(), v.description("The ID of the product's type.")),
    tags: v.optional(v.pipe(v.array(StoreProductTagSchema), v.description("The product's tags."))),
    images: v.pipe(v.array(StoreProductImageSchema), v.description("The product's images.")),
    discountable: v.pipe(v.boolean(), v.description('Whether the product can be discounted.')),
    external_id: v.pipe(
      v.string(),
      v.description('The ID of the product in an external service or system.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the product was deleted.'),
    ),
  }),
  v.description("The product's details."),
)

export type StoreProduct = v.InferOutput<typeof StoreProductSchema>

export const StoreCartLineItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    title: v.pipe(v.string(), v.description("The item's title.")),
    subtitle: v.optional(v.pipe(v.string(), v.description("The item's subtitle."))),
    thumbnail: v.optional(v.pipe(v.string(), v.description("The item's thumbnail URL."))),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    product: v.optional(StoreProductSchema),
    product_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated product.'))),
    product_title: v.optional(v.pipe(v.string(), v.description("The item's product title."))),
    product_description: v.optional(
      v.pipe(v.string(), v.description("The item's product description.")),
    ),
    product_subtitle: v.optional(v.pipe(v.string(), v.description("The item's product subtitle."))),
    product_type: v.optional(
      v.pipe(v.string(), v.description("The ID of the associated product's type.")),
    ),
    product_collection: v.optional(
      v.pipe(v.string(), v.description("The ID of the associated product's collection.")),
    ),
    product_handle: v.optional(v.pipe(v.string(), v.description("The item's product handle."))),
    variant: v.optional(StoreProductVariantSchema),
    variant_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated product variant.')),
    ),
    variant_sku: v.optional(v.pipe(v.string(), v.description("The item's variant SKU."))),
    variant_barcode: v.optional(v.pipe(v.string(), v.description("The item's variant barcode."))),
    variant_title: v.optional(v.pipe(v.string(), v.description("The item's variant title."))),
    variant_option_values: v.optional(
      v.pipe(
        v.object({}),
        v.description("The associated variant's value for the product's options."),
        v.metadata({ examples: [{ Color: 'Red' }] }),
      ),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description('Whether the item requires shipping.')),
    is_discountable: v.pipe(v.boolean(), v.description('Whether the item is discountable.')),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the item's price includes taxes."),
    ),
    compare_at_unit_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The original price of the item before a promotion or sale.'),
      ),
    ),
    unit_price: v.pipe(v.number(), v.description('The price of a single quantity of the item.')),
    tax_lines: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.intersect([
              BaseLineItemTaxLineSchema,
              v.pipe(
                v.object({
                  item: v.pipe(
                    v.object({}),
                    v.description('The details of the item that the tax line belongs to.'),
                  ),
                }),
                v.description("The tax line's details."),
              ),
            ]),
            v.description("The tax line's details"),
          ),
        ),
        v.description("The item's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.intersect([
              BaseLineItemAdjustmentSchema,
              v.pipe(
                v.object({
                  item: v.pipe(
                    v.object({}),
                    v.description('The details of the item that the adjustment belongs to.'),
                  ),
                }),
                v.description("The adjustment's details."),
              ),
            ]),
            v.description("The adjustment's details."),
          ),
        ),
        v.description("The item's adjustments."),
      ),
    ),
    cart: v.object({}),
    cart_id: v.pipe(v.string(), v.description('The ID of the cart that the line item belongs to.')),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was updated.'),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was deleted.'),
      ),
    ),
    original_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    original_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    original_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    item_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    item_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    item_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
    discount_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
        ),
      ),
    ),
    discount_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
        ),
      ),
    ),
  }),
  v.description("The item's details."),
)

export type StoreCartLineItem = v.InferOutput<typeof StoreCartLineItemSchema>

export const StoreCartShippingMethodSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    cart_id: v.pipe(
      v.string(),
      v.description('The ID of the cart this shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount is tax inclusive."),
    ),
    shipping_option_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the shipping option this method was created from.'),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "The shipping method's data, useful for fulfillment handling by third-party services.",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
        }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The shipping method's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    tax_lines: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.intersect([
              BaseShippingMethodTaxLineSchema,
              v.pipe(
                v.object({
                  shipping_method: v.pipe(
                    v.object({}),
                    v.description('The details of the method that the tax line belongs to.'),
                  ),
                }),
                v.description("The tax line's details."),
              ),
            ]),
            v.description("The tax line's details."),
          ),
        ),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.intersect([
              BaseShippingMethodAdjustmentSchema,
              v.pipe(
                v.object({
                  shipping_method: v.pipe(
                    v.object({}),
                    v.description('The details of the method that the adjustment belongs to.'),
                  ),
                }),
                v.description("The adjustment's details."),
              ),
            ]),
            v.description("The adjustment's details."),
          ),
        ),
        v.description("The shipping method's adjustments, such as applied promotions."),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
    original_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    original_subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    original_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    subtotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
    discount_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
        ),
      ),
    ),
    discount_tax_total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
        ),
      ),
    ),
  }),
  v.description("A cart's shipping method."),
)

export type StoreCartShippingMethod = v.InferOutput<typeof StoreCartShippingMethodSchema>

export const StorePaymentProviderSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description("The payment provider's ID.")) }),
  v.description("The payment provider's details"),
)

export type StorePaymentProvider = v.InferOutput<typeof StorePaymentProviderSchema>

export const StorePaymentSessionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment session's ID.")),
    amount: v.pipe(v.number(), v.description("The payment session's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The payment session's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider processing this session.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The payment session's data, useful for the payment provider processing the payment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    ),
    context: v.optional(
      v.pipe(
        v.object({}),
        v.description("The context around the payment, such as the customer's details."),
        v.metadata({ examples: [{ customer: { id: 'cus_123' } }] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error']),
      v.description("The payment session's status."),
    ),
    authorized_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment session was authorized.'),
      ),
    ),
    payment_collection: v.optional(v.object({})),
    payment: v.optional(BasePaymentSchema),
  }),
  v.description("The payment session's details."),
)

export type StorePaymentSession = v.InferOutput<typeof StorePaymentSessionSchema>

export const StorePaymentCollectionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The payment collection's ID.")),
    currency_code: v.pipe(v.string(), v.description("The payment collection's currency code.")),
    amount: v.pipe(v.number(), v.description('The total amount to be paid.')),
    authorized_amount: v.optional(
      v.pipe(
        v.number(),
        v.description("The total authorized amount of the collection's payments."),
      ),
    ),
    captured_amount: v.optional(
      v.pipe(v.number(), v.description("The total captured amount of the collection's payments.")),
    ),
    refunded_amount: v.optional(
      v.pipe(v.number(), v.description("The total refunded amount of the collection's payments.")),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was completed.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the payment collection was updated.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The payment collection's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    status: v.pipe(
      v.picklist(['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized']),
      v.description("The payment collection's status."),
    ),
    payment_providers: v.pipe(
      v.array(StorePaymentProviderSchema),
      v.description("The payment provider used to process the collection's payments and sessions."),
    ),
    payment_sessions: v.optional(
      v.pipe(
        v.array(StorePaymentSessionSchema),
        v.description("The payment collection's payment sessions."),
      ),
    ),
    payments: v.optional(
      v.pipe(v.array(BasePaymentSchema), v.description("The payment collection's payments.")),
    ),
  }),
  v.description("The payment collection's details."),
)

export type StorePaymentCollection = v.InferOutput<typeof StorePaymentCollectionSchema>

export const StoreCartPromotionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The promotion's ID.")),
    code: v.optional(v.pipe(v.string(), v.description("The promotion's code."))),
    is_automatic: v.optional(v.pipe(v.boolean(), v.description("The promotion's is automatic."))),
    application_method: v.optional(
      v.pipe(
        v.object({
          value: v.pipe(v.string(), v.description("The application method's value.")),
          type: v.pipe(
            v.picklist(['fixed', 'percentage']),
            v.description("The application method's type."),
          ),
          currency_code: v.pipe(
            v.string(),
            v.description("The application method's currency code."),
          ),
        }),
        v.description("The promotion's application method."),
      ),
    ),
  }),
  v.description("The promotion's promotions."),
)

export type StoreCartPromotion = v.InferOutput<typeof StoreCartPromotionSchema>

export const StoreCartSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The cart's ID.")),
    region: v.optional(StoreRegionSchema),
    region_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the region the cart belongs to.')),
    ),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer the cart belongs to.')),
    ),
    sales_channel_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
          },
        }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email of the customer the cart belongs to.'),
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The cart's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    shipping_address: v.optional(StoreCartAddressSchema),
    billing_address: v.optional(StoreCartAddressSchema),
    items: v.optional(v.pipe(v.array(StoreCartLineItemSchema), v.description("The cart's items."))),
    shipping_methods: v.optional(
      v.pipe(v.array(StoreCartShippingMethodSchema), v.description("The cart's shipping methods.")),
    ),
    payment_collection: v.optional(StorePaymentCollectionSchema),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The cart's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the cart was created.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the cart was updated.'),
      ),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original totals before discounts, including taxes.",
      ),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' original tax totals before discounts."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' totals after discounts, including taxes."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The sum of all line items' subtotals before discounts, excluding taxes."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' tax totals after discounts."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description(
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      ),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description(
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      ),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description(
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description("The cart's final total after discounts and credit lines, including taxes."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description(
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      ),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description(
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      ),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
      ),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description(
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
      ),
    ),
    gift_card_total: v.pipe(
      v.number(),
      v.description('The total gift card amount applied on the cart.'),
    ),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes applied on the gift card amount.'),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' totals after discounts, including taxes."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      ),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' tax totals after discounts."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original totals before discounts, including taxes.",
      ),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' original tax totals before discounts."),
    ),
    promotions: v.pipe(v.array(StoreCartPromotionSchema), v.description("The cart's promotions.")),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the cart was completed.'),
      ),
    ),
  }),
  v.description("The cart's details."),
)

export type StoreCart = v.InferOutput<typeof StoreCartSchema>

export const StoreCartAddPromotionSchema = v.pipe(
  v.object({
    promo_codes: v.pipe(
      v.array(v.pipe(v.string(), v.description('A promotion code.'))),
      v.description('Promotion codes to add to the cart.'),
    ),
  }),
  v.description("The promotion's details."),
)

export type StoreCartAddPromotion = v.InferOutput<typeof StoreCartAddPromotionSchema>

export const StoreCartRemovePromotionSchema = v.pipe(
  v.object({
    promo_codes: v.pipe(
      v.array(v.pipe(v.string(), v.description('A promotion code to remove from the cart.'))),
      v.description('The promotion code to remove from the cart.'),
    ),
  }),
  v.description('The promotion code to remove from the cart.'),
)

export type StoreCartRemovePromotion = v.InferOutput<typeof StoreCartRemovePromotionSchema>

export const StoreCartResponseSchema = v.pipe(
  v.object({ cart: StoreCartSchema }),
  v.description("The cart's details."),
)

export type StoreCartResponse = v.InferOutput<typeof StoreCartResponseSchema>

export const StorePriceRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price rule's ID.")),
    attribute: v.pipe(v.string(), v.description("The price rule's attribute.")),
    operator: v.pipe(
      v.picklist(['gt', 'lt', 'eq', 'lte', 'gte']),
      v.description("The price rule's operator."),
    ),
    value: v.pipe(v.string(), v.description("The price rule's value.")),
  }),
  v.description("The price rule's details."),
)

export type StorePriceRule = v.InferOutput<typeof StorePriceRuleSchema>

export const StorePriceSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The price's ID.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The price's ISO 2 currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    amount: v.pipe(v.number(), v.description("The price's amount.")),
    min_quantity: v.pipe(
      v.number(),
      v.description('The minimum quantity required in the cart for the price to apply.'),
    ),
    max_quantity: v.pipe(
      v.number(),
      v.description('The maximum quantity required in the cart for the price to apply.'),
    ),
    price_rules: v.optional(
      v.pipe(v.array(StorePriceRuleSchema), v.description("The price's rules.")),
    ),
  }),
  v.description("The price's details."),
)

export type StorePrice = v.InferOutput<typeof StorePriceSchema>

export const StoreCartShippingOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option's ID.")),
    name: v.pipe(v.string(), v.description("The shipping option's name.")),
    price_type: v.pipe(
      v.picklist(['flat', 'calculated']),
      v.description(
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      ),
    ),
    service_zone_id: v.pipe(
      v.string(),
      v.description('The ID of the service zone the shipping option belongs to.'),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider handling this option.'),
    ),
    provider: v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description("The provider's ID.")),
        is_enabled: v.pipe(v.boolean(), v.description('Whether the provider is enabled.')),
      }),
      v.description("The fulfillment provider's details."),
    ),
    type: v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description("The type's ID.")),
        label: v.pipe(v.string(), v.description("The type's label.")),
        description: v.pipe(v.string(), v.description("The type's description.")),
        code: v.pipe(v.string(), v.description("The type's code.")),
      }),
      v.description("The shipping option type's details."),
    ),
    shipping_profile_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping profile.'),
    ),
    amount: v.pipe(
      v.number(),
      v.description(
        "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
      ),
    ),
    data: v.pipe(
      v.object({}),
      v.description("The shipping option's data, useful for the provider handling fulfillment."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    prices: v.pipe(v.array(StorePriceSchema), v.description("The shipping option's prices.")),
    calculated_price: StoreCalculatedPriceSchema,
    insufficient_inventory: v.pipe(
      v.boolean(),
      v.description(
        "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
      ),
    ),
  }),
  v.description("The shipping option's details."),
)

export type StoreCartShippingOption = v.InferOutput<typeof StoreCartShippingOptionSchema>

export const StoreClaimStoreCreditAccountParamsSchema = v.pipe(
  v.object({ code: v.pipe(v.string(), v.description("The store credit account's code.")) }),
  v.description('The parameters required to claim a store credit account.'),
)

export type StoreClaimStoreCreditAccountParams = v.InferOutput<
  typeof StoreClaimStoreCreditAccountParamsSchema
>

export const StoreStoreCreditAccountSchema = v.pipe(
  v.object({
    customer: StoreCustomerSchema,
    id: v.pipe(v.string(), v.description("The store credit account's ID.")),
    customer_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the customer that the store credit account belongs to.'),
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The store credit account's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    credits: v.pipe(v.number(), v.description("The account's credits.")),
    debits: v.pipe(v.number(), v.description("The account's debits.")),
    balance: v.pipe(v.number(), v.description("The store credit account's balance.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The store credit account's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store credit account was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the store credit account was updated.'),
    ),
    code: v.optional(v.pipe(v.string(), v.description("The store credit account's code."))),
  }),
  v.description("The store credit account's details."),
)

export type StoreStoreCreditAccount = v.InferOutput<typeof StoreStoreCreditAccountSchema>

export const StoreClaimStoreCreditAccountResponseSchema = v.pipe(
  v.object({ store_credit_account: StoreStoreCreditAccountSchema }),
  v.description('The details of the claimed store credit account.'),
)

export type StoreClaimStoreCreditAccountResponse = v.InferOutput<
  typeof StoreClaimStoreCreditAccountResponseSchema
>

export const StoreCollectionResponseSchema = v.pipe(
  v.object({ collection: StoreCollectionSchema }),
  v.description("The collection's details."),
)

export type StoreCollectionResponse = v.InferOutput<typeof StoreCollectionResponseSchema>

export const StoreCreateCartSchema = v.pipe(
  v.partial(
    v.object({
      region_id: v.pipe(
        v.string(),
        v.description(
          "The ID of the cart's region. This affects the prices and currency of the cart.",
        ),
      ),
      shipping_address: StoreCartAddressSchema,
      billing_address: StoreCartAddressSchema,
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("The email of the cart's customer."),
      ),
      currency_code: v.pipe(
        v.string(),
        v.description(
          "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
        ),
        v.metadata({ examples: ['usd'] }),
      ),
      items: v.pipe(v.array(StoreCartLineItemSchema), v.description("The cart's items.")),
      sales_channel_id: v.pipe(
        v.string(),
        v.description(
          "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
          },
        }),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description("The cart's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details of the cart to be created.'),
)

export type StoreCreateCart = v.InferOutput<typeof StoreCreateCartSchema>

export const StoreCreateCustomerSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.pipe(v.string(), v.email()), v.description("The customer's email.")),
      company_name: v.pipe(v.string(), v.description("The customer's company name.")),
      first_name: v.pipe(v.string(), v.description("The customer's first name.")),
      last_name: v.pipe(v.string(), v.description("The customer's last name.")),
      phone: v.pipe(v.string(), v.description("The customer's phone.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The customer's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details of the customer to create.'),
)

export type StoreCreateCustomer = v.InferOutput<typeof StoreCreateCustomerSchema>

export const StoreCreateCustomerAddressSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description("The customer's first name.")),
      last_name: v.pipe(v.string(), v.description("The customer's last name.")),
      phone: v.pipe(v.string(), v.description("The customer's phone.")),
      company: v.pipe(v.string(), v.description("The address's company.")),
      address_1: v.pipe(v.string(), v.description("The address's first line.")),
      address_2: v.pipe(v.string(), v.description("The address's second line.")),
      city: v.pipe(v.string(), v.description("The address's city.")),
      country_code: v.pipe(v.string(), v.description("The address's country code.")),
      province: v.pipe(
        v.string(),
        v.description("The address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
      postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
      address_name: v.pipe(v.string(), v.description("The address's name.")),
      is_default_shipping: v.pipe(
        v.boolean(),
        v.description('Whether the address is used by default for shipping during checkout.'),
      ),
      is_default_billing: v.pipe(
        v.boolean(),
        v.description('Whether the address is used by default for billing during checkout.'),
      ),
      metadata: v.pipe(v.object({}), v.description('Holds custom key-value pairs.')),
    }),
  ),
  v.description("The address's details."),
)

export type StoreCreateCustomerAddress = v.InferOutput<typeof StoreCreateCustomerAddressSchema>

export const StoreCreatePaymentCollectionSchema = v.pipe(
  v.object({
    cart_id: v.pipe(
      v.string(),
      v.description('The ID of the cart this payment collection is for.'),
    ),
  }),
  v.description('The details of the payment collection to create.'),
)

export type StoreCreatePaymentCollection = v.InferOutput<typeof StoreCreatePaymentCollectionSchema>

export const StoreCreateReturnItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    reason_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated return reason.')),
    ),
    note: v.optional(
      v.pipe(v.string(), v.description('A note with more details about the returned item.')),
    ),
  }),
  v.description('The details of the line item to create.'),
)

export type StoreCreateReturnItem = v.InferOutput<typeof StoreCreateReturnItemSchema>

export const StoreCreateReturnShippingSchema = v.pipe(
  v.object({
    option_id: v.pipe(v.string(), v.description('The ID of the shipping option to use.')),
    price: v.optional(v.pipe(v.number(), v.description("The shipping's price."))),
  }),
  v.description("The return's shipping details."),
)

export type StoreCreateReturnShipping = v.InferOutput<typeof StoreCreateReturnShippingSchema>

export const StoreCreateReturnSchema = v.pipe(
  v.object({
    order_id: v.pipe(v.string(), v.description('The ID of the order this return is created for.')),
    items: v.pipe(v.array(StoreCreateReturnItemSchema), v.description("The return's items.")),
    return_shipping: StoreCreateReturnShippingSchema,
    note: v.optional(
      v.pipe(v.string(), v.description('A note with more details about the return.')),
    ),
    receive_now: v.optional(
      v.pipe(v.boolean(), v.description('Whether to mark the return as received.')),
    ),
    location_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the location that items are returned to.')),
    ),
  }),
  v.description('The details of the return to create.'),
)

export type StoreCreateReturn = v.InferOutput<typeof StoreCreateReturnSchema>

export const StoreCurrencySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description("The currency's code."),
      v.metadata({ examples: ['usd'] }),
    ),
    symbol: v.pipe(v.string(), v.description("The currency's symbol.")),
    symbol_native: v.pipe(v.string(), v.description("The currency's symbol native.")),
    name: v.pipe(v.string(), v.description("The currency's name.")),
    decimal_digits: v.pipe(v.number(), v.description("The currency's decimal digits.")),
    rounding: v.pipe(v.number(), v.description("The currency's rounding.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the currency was deleted.'),
    ),
  }),
  v.description("The currency's details."),
)

export type StoreCurrency = v.InferOutput<typeof StoreCurrencySchema>

export const StoreCurrencyListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total count of items.')),
    currencies: v.pipe(v.array(StoreCurrencySchema), v.description('The list of currencies.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of currencies.'),
)

export type StoreCurrencyListResponse = v.InferOutput<typeof StoreCurrencyListResponseSchema>

export const StoreCurrencyResponseSchema = v.pipe(
  v.object({ currency: StoreCurrencySchema }),
  v.description("The currency's details."),
)

export type StoreCurrencyResponse = v.InferOutput<typeof StoreCurrencyResponseSchema>

export const StoreCustomerAddressListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    addresses: v.pipe(v.array(StoreCustomerAddressSchema), v.description('The list of addresses.')),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of customer addresses.'),
)

export type StoreCustomerAddressListResponse = v.InferOutput<
  typeof StoreCustomerAddressListResponseSchema
>

export const StoreCustomerAddressResponseSchema = v.pipe(
  v.object({ address: StoreCustomerAddressSchema }),
  v.description("The address's details."),
)

export type StoreCustomerAddressResponse = v.InferOutput<typeof StoreCustomerAddressResponseSchema>

export const StoreCustomerResponseSchema = v.pipe(
  v.object({ customer: StoreCustomerSchema }),
  v.description("The customer's details."),
)

export type StoreCustomerResponse = v.InferOutput<typeof StoreCustomerResponseSchema>

export const StoreDeclineOrderTransferSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description("The order transfer's token issued when the transfer was requested."),
    ),
  }),
  v.description('The details of declining the order transfer request.'),
)

export type StoreDeclineOrderTransfer = v.InferOutput<typeof StoreDeclineOrderTransferSchema>

export const StoreFulfillmentAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    company: v.pipe(v.string(), v.description("The address's company.")),
    address_1: v.pipe(v.string(), v.description('The first line of the address.')),
    address_2: v.pipe(v.string(), v.description('The second line of the address.')),
    city: v.pipe(v.string(), v.description("The address's city.")),
    country_code: v.pipe(
      v.string(),
      v.description("The address's country code."),
      v.metadata({ examples: ['us'] }),
    ),
    province: v.pipe(v.string(), v.description("The address's province.")),
    postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
    phone: v.pipe(v.string(), v.description("The address's phone.")),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata. Can hold custom key-value pairs."),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was deleted.'),
    ),
  }),
  v.description("The location's address details."),
)

export type StoreFulfillmentAddress = v.InferOutput<typeof StoreFulfillmentAddressSchema>

export const StoreOrderLineItemSchema = v.pipe(
  v.object({
    variant: v.optional(StoreProductVariantSchema),
    product: v.optional(StoreProductSchema),
    tax_lines: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderLineItemTaxLineSchema,
            v.pipe(v.object({ item: v.object({}) }), v.description("The tax line's tax lines.")),
          ]),
        ),
        v.description("The item's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderLineItemAdjustmentSchema,
            v.pipe(
              v.object({ item: v.object({}) }),
              v.description("The adjustment's adjustments."),
            ),
          ]),
        ),
        v.description("The item's adjustments."),
      ),
    ),
    detail: v.intersect([
      BaseOrderItemDetailSchema,
      v.pipe(v.object({ item: v.object({}) }), v.description("The item's detail.")),
    ]),
    title: v.pipe(v.string(), v.description("The item's title.")),
    id: v.pipe(v.string(), v.description("The item's ID.")),
    metadata: v.pipe(
      v.object({}),
      v.description('Custom key-value pairs of the item.'),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the item was updated.'),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The item's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, excluding promotions.'),
    ),
    item_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, including promotions.'),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The item's total excluding taxes, including promotions."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes of the item, including promotions.'),
    ),
    total: v.pipe(v.number(), v.description("The item's total, including taxes and promotions.")),
    subtotal: v.pipe(
      v.number(),
      v.description("The item's subtotal excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(v.number(), v.description('The tax total of the item including promotions.')),
    discount_total: v.pipe(v.number(), v.description('The total discount amount of the item.')),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The total taxes applied on the discounted amount.'),
    ),
    refundable_total: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total."),
    ),
    refundable_total_per_unit: v.pipe(
      v.number(),
      v.description("The total refundable amount of the item's total for a single quantity."),
    ),
    subtitle: v.pipe(v.string(), v.description("The item's subtitle.")),
    thumbnail: v.pipe(v.string(), v.description("The item's thumbnail.")),
    variant_id: v.pipe(v.string(), v.description('The ID of the associated variant.')),
    product_id: v.pipe(v.string(), v.description('The ID of the associated product.')),
    product_title: v.pipe(v.string(), v.description('The title of the associated product.')),
    product_description: v.pipe(
      v.string(),
      v.description('The description of the associated product.'),
    ),
    product_subtitle: v.pipe(v.string(), v.description('The subtitle of the associated product.')),
    product_type: v.pipe(v.string(), v.description('The type of the associated product.')),
    product_collection: v.pipe(
      v.string(),
      v.description("The ID of the associated product's collection."),
    ),
    product_handle: v.pipe(v.string(), v.description('The handle of the associated product.')),
    variant_sku: v.pipe(v.string(), v.description('The SKU of the associated variant.')),
    variant_barcode: v.pipe(v.string(), v.description('The barcode of the associated variant.')),
    variant_title: v.pipe(v.string(), v.description('The title of the associated variant.')),
    variant_option_values: v.pipe(
      v.object({}),
      v.description(
        'The option values of the associated variant, where the key is the option name and the value is the option value.',
      ),
    ),
    requires_shipping: v.pipe(
      v.boolean(),
      v.description('Whether the associated variant requires shipping.'),
    ),
    is_discountable: v.pipe(
      v.boolean(),
      v.description('Whether the associated variant is discountable.'),
    ),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the associated variant's price includes taxes."),
    ),
    compare_at_unit_price: v.optional(
      v.pipe(v.number(), v.description("The item's compare at unit price.")),
    ),
    unit_price: v.pipe(v.number(), v.description('The price of a single quantity of the item.')),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    product_type_id: v.pipe(v.string(), v.description("The ID of the associated product's type.")),
  }),
  v.description("The item's details."),
)

export type StoreOrderLineItem = v.InferOutput<typeof StoreOrderLineItemSchema>

export const StoreGiftCardSchema = v.pipe(
  v.object({
    customer: StoreCustomerSchema,
    line_item: StoreOrderLineItemSchema,
    id: v.pipe(v.string(), v.description("The gift card's ID.")),
    code: v.pipe(v.string(), v.description("The gift card's code.")),
    status: v.pipe(v.picklist(['pending', 'redeemed']), v.description("The gift card's status.")),
    value: v.pipe(v.number(), v.description("The gift card's amount.")),
    currency_code: v.pipe(
      v.string(),
      v.description("The gift card's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    customer_id: v.pipe(
      v.string(),
      v.description('The ID of the customer that the gift card belongs to.'),
    ),
    reference_id: v.pipe(v.string(), v.description("The gift card's reference ID.")),
    note: v.pipe(v.string(), v.description('A note with more information about the gift card.')),
    reference: v.pipe(v.string(), v.description("The gift card's reference.")),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the gift card expires.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the gift card was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the gift card was updated.'),
    ),
  }),
  v.description("The gift card's details."),
)

export type StoreGiftCard = v.InferOutput<typeof StoreGiftCardSchema>

export const StoreInitializePaymentSessionSchema = v.pipe(
  v.object({
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the payment provider the customer chose.'),
      v.metadata({ examples: ['pp_stripe_stripe'] }),
    ),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description('Any data necessary for the payment provider to process the payment.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
        }),
      ),
    ),
  }),
  v.description("The payment session's details."),
)

export type StoreInitializePaymentSession = v.InferOutput<
  typeof StoreInitializePaymentSessionSchema
>

export const StoreLocaleSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("The locale's display name."),
      v.metadata({ examples: ['English (United States)'] }),
    ),
  }),
  v.description("The store locale's details."),
)

export type StoreLocale = v.InferOutput<typeof StoreLocaleSchema>

export const StoreLocaleListResponseSchema = v.pipe(
  v.object({
    locales: v.pipe(
      v.array(StoreLocaleSchema),
      v.description('The list of supported locales in the store.'),
    ),
  }),
  v.description('The list of supported locales in the store.'),
)

export type StoreLocaleListResponse = v.InferOutput<typeof StoreLocaleListResponseSchema>

export const StoreRegionCountrySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The country's ID.")),
    iso_2: v.optional(
      v.pipe(v.string(), v.description("The country's ISO 2."), v.metadata({ examples: ['us'] })),
    ),
    iso_3: v.optional(
      v.pipe(v.string(), v.description("The country's ISO 3."), v.metadata({ examples: ['usa'] })),
    ),
    num_code: v.optional(
      v.pipe(v.string(), v.description("The country's num code."), v.metadata({ examples: [840] })),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The country's name."))),
    display_name: v.optional(v.pipe(v.string(), v.description("The country's display name."))),
  }),
  v.description("The country's details."),
)

export type StoreRegionCountry = v.InferOutput<typeof StoreRegionCountrySchema>

export const StoreOrderAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The address's ID.")),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer this address belongs to.')),
    ),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['us'] }),
      ),
    ),
    country: v.optional(StoreRegionCountrySchema),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's lower-case ISO 3166-2 province code."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    metadata: v.pipe(
      v.object({}),
      v.description("The address's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the address was updated.'),
    ),
  }),
  v.description('An order address'),
)

export type StoreOrderAddress = v.InferOutput<typeof StoreOrderAddressSchema>

export const StoreOrderShippingMethodSchema = v.pipe(
  v.object({
    tax_lines: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderShippingMethodTaxLineSchema,
            v.pipe(
              v.object({ shipping_method: v.object({}) }),
              v.description("The tax line's details."),
            ),
          ]),
        ),
        v.description("The shipping method's tax lines."),
      ),
    ),
    adjustments: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            BaseOrderShippingMethodAdjustmentSchema,
            v.pipe(
              v.object({ shipping_method: v.object({}) }),
              v.description("The adjustment's details."),
            ),
          ]),
        ),
        v.description("The shipping method's adjustments."),
      ),
    ),
    detail: v.optional(
      v.intersect([
        BaseOrderShippingDetailSchema,
        v.pipe(
          v.object({ shipping_method: v.object({}) }),
          v.description("The shipping method's detail."),
        ),
      ]),
    ),
    id: v.pipe(v.string(), v.description("The shipping method's ID.")),
    order_id: v.pipe(
      v.string(),
      v.description('The ID of the order the shipping method belongs to.'),
    ),
    name: v.pipe(v.string(), v.description("The shipping method's name.")),
    description: v.optional(
      v.pipe(v.string(), v.description("The shipping method's description.")),
    ),
    amount: v.pipe(v.number(), v.description("The shipping method's amount.")),
    is_tax_inclusive: v.pipe(
      v.boolean(),
      v.description("Whether the shipping method's amount includes applied taxes."),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the shipping option this method was created from.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping method's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    original_total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes, excluding promotions."),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's total taxes excluding promotions."),
    ),
    total: v.pipe(
      v.number(),
      v.description("The shipping method's total including taxes and promotions."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description("The shipping method's total excluding taxes, including promotions."),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description("The shipping method's tax total including promotions."),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description('The total discounts applied on the shipping method.'),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description('The taxes applied on the discount amount.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the shipping method was updated.'),
    ),
  }),
  v.description("The shipping method's details."),
)

export type StoreOrderShippingMethod = v.InferOutput<typeof StoreOrderShippingMethodSchema>

export const StoreOrderFulfillmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The fulfillment's ID.")),
    location_id: v.pipe(
      v.string(),
      v.description('The ID of the location the items are fulfilled from.'),
    ),
    packed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were packed.'),
    ),
    shipped_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were shipped.'),
    ),
    delivered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were delivered.'),
    ),
    canceled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the items were canceled.'),
    ),
    data: v.pipe(
      v.object({}),
      v.description(
        'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider used to handle the fulfillment.'),
    ),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The fulfillment's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the fulfillment was updated.'),
    ),
    requires_shipping: v.pipe(v.boolean(), v.description("The fulfillment's requires shipping.")),
    created_by: v.pipe(
      v.string(),
      v.description('The ID of the user that created the fulfillment.'),
    ),
    marked_shipped_by: v.pipe(
      v.string(),
      v.description('The ID of the user that marked the fulfillment as shipped.'),
    ),
  }),
  v.description("The fulfillment's details."),
)

export type StoreOrderFulfillment = v.InferOutput<typeof StoreOrderFulfillmentSchema>

export const StoreOrderSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The order's ID.")),
    region_id: v.pipe(v.string(), v.description('The ID of the associated region.')),
    customer_id: v.pipe(v.string(), v.description('The ID of the customer that placed the order.')),
    sales_channel_id: v.pipe(
      v.string(),
      v.description('The ID of the sales channel the order was placed in.'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email of the customer that placed the order.'),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description("The order's currency code."),
      v.metadata({ examples: ['usd'] }),
    ),
    display_id: v.optional(v.pipe(v.number(), v.description("The order's display ID."))),
    shipping_address: v.optional(StoreOrderAddressSchema),
    billing_address: v.optional(StoreOrderAddressSchema),
    items: v.pipe(v.array(StoreOrderLineItemSchema), v.description("The order's items.")),
    shipping_methods: v.pipe(
      v.array(StoreOrderShippingMethodSchema),
      v.description("The order's shipping methods."),
    ),
    payment_collections: v.optional(
      v.pipe(
        v.array(StorePaymentCollectionSchema),
        v.description("The order's payment collections."),
      ),
    ),
    payment_status: v.pipe(
      v.picklist([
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
      ]),
      v.description("The order's payment status."),
    ),
    fulfillments: v.optional(
      v.pipe(v.array(StoreOrderFulfillmentSchema), v.description("The order's fulfillments.")),
    ),
    fulfillment_status: v.pipe(
      v.picklist([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ]),
      v.description("The order's fulfillment status."),
    ),
    summary: BaseOrderSummarySchema,
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The order's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the order was updated.'),
    ),
    original_item_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original totals before discounts, including taxes.",
      ),
    ),
    original_item_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' original tax totals before discounts."),
    ),
    item_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' totals after discounts, including taxes."),
    ),
    item_subtotal: v.pipe(
      v.number(),
      v.description("The sum of all line items' subtotals before discounts, excluding taxes."),
    ),
    item_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all line items' tax totals after discounts."),
    ),
    original_total: v.pipe(
      v.number(),
      v.description(
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      ),
    ),
    original_subtotal: v.pipe(
      v.number(),
      v.description(
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      ),
    ),
    original_tax_total: v.pipe(
      v.number(),
      v.description(
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description("The order's final total after discounts and credit lines, including taxes."),
    ),
    subtotal: v.pipe(
      v.number(),
      v.description(
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      ),
    ),
    tax_total: v.pipe(
      v.number(),
      v.description(
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      ),
    ),
    discount_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
      ),
    ),
    discount_tax_total: v.pipe(
      v.number(),
      v.description(
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
      ),
    ),
    gift_card_total: v.pipe(v.number(), v.description("The order's gift card total.")),
    gift_card_tax_total: v.pipe(
      v.number(),
      v.description("The total taxes applied on the gift card's amount."),
    ),
    shipping_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' totals after discounts, including taxes."),
    ),
    shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      ),
    ),
    shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' tax totals after discounts."),
    ),
    original_shipping_total: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original totals before discounts, including taxes.",
      ),
    ),
    original_shipping_subtotal: v.pipe(
      v.number(),
      v.description(
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      ),
    ),
    original_shipping_tax_total: v.pipe(
      v.number(),
      v.description("The sum of all shipping methods' original tax totals before discounts."),
    ),
    customer: v.optional(StoreCustomerSchema),
    transactions: v.optional(
      v.pipe(v.array(BaseOrderTransactionSchema), v.description("The order's transactions.")),
    ),
    status: v.pipe(v.string(), v.description("The order's status.")),
    credit_line_total: v.pipe(
      v.number(),
      v.description(
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
      ),
    ),
    item_discount_total: v.pipe(
      v.number(),
      v.description(
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
      ),
    ),
    shipping_discount_total: v.pipe(
      v.number(),
      v.description(
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
      ),
    ),
    custom_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom display ID of the order.'),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
          },
        }),
      ),
    ),
  }),
  v.description("The order's details."),
)

export type StoreOrder = v.InferOutput<typeof StoreOrderSchema>

export const StoreOrderResponseSchema = v.pipe(
  v.object({ order: StoreOrderSchema }),
  v.description("The order's details."),
)

export type StoreOrderResponse = v.InferOutput<typeof StoreOrderResponseSchema>

export const StorePaymentCollectionResponseSchema = v.pipe(
  v.object({ payment_collection: StorePaymentCollectionSchema }),
  v.description("The payment collection's details."),
)

export type StorePaymentCollectionResponse = v.InferOutput<
  typeof StorePaymentCollectionResponseSchema
>

export const StoreProductCategorySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The category's ID.")),
    name: v.pipe(v.string(), v.description("The category's name.")),
    description: v.pipe(v.string(), v.description("The category's description.")),
    handle: v.pipe(v.string(), v.description("The category's handle.")),
    rank: v.pipe(v.number(), v.description("The category's rank.")),
    parent_category_id: v.pipe(v.string(), v.description("The ID of the category's parent.")),
    parent_category: v.object({}),
    category_children: v.pipe(v.array(v.object({})), v.description("The category's children.")),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The category's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the category was deleted.'),
    ),
    products: v.optional(
      v.pipe(v.array(StoreProductSchema), v.description("The category's products.")),
    ),
  }),
  v.description("The category's details."),
)

export type StoreProductCategory = v.InferOutput<typeof StoreProductCategorySchema>

export const StoreProductCategoryListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items skipped before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items.')),
    product_categories: v.pipe(
      v.array(StoreProductCategorySchema),
      v.description('The list of product categories.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product categories.'),
)

export type StoreProductCategoryListResponse = v.InferOutput<
  typeof StoreProductCategoryListResponseSchema
>

export const StoreProductCategoryResponseSchema = v.pipe(
  v.object({ product_category: StoreProductCategorySchema }),
  v.description("The product category's details."),
)

export type StoreProductCategoryResponse = v.InferOutput<typeof StoreProductCategoryResponseSchema>

export const StoreProductListResponseSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.object({
        limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
        offset: v.pipe(
          v.number(),
          v.description('The number of items skipped before retrieving the returned items.'),
        ),
        count: v.pipe(v.number(), v.description('The total count of items.')),
        estimate_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
            ),
          ),
        ),
      }),
      v.description('Pagination details'),
    ),
    v.pipe(
      v.object({
        products: v.pipe(v.array(StoreProductSchema), v.description('The list of products.')),
      }),
      v.description('The list of products.'),
    ),
  ]),
  v.description('The paginated list of products.'),
)

export type StoreProductListResponse = v.InferOutput<typeof StoreProductListResponseSchema>

export const StoreProductOptionResponseSchema = v.pipe(
  v.object({ product_option: StoreProductOptionSchema }),
  v.description("The product option's details."),
)

export type StoreProductOptionResponse = v.InferOutput<typeof StoreProductOptionResponseSchema>

export const StoreProductResponseSchema = v.pipe(
  v.object({ product: StoreProductSchema }),
  v.description("The product's details."),
)

export type StoreProductResponse = v.InferOutput<typeof StoreProductResponseSchema>

export const StoreProductTagListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items to skip before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items available.')),
    product_tags: v.pipe(
      v.array(StoreProductTagSchema),
      v.description('The list of product tags.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product tags.'),
)

export type StoreProductTagListResponse = v.InferOutput<typeof StoreProductTagListResponseSchema>

export const StoreProductTagResponseSchema = v.pipe(
  v.object({ product_tag: StoreProductTagSchema }),
  v.description("The product tag's details."),
)

export type StoreProductTagResponse = v.InferOutput<typeof StoreProductTagResponseSchema>

export const StoreProductTypeListResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
    offset: v.pipe(
      v.number(),
      v.description('The number of items to skip before retrieving the returned items.'),
    ),
    count: v.pipe(v.number(), v.description('The total number of items available.')),
    product_types: v.pipe(
      v.array(StoreProductTypeSchema),
      v.description('The list of product types.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of product types.'),
)

export type StoreProductTypeListResponse = v.InferOutput<typeof StoreProductTypeListResponseSchema>

export const StoreProductTypeResponseSchema = v.pipe(
  v.object({ product_type: StoreProductTypeSchema }),
  v.description("The product type's details."),
)

export type StoreProductTypeResponse = v.InferOutput<typeof StoreProductTypeResponseSchema>

export const StoreRemoveGiftCardFromCartSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('The gift card code to remove from the cart.')),
  }),
  v.description('The details to remove a gift card from the cart.'),
)

export type StoreRemoveGiftCardFromCart = v.InferOutput<typeof StoreRemoveGiftCardFromCartSchema>

export const StoreRequestOrderTransferSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The transfer's description, which can be shown to the other customer receiving the request.",
        ),
      ),
    ),
    update_order_email: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
      ),
    ),
  }),
  v.description('The details of requesting the order transfer.'),
)

export type StoreRequestOrderTransfer = v.InferOutput<typeof StoreRequestOrderTransferSchema>

export const StoreReturnItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The item's ID.")),
    quantity: v.pipe(v.number(), v.description("The item's quantity.")),
    received_quantity: v.pipe(v.number(), v.description("The item's received quantity.")),
    damaged_quantity: v.pipe(v.number(), v.description("The item's damaged quantity.")),
    reason_id: v.optional(v.pipe(v.string(), v.description("The ID of the item's reason."))),
    note: v.optional(
      v.pipe(v.string(), v.description('A note with more details on why the item is returned.')),
    ),
    item_id: v.pipe(v.string(), v.description('The ID of the item in the order.')),
    return_id: v.pipe(v.string(), v.description('The ID of the return this item belongs to.')),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The item's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description("The return item's details."),
)

export type StoreReturnItem = v.InferOutput<typeof StoreReturnItemSchema>

export const StoreReturnSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(StoreReturnItemSchema), v.description("The return's items.")),
    status: v.optional(
      v.pipe(
        v.picklist(['received', 'canceled', 'requested', 'open', 'partially_received']),
        v.description("The return's status."),
      ),
    ),
    id: v.pipe(v.string(), v.description("The return's ID.")),
    display_id: v.pipe(v.number(), v.description("The return's display ID.")),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return was created.'),
    ),
    order_id: v.pipe(v.string(), v.description('The ID of the order this return belongs to.')),
    location_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the location the return items are being returned to.'),
      ),
    ),
    canceled_at: v.pipe(v.string(), v.description('The date the return was canceled.')),
    exchange_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the associated exchange.')),
    ),
    claim_id: v.optional(v.pipe(v.string(), v.description('The ID of the associated claim.'))),
    refund_amount: v.optional(v.pipe(v.number(), v.description('The amount to be refunded.'))),
    received_at: v.pipe(v.string(), v.description('The date the return items were received.')),
    created_by: v.pipe(v.string(), v.description('The ID of the user that created the return.')),
    requested_at: v.pipe(v.string(), v.description('The date the return was requested.')),
  }),
  v.description("The return's details."),
)

export type StoreReturn = v.InferOutput<typeof StoreReturnSchema>

export const StoreReturnReasonSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The return reason's ID.")),
    value: v.pipe(v.string(), v.description("The return reason's value.")),
    label: v.pipe(v.string(), v.description("The return reason's label.")),
    description: v.optional(v.pipe(v.string(), v.description("The return reason's description."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The return reason's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return reason was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the return reason was updated.'),
    ),
  }),
  v.description("The return reason's details."),
)

export type StoreReturnReason = v.InferOutput<typeof StoreReturnReasonSchema>

export const StoreReturnReasonResponseSchema = v.pipe(
  v.object({ return_reason: StoreReturnReasonSchema }),
  v.description("The return reason's details."),
)

export type StoreReturnReasonResponse = v.InferOutput<typeof StoreReturnReasonResponseSchema>

export const StoreReturnResponseSchema = v.pipe(
  v.object({ return: StoreReturnSchema }),
  v.description("The return's details."),
)

export type StoreReturnResponse = v.InferOutput<typeof StoreReturnResponseSchema>

export const StoreShippingOptionTypeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The type's ID.")),
    label: v.pipe(v.string(), v.description("The type's label.")),
    description: v.pipe(v.string(), v.description("The type's description.")),
    code: v.pipe(v.string(), v.description("The type's code.")),
    shipping_option_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping option.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was updated.'),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the type was deleted.'),
    ),
  }),
  v.description("The shipping option type's details."),
)

export type StoreShippingOptionType = v.InferOutput<typeof StoreShippingOptionTypeSchema>

export const StoreShippingOptionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The shipping option's ID.")),
    name: v.pipe(v.string(), v.description("The shipping option's name.")),
    price_type: v.pipe(
      v.picklist(['flat', 'calculated']),
      v.description(
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      ),
    ),
    service_zone_id: v.pipe(
      v.string(),
      v.description('The ID of the service zone the shipping option belongs to.'),
    ),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the fulfillment provider handling this option.'),
    ),
    provider: BaseFulfillmentProviderSchema,
    shipping_option_type_id: v.pipe(
      v.string(),
      v.description("The ID of the shipping option's type."),
    ),
    type: StoreShippingOptionTypeSchema,
    shipping_profile_id: v.pipe(
      v.string(),
      v.description('The ID of the associated shipping profile.'),
    ),
    amount: v.pipe(
      v.number(),
      v.description(
        "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
      ),
    ),
    is_tax_inclusive: v.pipe(v.boolean(), v.description('Whether the amount includes taxes.')),
    data: v.pipe(
      v.object({}),
      v.description("The shipping option's data, useful for the provider handling fulfillment."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description("The shipping option's metadata, can hold custom key-value pairs."),
      v.metadata({
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    ),
  }),
  v.description("The shipping option's details."),
)

export type StoreShippingOption = v.InferOutput<typeof StoreShippingOptionSchema>

export const StoreShippingOptionListResponseSchema = v.pipe(
  v.object({
    shipping_options: v.pipe(
      v.array(
        v.pipe(
          v.intersect([
            StoreCartShippingOptionSchema,
            v.pipe(
              v.object({
                service_zone: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description("The service zone's ID.")),
                    fulfillment_set_id: v.pipe(
                      v.string(),
                      v.description("The ID of the service zone's fulfillment set."),
                    ),
                    fulfillment_set: v.pipe(
                      v.object({
                        id: v.pipe(v.string(), v.description("The fulfillment set's ID.")),
                        type: v.pipe(v.string(), v.description("The fulfillment set's type.")),
                        location: v.pipe(
                          v.object({
                            id: v.pipe(v.string(), v.description("The location's ID.")),
                            address: StoreFulfillmentAddressSchema,
                          }),
                          v.description("The fulfillment set's location details."),
                        ),
                      }),
                      v.description("The service zone's fulfillment set."),
                    ),
                  }),
                  v.description("The shipping option's service zone."),
                ),
              }),
              v.description("The shipping option's details."),
            ),
          ]),
          v.description("The shipping option's details."),
        ),
      ),
      v.description('The list of shipping options.'),
    ),
  }),
  v.description('The list of shipping options.'),
)

export type StoreShippingOptionListResponse = v.InferOutput<
  typeof StoreShippingOptionListResponseSchema
>

export const StoreShippingOptionResponseSchema = v.pipe(
  v.object({ shipping_option: StoreCartShippingOptionSchema }),
  v.description("The shipping option's details."),
)

export type StoreShippingOptionResponse = v.InferOutput<typeof StoreShippingOptionResponseSchema>

export const StoreStoreCreditAccountResponseSchema = v.pipe(
  v.object({ store_credit_account: StoreStoreCreditAccountSchema }),
  v.description("The store credit account's details."),
)

export type StoreStoreCreditAccountResponse = v.InferOutput<
  typeof StoreStoreCreditAccountResponseSchema
>

export const StoreStoreCreditAccountsResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.number(),
      v.description('The maximum number of store credit accounts to return.'),
    ),
    offset: v.pipe(
      v.number(),
      v.description('The number of store credit accounts to skip before retrieving the results.'),
    ),
    count: v.pipe(
      v.number(),
      v.description('The total number of store credit accounts available.'),
    ),
    store_credit_accounts: v.pipe(
      v.array(StoreStoreCreditAccountSchema),
      v.description('The list of store credit accounts.'),
    ),
    estimate_count: v.optional(
      v.pipe(
        v.number(),
        v.description("The store credit account's estimate count."),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('The paginated list of store credit accounts.'),
)

export type StoreStoreCreditAccountsResponse = v.InferOutput<
  typeof StoreStoreCreditAccountsResponseSchema
>

export const StoreUpdateCustomerSchema = v.pipe(
  v.partial(
    v.object({
      company_name: v.pipe(v.string(), v.description("The customer's company name.")),
      first_name: v.pipe(v.string(), v.description("The customer's first name.")),
      last_name: v.pipe(v.string(), v.description("The customer's last name.")),
      phone: v.pipe(v.string(), v.description("The customer's phone.")),
      metadata: v.pipe(
        v.object({}),
        v.description("The customer's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in the customer.'),
)

export type StoreUpdateCustomer = v.InferOutput<typeof StoreUpdateCustomerSchema>

export const StoreUpdateCustomerAddressSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description("The customer's first name.")),
      last_name: v.pipe(v.string(), v.description("The customer's last name.")),
      phone: v.pipe(v.string(), v.description("The customer's phone.")),
      company: v.pipe(v.string(), v.description("The address's company.")),
      address_1: v.pipe(v.string(), v.description("The address's first line.")),
      address_2: v.pipe(v.string(), v.description("The address's second line.")),
      city: v.pipe(v.string(), v.description("The address's city.")),
      country_code: v.pipe(v.string(), v.description("The address's country code.")),
      province: v.pipe(
        v.string(),
        v.description("The address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
      postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
      address_name: v.pipe(v.string(), v.description("The address's name.")),
      is_default_shipping: v.pipe(
        v.boolean(),
        v.description('Whether the address is used by default for shipping during checkout.'),
      ),
      is_default_billing: v.pipe(
        v.boolean(),
        v.description('Whether the address is used by default for billing during checkout.'),
      ),
      metadata: v.pipe(v.object({}), v.description('Holds custom key-value pairs.')),
    }),
  ),
  v.description('The properties to update in the address.'),
)

export type StoreUpdateCustomerAddress = v.InferOutput<typeof StoreUpdateCustomerAddressSchema>

export const StoreUpdatePaymentSessionSchema = v.pipe(
  v.object({
    client_data: v.pipe(
      v.object({}),
      v.description(
        "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
      ),
    ),
  }),
  v.description('The client data to merge into the payment session.'),
)

export type StoreUpdatePaymentSession = v.InferOutput<typeof StoreUpdatePaymentSessionSchema>

export const UpdateAddressSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of an existing address to update.')),
    customer_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the customer that this address belongs to.')),
    ),
    company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
    first_name: v.optional(v.pipe(v.string(), v.description("The address's first name."))),
    last_name: v.optional(v.pipe(v.string(), v.description("The address's last name."))),
    address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
    address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
    city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's country code."),
        v.metadata({ examples: ['usd'] }),
      ),
    ),
    province: v.optional(
      v.pipe(
        v.string(),
        v.description("The address's ISO 3166-2 province code. Must be lower-case."),
        v.metadata({
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
    phone: v.optional(v.pipe(v.string(), v.description("The address's phone."))),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description("The address's metadata, can hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    ),
  }),
  v.description('The details to update in the address.'),
)

export type UpdateAddress = v.InferOutput<typeof UpdateAddressSchema>

export const UpdateCartDataSchema = v.pipe(
  v.partial(
    v.object({
      region_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the associated region. This can affect the prices and currency code of the cart.',
        ),
      ),
      customer_id: v.pipe(
        v.string(),
        v.description('The ID of the customer that the cart belongs to.'),
      ),
      sales_channel_id: v.pipe(
        v.string(),
        v.description(
          "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        ),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
          },
        }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email of the customer that the cart belongs to.'),
      ),
      currency_code: v.pipe(
        v.string(),
        v.description("The cart's currency code."),
        v.metadata({ examples: ['usd'] }),
      ),
      shipping_address_id: v.pipe(
        v.string(),
        v.description("The ID of the cart's shipping address."),
      ),
      billing_address_id: v.pipe(
        v.string(),
        v.description("The ID of the cart's billing address."),
      ),
      billing_address: v.union([CreateAddressSchema, UpdateAddressSchema]),
      shipping_address: v.union([CreateAddressSchema, UpdateAddressSchema]),
      metadata: v.pipe(
        v.object({}),
        v.description("The cart's metadata, ca hold custom key-value pairs."),
        v.metadata({
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }),
  ),
  v.description('The details to update in a cart.'),
)

export type UpdateCartData = v.InferOutput<typeof UpdateCartDataSchema>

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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
      example: { message: 'Entity with id 1 was not found', type: 'not_found' },
    },
  },
}
export const _400ErrorResponse = {
  description: 'Client Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: v.pipe(
        v.optional(v.string(), 'Unauthorized'),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
    },
  },
}
export const IncorrectCredentialsResponse = {
  description: 'User does not exist or incorrect credentials',
  content: {
    'text/plain': {
      schema: v.pipe(
        v.optional(v.string(), 'Unauthorized'),
        v.metadata({ examples: ['Unauthorized'] }),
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
