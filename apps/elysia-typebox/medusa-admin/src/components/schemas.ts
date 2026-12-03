import { t } from 'elysia'

export const AdminAddClaimItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: "The ID of the order's item." }),
            quantity: t.Number({
              title: 'quantity',
              description: "The quantity of the order's item to add to the claim.",
            }),
            reason: t.Optional(
              t.UnionEnum(['missing_item', 'wrong_item', 'production_failure', 'other'], {
                description: 'The reason the item is claimed.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ title: 'description', description: "The item's description." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: "A note that's only viewed by admin users.",
              }),
            ),
            metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
          },
          { description: "An item's details." },
        ),
        { description: "The item's details." },
      ),
    ),
  },
  { description: 'The details of the order items to add to the claim.' },
)

export const AdminAddClaimOutboundItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            quantity: t.Number({
              title: 'quantity',
              description: 'The quantity to send to the customer.',
            }),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
            metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
            variant_id: t.String({
              title: 'variant_id',
              description: 'The ID of the product variant to send to the customer.',
            }),
            unit_price: t.Optional(
              t.Number({ title: 'unit_price', description: "The item's unit price." }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: "The outbound item's details." },
      ),
    ),
  },
  { description: 'The details of the outbound items to add to the claim.' },
)

export const AdminAddDraftOrderItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            variant_id: t.Optional(
              t.String({
                title: 'variant_id',
                description: 'The ID of the variant to add to the draft order.',
              }),
            ),
            title: t.Optional(t.String({ title: 'title', description: "The item's title." })),
            unit_price: t.Optional(
              t.Number({ title: 'unit_price', description: "The item's unit price." }),
            ),
            compare_at_unit_price: t.Optional(
              t.Number({
                title: 'compare_at_unit_price',
                description: 'The original price of the item before a promotion or sale.',
              }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users about the item.',
              }),
            ),
            allow_backorder: t.Optional(
              t.Boolean({
                title: 'allow_backorder',
                description: "Whether the item can be purchased if it's out of stock.",
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The item's metadata, can hold custom key-value pairs.",
                },
              ),
            ),
          },
          { description: "The item's details" },
        ),
        { description: 'The items to add to the draft order.' },
      ),
    ),
  },
  { description: 'The details of the items to add to a draft order.' },
)

export const AdminAddDraftOrderPromotionsSchema = t.Object(
  {
    promo_codes: t.Array(t.String({ title: 'promo_codes', description: "A promotion's code." }), {
      description: 'The list promotion codes to add to the draft order.',
    }),
  },
  { description: 'The details of the promotions to add to a draft order.' },
)

export const AdminAddDraftOrderShippingMethodSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option that this method is created from.',
    }),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description:
          "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'A note viewed only by admin users about the shipping method.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the shipping method to add to a draft order.' },
)

export const AdminAddExchangeInboundItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: "The ID of the order's item." }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            description: t.Optional(
              t.String({ title: 'description', description: "The item's description." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
            reason_id: t.Optional(
              t.String({
                title: 'reason_id',
                description: 'The ID of the return reason to associate with the item.',
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The item's metadata, can hold custom key-value pairs.",
                },
              ),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The details of the inbound (return) items.' },
      ),
    ),
    location_id: t.Optional(
      t.String({
        title: 'location_id',
        description: 'The ID of the location to which outbound items are sent from.',
      }),
    ),
  },
  { description: 'The details of the inbound (return) items.' },
)

export const AdminAddExchangeOutboundItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            variant_id: t.String({
              title: 'variant_id',
              description: 'The ID of the associated product variant.',
            }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            unit_price: t.Optional(
              t.Number({ title: 'unit_price', description: "The item's unit price." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
            allow_backorder: t.Optional(
              t.Boolean({
                title: 'allow_backorder',
                description: "Whether the item can be added even if it's not in stock.",
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The item's metadata, can hold custom key-value pairs.",
                },
              ),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The details of outbound items.' },
      ),
    ),
  },
  { description: 'The details of outbound items.' },
)

export const AdminAddReturnItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The item's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "An item's details." },
)

export const AdminAddReturnItemsSchema = t.Object(
  { items: t.Array(AdminAddReturnItemSchema, { description: "The items' details." }) },
  { description: "The items' details." },
)

export const AdminAddReturnShippingSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: 'Set the price of the shipping method.' }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const AdminApiKeySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The api key's ID." }),
    token: t.String({ title: 'token', description: "The api key's token." }),
    redacted: t.String({
      example: 'sk_...123',
      title: 'redacted',
      description:
        "The redacted form of the API key's token. This is useful when showing portion of the token.",
    }),
    title: t.String({ title: 'title', description: "The api key's title." }),
    type: t.UnionEnum(['secret', 'publishable'], {
      description:
        "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
      default: undefined,
    }),
    last_used_at: t.Date({
      title: 'last_used_at',
      description: 'The date and time the API key was last used.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the API key, if available.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date and time the API key was created.',
    }),
    revoked_by: t.String({
      title: 'revoked_by',
      description: 'The ID of the user that revoked the API key, if available.',
    }),
    revoked_at: t.Date({
      title: 'revoked_at',
      description:
        'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
    }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the API key was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the API key was deleted.' }),
  },
  { description: "The API key's details." },
)

export const AdminApiKeyResponseSchema = t.Object(
  { api_key: AdminApiKeySchema },
  { description: "The API key's details." },
)

export const BasePromotionRuleValueSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The value's ID." }),
    value: t.Optional(t.String({ title: 'value', description: 'The value.' })),
  },
  { description: "The rule value's details." },
)

export const AdminPromotionRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The promotion rule's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The promotion rule's description." }),
    ),
    attribute: t.Optional(
      t.String({
        example: 'customer_group_id',
        title: 'attribute',
        description: "The promotion rule's attribute.",
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte'], {
        description: "The rule's operator.",
        default: undefined,
      }),
    ),
    values: t.Array(BasePromotionRuleValueSchema, {
      example: ['cusgroup_123'],
      description: "The rule's values.",
    }),
  },
  { description: "The promotion rule's details." },
)

export const AdminApplicationMethodSchema = t.Object(
  {
    promotion: t.Optional(t.Object({})),
    target_rules: t.Optional(
      t.Array(AdminPromotionRuleSchema, { description: "The application method's target rules." }),
    ),
    buy_rules: t.Optional(
      t.Array(AdminPromotionRuleSchema, { description: "The application method's buy rules." }),
    ),
    id: t.String({ title: 'id', description: "The application method's ID." }),
    type: t.Optional(
      t.UnionEnum(['fixed', 'percentage'], {
        description:
          "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
        default: undefined,
      }),
    ),
    target_type: t.Optional(
      t.UnionEnum(['items', 'shipping_methods', 'order'], {
        description:
          "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
        default: undefined,
      }),
    ),
    allocation: t.Optional(
      t.UnionEnum(['each', 'across'], {
        description:
          'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.Number({ title: 'value', description: 'The amount to be discounted.' })),
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description: "The application method's currency code.",
      }),
    ),
    max_quantity: t.Optional(
      t.Number({
        title: 'max_quantity',
        description:
          'The max quantity allowed in the cart for the associated promotion to be applied.',
      }),
    ),
    buy_rules_min_quantity: t.Optional(
      t.Number({
        title: 'buy_rules_min_quantity',
        description:
          'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
      }),
    ),
    apply_to_quantity: t.Optional(
      t.Number({
        title: 'apply_to_quantity',
        description:
          'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
      }),
    ),
    target_selection_strategy: t.Optional(
      t.UnionEnum(['most_expensive_first', 'cheapest_first'], {
        description: "The application method's target selection strategy.",
        default: undefined,
      }),
    ),
  },
  { description: "The application method's details." },
)

export const AdminAssignUserRolesSchema = t.Object(
  {
    assignments: t.Optional(
      t.Array(
        t.Object(
          {
            role_id: t.String({
              title: 'role_id',
              description: 'The ID of the role to assign to the user.',
            }),
            scope: t.Optional(
              t.String({
                title: 'scope',
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              }),
            ),
            scope_id: t.Optional(
              t.String({
                title: 'scope_id',
                description:
                  "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
              }),
            ),
          },
          { description: 'A role to assign to the user.' },
        ),
        { description: 'The roles to assign to the user.' },
      ),
    ),
  },
  { description: 'The RBAC roles to assign to a user.' },
)

export const AdminAuditLogRequestSchema = t.Object(
  {
    method: t.String({ title: 'method', description: 'The HTTP method, such as `POST`.' }),
    route: t.String({
      title: 'route',
      description: 'The route pattern, such as `/admin/orders/:id/cancel`.',
    }),
    path: t.String({ title: 'path', description: 'The request path without the query string.' }),
    status_code: t.Number({ title: 'status_code', description: 'The response status code.' }),
    request_id: t.String({
      title: 'request_id',
      description: 'The request ID, the same one that appears in the application logs.',
    }),
    ip_address: t.String({ title: 'ip_address', description: 'The client IP address.' }),
    user_agent: t.String({ title: 'user_agent', description: 'The client user agent.' }),
  },
  { description: 'The HTTP details of an audit log written for an API request.' },
)

export const AdminAuditLogSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The audit log's ID." }),
    started_at: t.String({
      title: 'started_at',
      description: 'When the action started, such as when the request arrived.',
    }),
    ended_at: t.String({
      title: 'ended_at',
      description: 'When the action ended, such as when the response was sent.',
    }),
    actor_type: t.String({
      title: 'actor_type',
      description: 'The type of actor that performed the action.',
    }),
    actor_id: t.String({
      title: 'actor_id',
      description: 'The ID of the user, API key, or customer that performed the action.',
    }),
    impersonator_id: t.String({
      title: 'impersonator_id',
      description:
        'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
    }),
    action: t.String({
      title: 'action',
      description:
        'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
    }),
    resource_type: t.String({
      title: 'resource_type',
      description: 'The type of resource acted on, such as `order`.',
    }),
    resource_id: t.String({
      title: 'resource_id',
      description:
        "The ID of the resource acted on. It's `null` when the action acts on several resources.",
    }),
    outcome: t.UnionEnum(['succeeded', 'denied', 'failed'], {
      description:
        'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
      default: undefined,
    }),
    request: AdminAuditLogRequestSchema,
    request_data: t.Object({}, { description: 'The request fields that the route chose to keep.' }),
    response_data: t.Object(
      {},
      { description: 'The response fields that the route chose to keep.' },
    ),
    metadata: t.Object({}, { description: 'Any other data attached to the audit log.' }),
  },
  {
    description: 'An audit log: one action, who performed it, on which resource, and how it ended.',
  },
)

export const AdminAuditLogDateRangeSchema = t.Object(
  {
    $gt: t.Optional(
      t.String({
        title: '$gt',
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $gte: t.Optional(
      t.String({
        title: '$gte',
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lt: t.Optional(
      t.String({
        title: '$lt',
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lte: t.Optional(
      t.String({
        title: '$lte',
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
  },
  { description: 'A date range filter, with dates as ISO 8601 strings.' },
)

export const AdminAuditLogResponseSchema = t.Object(
  { audit_log: AdminAuditLogSchema },
  { description: "The audit log's details." },
)

export const AdminAuthorizeOrderPaymentSessionSchema = t.Object(
  {
    payment_session_id: t.String({
      title: 'payment_session_id',
      description: "The payment session's ID.",
    }),
  },
  { description: 'The details for authorizing a payment session for an order.' },
)

export const AdminPaymentProviderSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment provider's ID." }),
    is_enabled: t.Boolean({
      title: 'is_enabled',
      description: 'Whether the payment provider is enabled.',
    }),
  },
  { description: "The payment provider's details." },
)

export const BaseCaptureSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment capture's ID." }),
    amount: t.Number({ title: 'amount', description: 'The captured amount.' }),
    created_at: t.Date({ title: 'created_at', description: 'The date the capture was created.' }),
    created_by: t.Optional(
      t.String({
        title: 'created_by',
        description: 'The ID of the user that captured the payment.',
      }),
    ),
    payment: t.Object({}),
  },
  { description: 'The details of a captured payment.' },
)

export const BaseRefundReasonSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The refund reason's ID." }),
    label: t.String({ title: 'label', description: "The refund reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The refund reason's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The refund reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the refund reason was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the refund reason was updated.',
    }),
    code: t.String({ title: 'code', description: "The refund reason's code." }),
  },
  { description: "The refund reason's details." },
)

export const BaseRefundSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The refund's ID." }),
    amount: t.Number({ title: 'amount', description: "The refund's amount." }),
    refund_reason_id: t.Optional(
      t.String({ title: 'refund_reason_id', description: 'The ID of the refund reason.' }),
    ),
    note: t.Optional(t.String({ title: 'note', description: 'More details about the refund.' })),
    created_at: t.Date({ title: 'created_at', description: 'The date the refund was created.' }),
    created_by: t.Optional(
      t.String({ title: 'created_by', description: 'The ID of the user that created the refund.' }),
    ),
    payment: t.Object({}),
    refund_reason: t.Optional(BaseRefundReasonSchema),
    idempotency_key: t.Optional(
      t.String({ title: 'idempotency_key', description: "The refund's idempotency key." }),
    ),
  },
  { description: "The refund's details." },
)

export const BasePaymentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment's ID." }),
    amount: t.Number({ title: 'amount', description: "The payment's amount." }),
    authorized_amount: t.Optional(
      t.Number({
        title: 'authorized_amount',
        description: 'The amount authorized of the payment.',
      }),
    ),
    currency_code: t.String({
      title: 'currency_code',
      description: "The payment's currency code.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the payment provider used to process this payment.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
          description: "The payment's data, useful for processing by the payment provider.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the payment was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the payment was updated.' }),
    ),
    captured_at: t.Optional(
      t.Date({ title: 'captured_at', description: 'The date the payment was captured.' }),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the payment was canceled.' }),
    ),
    captured_amount: t.Optional(
      t.Number({ title: 'captured_amount', description: 'The captured amount of the payment.' }),
    ),
    refunded_amount: t.Optional(
      t.Number({ title: 'captured_amount', description: 'The refunded amount of the payment.' }),
    ),
    captures: t.Optional(
      t.Array(BaseCaptureSchema, { description: 'The details of payment captures.' }),
    ),
    refunds: t.Optional(
      t.Array(BaseRefundSchema, { description: 'The details of payment refunds.' }),
    ),
    payment_collection: t.Optional(t.Object({})),
    payment_session: t.Optional(t.Object({})),
  },
  { description: "The payment's details." },
)

export const AdminPaymentSessionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment session's ID." }),
    amount: t.Number({ title: 'amount', description: "The payment session's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The payment session's currency code.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the payment provider processing this session.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
      },
    ),
    context: t.Optional(
      t.Object(
        {},
        {
          example: { customer: { id: 'cus_123' } },
          description: "The context around the payment, such as the customer's details.",
        },
      ),
    ),
    status: t.UnionEnum(
      ['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error'],
      { description: "The payment session's status.", default: undefined },
    ),
    authorized_at: t.Optional(
      t.Date({
        title: 'authorized_at',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: t.Optional(t.Object({})),
    payment: t.Optional(BasePaymentSchema),
  },
  { description: "The payment session's details." },
)

export const AdminRefundSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The refund's ID." }),
    amount: t.Number({ title: 'amount', description: "The refund's amount." }),
    refund_reason_id: t.Optional(
      t.String({ title: 'refund_reason_id', description: 'The ID of the refund reason.' }),
    ),
    note: t.Optional(t.String({ title: 'note', description: 'More details about the refund.' })),
    created_at: t.Date({ title: 'created_at', description: 'The date the refund was created.' }),
    created_by: t.Optional(
      t.String({ title: 'created_by', description: 'The ID of the user that created the refund.' }),
    ),
    payment: BasePaymentSchema,
    refund_reason: t.Optional(BaseRefundReasonSchema),
    idempotency_key: t.Optional(
      t.String({ title: 'idempotency_key', description: "The refund's idempotency key." }),
    ),
  },
  { description: "The refund's details." },
)

export const AdminPaymentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment's ID." }),
    amount: t.Number({ title: 'amount', description: "The payment's amount." }),
    authorized_amount: t.Optional(
      t.Number({
        title: 'authorized_amount',
        description: 'The amount authorized of the payment.',
      }),
    ),
    currency_code: t.String({
      title: 'currency_code',
      description: "The payment's currency code.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the payment provider used to process this payment.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
          description: "The payment's data, useful for processing by the payment provider.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the payment was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the payment was updated.' }),
    ),
    captured_at: t.Optional(
      t.Date({ title: 'captured_at', description: 'The date the payment was captured.' }),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the payment was canceled.' }),
    ),
    captured_amount: t.Optional(
      t.Number({ title: 'captured_amount', description: 'The captured amount of the payment.' }),
    ),
    refunded_amount: t.Optional(
      t.Number({ title: 'captured_amount', description: 'The refunded amount of the payment.' }),
    ),
    captures: t.Optional(
      t.Array(BaseCaptureSchema, { description: 'The details of payment captures.' }),
    ),
    refunds: t.Optional(
      t.Array(AdminRefundSchema, { description: 'The details of payment refunds.' }),
    ),
    payment_collection: t.Optional(t.Object({})),
    payment_session: t.Optional(AdminPaymentSessionSchema),
  },
  { description: "The payment's details." },
)

export const AdminPaymentCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment collection's ID." }),
    currency_code: t.String({
      title: 'currency_code',
      description: "The payment collection's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: 'The total amount to be paid.' }),
    authorized_amount: t.Optional(
      t.Number({
        title: 'authorized_amount',
        description: "The total authorized amount of the collection's payments.",
      }),
    ),
    captured_amount: t.Optional(
      t.Number({
        title: 'captured_amount',
        description: "The total captured amount of the collection's payments.",
      }),
    ),
    refunded_amount: t.Optional(
      t.Number({
        title: 'refunded_amount',
        description: "The total refunded amount of the collection's payments.",
      }),
    ),
    completed_at: t.Optional(
      t.Date({
        title: 'completed_at',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the payment collection was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the payment collection was updated.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The payment collection's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    status: t.UnionEnum(
      ['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized'],
      { description: "The payment collection's status.", default: undefined },
    ),
    payment_providers: t.Array(AdminPaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: t.Optional(
      t.Array(AdminPaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: t.Optional(
      t.Array(AdminPaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { description: "The payment collection's details." },
)

export const AdminOrderFulfillmentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment's ID." }),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: t.Date({ title: 'packed_at', description: 'The date the items were packed.' }),
    shipped_at: t.Date({ title: 'shipped_at', description: 'The date the items were shipped.' }),
    delivered_at: t.Date({
      title: 'delivered_at',
      description: 'The date the items were delivered.',
    }),
    canceled_at: t.Date({ title: 'canceled_at', description: 'The date the items were canceled.' }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      },
    ),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the fulfillment requires shipping.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the fulfillment.',
    }),
    marked_shipped_by: t.String({
      title: 'marked_shipped_by',
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { description: "The fulfillment's details." },
)

export const AdminSalesChannelSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The sales channel's ID." }),
    name: t.String({ title: 'name', description: "The sales channel's name." }),
    description: t.String({
      title: 'description',
      description: "The sales channel's description.",
    }),
    is_disabled: t.Boolean({
      title: 'is_disabled',
      description: 'Whether the sales channel is disabled.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The sales channel's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the sales channel was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the sales channel was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the sales channel was deleted.',
    }),
  },
  { description: "The sales channel's details." },
)

export const AdminCustomerGroupSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The customer group's ID." }),
    name: t.String({ title: 'name', description: "The customer group's name." }),
    customers: t.Array(t.Object({}), { description: "The customer group's customers." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The customer group's metadata, used to store custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: "The customer group's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The customer group's update date." }),
  },
  { description: "The customer group's details." },
)

export const AdminCustomerAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    address_name: t.String({ title: 'address_name', description: "The address's name." }),
    is_default_shipping: t.Boolean({
      title: 'is_default_shipping',
      description: 'Whether the address is the default shipping address.',
    }),
    is_default_billing: t.Boolean({
      title: 'is_default_billing',
      description: 'Whether the address is the default billing address.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that this address belongs to.',
    }),
    company: t.String({ title: 'company', description: "The customer's company." }),
    first_name: t.String({ title: 'first_name', description: "The customer's first name." }),
    last_name: t.String({ title: 'last_name', description: "The customer's last name." }),
    address_1: t.String({ title: 'address_1', description: "The address's first line." }),
    address_2: t.String({ title: 'address_2', description: "The address's second line." }),
    city: t.String({ title: 'city', description: "The address's city." }),
    country_code: t.String({
      example: 'us',
      title: 'country_code',
      description: "The address's country code.",
    }),
    province: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province',
      description: "The address's lower-case ISO 3166-2 province code.",
    }),
    postal_code: t.String({ title: 'postal_code', description: "The address's postal code." }),
    phone: t.String({ title: 'phone', description: "The address's phone." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, used to store custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: "The address's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The address's update date." }),
  },
  { description: "The customer's address." },
)

export const AdminCustomerSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The customer's ID." }),
    has_account: t.Boolean({
      title: 'has_account',
      description: 'Whether the customer is registered.',
    }),
    groups: t.Optional(
      t.Array(AdminCustomerGroupSchema, { description: "The customer's groups." }),
    ),
    email: t.String({ format: 'email', title: 'email', description: "The customer's email." }),
    default_billing_address_id: t.String({
      title: 'default_billing_address_id',
      description: 'The ID of the address used as the default billing address.',
    }),
    default_shipping_address_id: t.String({
      title: 'default_shipping_address_id',
      description: 'The ID of the address used as the default shipping address.',
    }),
    company_name: t.String({ title: 'company_name', description: "The customer's company name." }),
    first_name: t.String({ title: 'first_name', description: "The customer's first name." }),
    last_name: t.String({ title: 'last_name', description: "The customer's last name." }),
    addresses: t.Array(AdminCustomerAddressSchema, { description: "The customer's addresses." }),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    created_by: t.Optional(
      t.String({
        title: 'created_by',
        description: 'The ID of the user that created this customer, if available.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: "The customer's creation date." }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: "The customer's update date." }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: "The customer's deletion date." }),
    ),
  },
  { description: "The customer's details." },
)

export const AdminRegionCountrySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The country's ID." }),
    iso_2: t.Optional(
      t.String({ example: 'us', title: 'iso_2', description: "The country's iso 2." }),
    ),
    iso_3: t.Optional(
      t.String({ example: 'usa', title: 'iso_3', description: "The country's iso 3." }),
    ),
    num_code: t.Optional(
      t.String({ example: 840, title: 'num_code', description: "The country's num code." }),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The country's name." })),
    display_name: t.Optional(
      t.String({ title: 'display_name', description: "The country's display name." }),
    ),
  },
  { description: "The country's details." },
)

export const AdminOrderAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer this address belongs to.',
      }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    country: t.Optional(AdminRegionCountrySchema),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's lower-case ISO 3166-2 province code.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: 'An order address.' },
)

export const AdminPriceSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price's ID." }),
    title: t.String({ title: 'title', description: "The price's title." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The price's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    raw_amount: t.Object({}, { description: "The price's raw amount." }),
    min_quantity: t.Number({
      title: 'min_quantity',
      description:
        'The minimum quantity that must be available in the cart for the price to be applied.',
    }),
    max_quantity: t.Number({
      title: 'max_quantity',
      description:
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
    }),
    price_set_id: t.String({
      title: 'price_set_id',
      description: 'The ID of the associated price set.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the price was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the price was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the price was deleted.' }),
  },
  { description: "The price's details." },
)

export const AdminProductOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product option's ID." }),
    title: t.String({ title: 'title', description: "The product option's title." }),
    values: t.Optional(t.Array(t.Object({}), { description: "The product option's values." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product option's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the product option was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the product option was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the product option was deleted.' }),
    ),
    products: t.Optional(
      t.Array(t.Object({}), { description: 'The products that use the option.' }),
    ),
    is_exclusive: t.Boolean({
      title: 'is_exclusive',
      description: 'Whether the option is exclusive to a product.',
    }),
  },
  { description: "The product option's details." },
)

export const AdminProductOptionValueSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The value's ID." }),
    value: t.String({ title: 'value', description: 'The value.' }),
    option: t.Optional(AdminProductOptionSchema),
    option_id: t.Optional(
      t.String({ title: 'option_id', description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The value's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the value was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the value was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the value was deleted.' }),
    ),
    rank: t.Optional(
      t.Number({ title: 'rank', description: 'The rank of the value among other option values.' }),
    ),
  },
  { description: "The product option value's details." },
)

export const BaseCalculatedPriceSetSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The calculated price's ID." }),
    is_calculated_price_price_list: t.Optional(
      t.Boolean({
        title: 'is_calculated_price_price_list',
        description: 'Whether the calculated price belongs to a price list.',
      }),
    ),
    is_calculated_price_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_calculated_price_tax_inclusive',
        description: 'Whether the calculated price is tax inclusive.',
      }),
    ),
    calculated_amount: t.Number({
      title: 'calculated_amount',
      description:
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
    }),
    calculated_amount_with_tax: t.Optional(
      t.Number({
        title: 'calculated_amount_with_tax',
        description: "The calculated price's amount with taxes applied.",
      }),
    ),
    calculated_amount_without_tax: t.Optional(
      t.Number({
        title: 'calculated_amount_without_tax',
        description: "The calculated price's amount without taxes applied.",
      }),
    ),
    is_original_price_price_list: t.Optional(
      t.Boolean({
        title: 'is_original_price_price_list',
        description: 'Whether the original price belongs to a price list.',
      }),
    ),
    is_original_price_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_original_price_tax_inclusive',
        description: 'Whether the original price is tax inclusive.',
      }),
    ),
    original_amount: t.Number({
      title: 'original_amount',
      description:
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
    }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The calculated price's currency code.",
    }),
    calculated_price: t.Optional(t.Object({}, { description: "The calculated price's details." })),
    original_price: t.Optional(t.Object({}, { description: "The original price's details." })),
    original_amount_with_tax: t.Number({
      title: 'original_amount_with_tax',
      description: 'The amount of the original price with taxes applied.',
    }),
    original_amount_without_tax: t.Number({
      title: 'original_amount_without_tax',
      description: 'The amount of the original price without taxes.',
    }),
  },
  { description: "The calculated price's details." },
)

export const AdminInventoryLevelSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The location level's ID." }),
    created_at: t.Date({ title: 'created_at', description: "The location level's created at." }),
    updated_at: t.Date({ title: 'updated_at', description: "The location level's updated at." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The location level's deleted at." }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: "The location level's inventory item id.",
    }),
    location_id: t.String({
      title: 'location_id',
      description: "The location level's location id.",
    }),
    stocked_quantity: t.Number({
      title: 'stocked_quantity',
      description: "The location level's stocked quantity.",
    }),
    reserved_quantity: t.Number({
      title: 'reserved_quantity',
      description: "The location level's reserved quantity.",
    }),
    incoming_quantity: t.Number({
      title: 'incoming_quantity',
      description: "The location level's incoming quantity.",
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The location level's metadata.",
      },
    ),
    inventory_item: t.Optional(t.Object({})),
    available_quantity: t.Number({
      title: 'available_quantity',
      description: "The location level's available quantity.",
    }),
  },
  { description: "The location level's location levels." },
)

export const AdminInventoryItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The inventory item's ID." }),
    sku: t.Optional(t.String({ title: 'sku', description: "The inventory item's sku." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The inventory item's origin country." }),
    ),
    hs_code: t.Optional(
      t.String({ title: 'hs_code', description: "The inventory item's HS code." }),
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the inventory item requires shipping.',
    }),
    mid_code: t.Optional(
      t.String({ title: 'mid_code', description: "The inventory item's MID code." }),
    ),
    material: t.Optional(
      t.String({ title: 'material', description: "The inventory item's material." }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The inventory item's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The inventory item's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The inventory item's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The inventory item's width." })),
    title: t.Optional(t.String({ title: 'title', description: "The inventory item's title." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The inventory item's description." }),
    ),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: 'The thumbnail URL of the inventory item.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            'Custom key-value pairs, used to store additional information about the inventory item.',
        },
      ),
    ),
    location_levels: t.Optional(
      t.Array(AdminInventoryLevelSchema, { description: "The inventory item's location levels." }),
    ),
    stocked_quantity: t.Number({
      title: 'stocked_quantity',
      description: "The inventory item's stocked quantity.",
    }),
    reserved_quantity: t.Number({
      title: 'reserved_quantity',
      description: "The inventory item's reserved quantity.",
    }),
    unit_of_measure: t.Optional(
      t.String({
        example: 'kg',
        title: 'unit_of_measure',
        description: "The inventory's unit of measure.",
      }),
    ),
  },
  { description: "The inventory item's details." },
)

export const AdminProductVariantInventoryItemLinkSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the association.' }),
    variant_id: t.String({
      title: 'variant_id',
      description: "The associated product variant's ID.",
    }),
    variant: t.Optional(t.Object({})),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: "The associated inventory item's ID.",
    }),
    inventory: t.Optional(AdminInventoryItemSchema),
    required_quantity: t.Optional(
      t.Number({
        title: 'required_quantity',
        description: "The inventory item's required quantity.",
      }),
    ),
  },
  { description: 'An association between a product variant and an inventory item.' },
)

export const BaseProductImageSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The image's ID." }),
    url: t.String({ title: 'url', description: "The image's URL." }),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the image was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the image was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the image was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The image's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    rank: t.Number({ title: 'rank', description: "The image's rank among its sibling images." }),
  },
  { description: "The image's details." },
)

export const AdminTranslationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The translation's ID." }),
    reference_id: t.String({
      example: 'prod_123',
      title: 'reference_id',
      description:
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
    }),
    reference: t.String({
      example: 'product',
      title: 'reference',
      description: 'The resource that the translation belongs to.',
    }),
    locale_code: t.String({
      example: 'fr-FR',
      title: 'locale_code',
      description: "The translation's locale code in BCP 47 format.",
    }),
    translations: t.Object(
      {},
      {
        example: { title: 'Chaussures', description: 'Des chaussures élégantes.' },
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date that the translation was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date that the translation was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date that the translation was deleted.',
    }),
  },
  { description: "The translation's details." },
)

export const AdminProductVariantSchema = t.Object(
  {
    prices: t.Array(AdminPriceSchema, { description: "The variant's prices." }),
    id: t.String({ title: 'id', description: "The variant's ID." }),
    title: t.String({ title: 'title', description: "The variant's title." }),
    sku: t.String({ title: 'sku', description: "The variant's SKU." }),
    barcode: t.String({ title: 'barcode', description: "The variant's barcode." }),
    ean: t.String({ title: 'ean', description: "The variant's EAN code." }),
    upc: t.String({ title: 'upc', description: "The variant's UPC." }),
    allow_backorder: t.Boolean({
      title: 'allow_backorder',
      description: "Whether the variant can be ordered even if it's out of stock.",
    }),
    manage_inventory: t.Boolean({
      title: 'manage_inventory',
      description:
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
    }),
    inventory_quantity: t.Optional(
      t.Number({
        title: 'inventory_quantity',
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      }),
    ),
    hs_code: t.String({ title: 'hs_code', description: "The variant's HS code." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The variant's origin country.",
    }),
    mid_code: t.String({ title: 'mid_code', description: "The variant's MID code." }),
    material: t.String({ title: 'material', description: "The variant's material." }),
    weight: t.Number({ title: 'weight', description: "The variant's weight." }),
    length: t.Number({ title: 'length', description: "The variant's length." }),
    height: t.Number({ title: 'height', description: "The variant's height." }),
    width: t.Number({ title: 'width', description: "The variant's width." }),
    variant_rank: t.Optional(
      t.Number({
        title: 'variant_rank',
        description: "The variant's rank among its sibling variants.",
      }),
    ),
    options: t.Array(AdminProductOptionValueSchema, {
      description: "The variant's option values.",
    }),
    product: t.Optional(t.Object({})),
    product_id: t.Optional(
      t.String({
        title: 'product_id',
        description: 'The ID of the product that the variant belongs to.',
      }),
    ),
    calculated_price: t.Optional(BaseCalculatedPriceSetSchema),
    created_at: t.Date({ title: 'created_at', description: 'The date the variant was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the variant was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the variant was deleted.' }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The variant's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    inventory_items: t.Optional(
      t.Array(AdminProductVariantInventoryItemLinkSchema, {
        description: "The variant's inventory items.",
      }),
    ),
    images: t.Optional(t.Array(BaseProductImageSchema, { description: "The variant's images." })),
    thumbnail: t.String({ title: 'thumbnail', description: "The variant's thumbnail." }),
    translations: t.Optional(
      t.Array(AdminTranslationSchema, { description: "The variant's translations." }),
    ),
  },
  { description: "The product variant's details." },
)

export const BaseCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The collection's ID." }),
    title: t.String({ title: 'title', description: "The collection's title." }),
    handle: t.String({ title: 'handle', description: "The collection's handle." }),
    created_at: t.Date({ title: 'created_at', description: "The collection's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The collection's update date." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The collection's deletion date." }),
    products: t.Optional(t.Array(t.Object({}), { description: "The collection's products." })),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The collection's metadata, used to store custom key-value pairs.",
      },
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The collection's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The product collection's details." },
)

export const AdminProductCategorySchema = t.Object(
  {
    category_children: t.Array(t.Object({}), { description: "The category's children." }),
    parent_category: t.Object({}),
    products: t.Optional(t.Array(t.Object({}), { description: "The category's products." })),
    name: t.String({ title: 'name', description: "The category's name." }),
    description: t.String({ title: 'description', description: "The category's description." }),
    id: t.String({ title: 'id', description: "The category's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The category's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the category was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the category was updated.' }),
    handle: t.String({ title: 'handle', description: "The category's unique handle." }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the category was deleted.' }),
    is_active: t.Boolean({
      title: 'is_active',
      description:
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
    }),
    is_internal: t.Boolean({
      title: 'is_internal',
      description:
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
    }),
    rank: t.Number({ title: 'rank', description: "The category's rank among sibling categories." }),
    parent_category_id: t.String({
      title: 'parent_category_id',
      description: "The ID of the category's parent.",
    }),
  },
  { description: "The product category's details." },
)

export const BaseProductCategorySchema = t.Object(
  {
    category_children: t.Array(AdminProductCategorySchema, {
      description: "The category's children.",
    }),
    parent_category: AdminProductCategorySchema,
    products: t.Optional(t.Array(t.Object({}), { description: "The category's products." })),
    name: t.String({ title: 'name', description: "The category's name." }),
    description: t.String({ title: 'description', description: "The category's description." }),
    id: t.String({ title: 'id', description: "The category's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The category's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the category was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the category was updated.' }),
    handle: t.String({ title: 'handle', description: "The category's unique handle." }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the category was deleted.' }),
    is_active: t.Boolean({
      title: 'is_active',
      description:
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
    }),
    is_internal: t.Boolean({
      title: 'is_internal',
      description:
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
    }),
    rank: t.Number({ title: 'rank', description: "The category's rank among sibling categories." }),
    parent_category_id: t.String({
      title: 'parent_category_id',
      description: "The ID of the category's parent.",
    }),
  },
  { description: "The product category's details." },
)

export const BaseProductTypeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The type's ID." }),
    value: t.String({ title: 'value', description: "The type's value." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the type was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the type was updated.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the type was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The type's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The type's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The product type's details." },
)

export const BaseProductTagSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tag's ID." }),
    value: t.String({ title: 'value', description: "The tag's value." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the tag was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tag was updated.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the tag was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tag's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The tag's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The product tag's details." },
)

export const BaseProductOptionValueSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The value's ID." }),
    value: t.String({ title: 'value', description: 'The value.' }),
    option: t.Optional(t.Object({})),
    option_id: t.Optional(
      t.String({ title: 'option_id', description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The value's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the value was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the value was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the value was deleted.' }),
    ),
    rank: t.Optional(
      t.Number({ title: 'rank', description: 'The rank of the value among other option values.' }),
    ),
  },
  { description: "The product option value's details." },
)

export const BaseProductOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product option's ID." }),
    title: t.String({ title: 'title', description: "The product option's title." }),
    values: t.Optional(
      t.Array(BaseProductOptionValueSchema, { description: "The product option's values." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product option's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the product option was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the product option was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the product option was deleted.' }),
    ),
    is_exclusive: t.Boolean({
      title: 'is_exclusive',
      description: 'Whether the option is exclusive to a product.',
    }),
    products: t.Optional(
      t.Array(t.Object({}), { description: 'The products that use the option.' }),
    ),
  },
  { description: "The product option's details." },
)

export const BaseProductSchema = t.Object(
  {
    collection: t.Optional(BaseCollectionSchema),
    categories: t.Optional(
      t.Array(BaseProductCategorySchema, { description: "The product's categories." }),
    ),
    variants: t.Array(t.Object({}), { description: "The product's variants." }),
    type: t.Optional(BaseProductTypeSchema),
    tags: t.Optional(t.Array(BaseProductTagSchema, { description: "The product's tags." })),
    length: t.Number({ title: 'length', description: "The product's length." }),
    title: t.String({ title: 'title', description: "The product's title." }),
    status: t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
      description: "The product's status.",
      default: undefined,
    }),
    options: t.Array(BaseProductOptionSchema, { description: "The product's options." }),
    description: t.String({ title: 'description', description: "The product's description." }),
    id: t.String({ title: 'id', description: "The product's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the product was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the product was updated.' }),
    handle: t.String({ title: 'handle', description: "The product's unique handle." }),
    subtitle: t.String({ title: 'subtitle', description: "The product's subtitle." }),
    is_giftcard: t.Boolean({
      title: 'is_giftcard',
      description: 'Whether the product is a gift card.',
    }),
    thumbnail: t.String({ title: 'thumbnail', description: "The product's thumbnail." }),
    width: t.Number({ title: 'width', description: "The product's width." }),
    weight: t.Number({ title: 'weight', description: "The product's weight." }),
    height: t.Number({ title: 'height', description: "The product's height." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The product's origin country.",
    }),
    hs_code: t.String({ title: 'hs_code', description: "The product's HS code." }),
    mid_code: t.String({ title: 'mid_code', description: "The product's MID code." }),
    material: t.String({ title: 'material', description: "The product's material." }),
    collection_id: t.String({
      title: 'collection_id',
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: t.String({ title: 'type_id', description: "The ID of the product's type." }),
    images: t.Array(BaseProductImageSchema, { description: "The product's images." }),
    discountable: t.Boolean({
      title: 'discountable',
      description: 'Whether discounts can be applied on the product.',
    }),
    external_id: t.String({
      title: 'external_id',
      description: 'The ID of a product in an external system, such as an ERP or CMS.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the product was deleted.' }),
  },
  { description: "The product's details." },
)

export const AdminCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The collection's ID." }),
    title: t.String({ title: 'title', description: "The collection's title." }),
    handle: t.String({ title: 'handle', description: "The collection's handle." }),
    created_at: t.Date({ title: 'created_at', description: "The collection's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The collection's update date." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The collection's deletion date." }),
    products: t.Optional(t.Array(BaseProductSchema, { description: "The collection's products." })),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The collection's metadata, used to store custom key-value pairs.",
      },
    ),
    translations: t.Optional(
      t.Array(AdminTranslationSchema, { description: "The collection's translations." }),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description:
          "The collection's external ID, which can be used to link the collection to an external system or database.",
      }),
    ),
  },
  { description: "The product collection's details." },
)

export const AdminProductTypeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The type's ID." }),
    value: t.String({ title: 'value', description: "The type's value." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the type was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the type was updated.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the type was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The type's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    translations: t.Optional(
      t.Array(AdminTranslationSchema, { description: "The type's translations." }),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The type's external ID used for integration with third-party systems.",
      }),
    ),
  },
  { description: "The product type's details." },
)

export const AdminProductTagSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tag's ID." }),
    value: t.String({ title: 'value', description: "The tag's value." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the tag was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tag was updated.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the tag was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tag's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    translations: t.Optional(
      t.Array(AdminTranslationSchema, { description: "The tag's translations." }),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The tag's external ID used for integration with third-party systems.",
      }),
    ),
  },
  { description: "The product tag's details." },
)

export const AdminProductImageSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The image's ID." }),
    url: t.String({ title: 'url', description: "The image's URL." }),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the image was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the image was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the image was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The image's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    rank: t.Number({ title: 'rank', description: "The image's rank among sibling images." }),
    product: t.Optional(t.Object({})),
    variants: t.Optional(
      t.Array(t.Object({}), { description: 'The variants associated with the image.' }),
    ),
  },
  { description: "The image's details." },
)

export const AdminShippingProfileSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping profile's ID." }),
    name: t.String({ title: 'name', description: "The shipping profile's name." }),
    type: t.String({ title: 'type', description: "The shipping profile's type." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping profile's metadata, holds custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping profile was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping profile was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the shipping profile was deleted.',
    }),
  },
  { description: "The shipping profile's details.." },
)

export const AdminProductSchema = t.Object(
  {
    collection: t.Optional(AdminCollectionSchema),
    categories: t.Optional(
      t.Array(AdminProductCategorySchema, { description: "The product's categories." }),
    ),
    sales_channels: t.Optional(
      t.Array(AdminSalesChannelSchema, {
        description: 'The sales channels that the product is available in.',
      }),
    ),
    variants: t.Array(AdminProductVariantSchema, { description: "The product's variants." }),
    type: AdminProductTypeSchema,
    tags: t.Optional(t.Array(AdminProductTagSchema, { description: "The product's tags." })),
    length: t.Number({ title: 'length', description: "The product's length." }),
    title: t.String({ title: 'title', description: "The product's title." }),
    status: t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
      description: "The product's status.",
      default: undefined,
    }),
    options: t.Array(AdminProductOptionSchema, { description: "The product's options." }),
    description: t.String({ title: 'description', description: "The product's description." }),
    id: t.String({ title: 'id', description: "The product's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the product was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the product was updated.' }),
    handle: t.String({ title: 'handle', description: "The product's unique handle." }),
    subtitle: t.String({ title: 'subtitle', description: "The product's subtitle." }),
    is_giftcard: t.Boolean({
      title: 'is_giftcard',
      description: 'Whether the product is a gift card.',
    }),
    thumbnail: t.String({ title: 'thumbnail', description: "The product's thumbnail." }),
    width: t.Number({ title: 'width', description: "The product's width." }),
    weight: t.Number({ title: 'weight', description: "The product's weight." }),
    height: t.Number({ title: 'height', description: "The product's height." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The product's origin country.",
    }),
    hs_code: t.String({ title: 'hs_code', description: "The product's HS code." }),
    mid_code: t.String({ title: 'mid_code', description: "The product's MID code." }),
    material: t.String({ title: 'material', description: "The product's material." }),
    collection_id: t.String({
      title: 'collection_id',
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: t.String({ title: 'type_id', description: "The ID of the product's type." }),
    images: t.Array(AdminProductImageSchema, { description: "The product's images." }),
    discountable: t.Boolean({
      title: 'discountable',
      description: 'Whether discounts can be applied on the product.',
    }),
    external_id: t.String({
      title: 'external_id',
      description: 'The ID of a product in an external system, such as an ERP or CMS.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the product was deleted.' }),
    shipping_profile: t.Optional(AdminShippingProfileSchema),
    translations: t.Optional(
      t.Array(AdminTranslationSchema, { description: "The product's translations." }),
    ),
  },
  { description: "The product's details." },
)

export const BaseOrderLineItemTaxLineSchema = t.Object(
  {
    item: t.Object({}),
    item_id: t.String({ title: 'item_id', description: 'The ID of the associated line item.' }),
    total: t.Number({ title: 'total', description: "The tax line's total including promotions." }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The tax line's subtotal excluding promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The rate to charge.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider used to calculate the tax line.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
  },
  { description: "The tax line's tax lines." },
)

export const BaseOrderLineItemAdjustmentSchema = t.Object(
  {
    item: t.Object({}),
    item_id: t.String({
      title: 'item_id',
      description: 'The ID of the item this adjustment applies to.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({
        title: 'promotion_id',
        description: "The ID of the promotion that this applies on the order's item.",
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
  },
  { description: "The adjustment's details." },
)

export const AdminOrderLineItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    subtitle: t.String({ title: 'subtitle', description: "The item's subtitle." }),
    thumbnail: t.String({ title: 'thumbnail', description: "The URL of the item's thumbnail." }),
    variant: t.Optional(AdminProductVariantSchema),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the associated variant.' }),
    product: t.Optional(AdminProductSchema),
    product_id: t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
    product_title: t.String({ title: 'product_title', description: "The item's product title." }),
    product_description: t.String({
      title: 'product_description',
      description: "The item's product description.",
    }),
    product_subtitle: t.String({
      title: 'product_subtitle',
      description: "The item's product subtitle.",
    }),
    product_type: t.String({ title: 'product_type', description: "The item's product type." }),
    product_collection: t.String({
      title: 'product_collection',
      description: "The ID of the collection the item's product belongs to.",
    }),
    product_handle: t.String({
      title: 'product_handle',
      description: "The item's product handle.",
    }),
    variant_sku: t.String({ title: 'variant_sku', description: "The item's variant SKU." }),
    variant_barcode: t.String({
      title: 'variant_barcode',
      description: "The item's variant barcode.",
    }),
    variant_title: t.String({ title: 'variant_title', description: "The item's variant title." }),
    variant_option_values: t.Object(
      {},
      { example: { Color: 'Blue' }, description: "The values of the item variant's options." },
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the item requires shipping.',
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: 'Whether the item is discountable.',
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: 'Whether the item is tax inclusive.',
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    unit_price: t.Number({ title: 'unit_price', description: "The item's unit price." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    tax_lines: t.Optional(
      t.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: t.Optional(
      t.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: t.Object({}),
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The item's metadata, can hold custom key-value pairs.",
      },
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The item's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: 'The total taxes of the item, excluding promotions.',
    }),
    item_total: t.Number({
      title: 'item_total',
      description: 'The total taxes of the item, including promotions.',
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: 'The total taxes of the item, including promotions.',
    }),
    total: t.Number({
      title: 'total',
      description: "The item's total, including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The item's subtotal excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: 'The tax total of the item including promotions.',
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discount amount of the item.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The total taxes applied on the discounted amount.',
    }),
    refundable_total: t.Number({
      title: 'refundable_total',
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: t.Number({
      title: 'refundable_total_per_unit',
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    product_type_id: t.String({
      title: 'product_type_id',
      description: "The ID of the associated product's type.",
    }),
  },
  { description: "The item's details." },
)

export const BaseOrderShippingMethodTaxLineSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method this tax line belongs to.',
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The rate to charge.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider handling the tax calculation.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
  },
  { description: "The tax line's details." },
)

export const BaseOrderShippingMethodAdjustmentSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method this adjustment applies on.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({
        title: 'promotion_id',
        description: 'The ID of the promotion applied by this adjustment.',
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
  },
  { description: "The adjustment's adjustments." },
)

export const BaseOrderShippingDetailSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the new changes to the shipping method.' }),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method.',
    }),
    shipping_method: t.Object({}),
    claim_id: t.Optional(
      t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    ),
    exchange_id: t.Optional(
      t.String({ title: 'exchange_id', description: 'The ID of the associated exchange.' }),
    ),
    return_id: t.Optional(
      t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method change was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method change was updated.',
    }),
  },
  { description: 'Details of changes to a shipping method.' },
)

export const AdminOrderShippingMethodSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping method's metadata, can hold custom key-value pairs.",
      },
    ),
    tax_lines: t.Optional(
      t.Array(BaseOrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: t.Optional(
      t.Array(BaseOrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The taxes applied on the discount amount.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
    detail: t.Optional(BaseOrderShippingDetailSchema),
  },
  { description: "The shipping method's details." },
)

export const BaseOrderTransactionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The transaction's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this transaction belongs to.',
    }),
    amount: t.Number({ title: 'amount', description: "The transaction's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The transaction's currency code.",
    }),
    reference: t.UnionEnum(['capture', 'refund'], {
      title: 'reference',
      description:
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      default: undefined,
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the referenced record in the referenced table.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The transaction's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date that the transaction was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date that the transaction was updated.',
    }),
  },
  { description: "An order transaction's details." },
)

export const BaseOrderSummarySchema = t.Object(
  {
    paid_total: t.Number({ title: 'paid_total', description: 'The total amount paid.' }),
    refunded_total: t.Number({
      title: 'refunded_total',
      description: 'The total amount refunded.',
    }),
    pending_difference: t.Number({
      title: 'pending_difference',
      description:
        'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
    }),
    current_order_total: t.Number({
      title: 'current_order_total',
      description: "The order's current total, could be the total after a change in the order.",
    }),
    original_order_total: t.Number({
      title: 'original_order_total',
      description: "The order's original total.",
    }),
    transaction_total: t.Number({
      title: 'transaction_total',
      description: 'The total of the transactions made on the order.',
    }),
    accounting_total: t.Number({
      title: 'accounting_total',
      description: "The order's total without the credit-line total.",
    }),
  },
  { description: "The order's summary details." },
)

export const AdminRegionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The region's ID." }),
    name: t.String({ title: 'name', description: "The region's name." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The region's currency code.",
    }),
    automatic_taxes: t.Optional(
      t.Boolean({
        title: 'automatic_taxes',
        description: 'Whether taxes are applied automatically during checkout.',
      }),
    ),
    countries: t.Optional(
      t.Array(AdminRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: t.Optional(
      t.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The region's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the region was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the region was updated.' }),
    ),
  },
  { description: "The region's details." },
)

export const OrderCreditLineSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The credit line's ID." }),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    order: t.Object({}),
    reference: t.String({
      title: 'reference',
      description: 'The table that this credit line references. For example, `payment_collection`.',
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the record in the referenced table. For example, `paycol_123`.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The credit line's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the credit line was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the credit line was updated.',
    }),
    amount: t.Number({ title: 'amount', description: "The credit line's amount." }),
  },
  { description: "The credit line's details." },
)

export const AdminOrderSchema = t.Object(
  {
    payment_collections: t.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    fulfillments: t.Optional(
      t.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    sales_channel: t.Optional(AdminSalesChannelSchema),
    customer: t.Optional(AdminCustomerSchema),
    shipping_address: t.Optional(AdminOrderAddressSchema),
    billing_address: t.Optional(AdminOrderAddressSchema),
    id: t.String({ title: 'id', description: "The order's ID." }),
    version: t.Number({ title: 'version', description: "The order's version." }),
    region_id: t.String({
      title: 'region_id',
      description: 'The ID of the region associated with the order.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that placed the order.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel the order is placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: t.String({ title: 'currency_code', description: "The order's currency code." }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The order's display ID." }),
    ),
    items: t.Array(AdminOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: t.Array(AdminOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The order's payment status.", default: undefined },
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The order's fulfillment status.", default: undefined },
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The order's tax total, excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The order's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The order's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The order's discount or promotions total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The tax total of the order's gift card.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The tax total of the order's shipping.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    status: t.String({ title: 'status', description: "The order's status." }),
    region: t.Optional(AdminRegionSchema),
    credit_lines: t.Optional(
      t.Array(OrderCreditLineSchema, { description: "The order's credit lines." }),
    ),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description: "The order's credit line total.",
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the order.',
      }),
    ),
  },
  { description: "The order's details." },
)

export const AdminAuthorizeOrderPaymentSessionResponseSchema = t.Object(
  {
    order: AdminOrderSchema,
    is_authorized: t.Boolean({
      title: 'is_authorized',
      description: 'Whether the payment session was successfully authorized.',
    }),
  },
  { description: 'The details of the response after authorizing a payment session for an order.' },
)

export const AdminBatchCreateInventoryItemLocationLevelsSchema = t.Object(
  {
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the associated location.',
    }),
    stocked_quantity: t.Optional(
      t.Number({
        title: 'stocked_quantity',
        description: "The inventory level's stocked quantity.",
      }),
    ),
    incoming_quantity: t.Optional(
      t.Number({
        title: 'incoming_quantity',
        description: "The inventory level's incoming quantity.",
      }),
    ),
  },
  { description: "The inventory level's details." },
)

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = t.Object(
  {
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the associated stock location.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the associated inventory item.',
    }),
    stocked_quantity: t.Optional(
      t.Number({ title: 'stocked_quantity', description: 'The stocked quantity.' }),
    ),
    incoming_quantity: t.Optional(
      t.Number({
        title: 'incoming_quantity',
        description: 'The incoming quantity to be added to stock.',
      }),
    ),
  },
  { description: 'The details of an inventory level to create.' },
)

export const AdminBatchCreateVariantInventoryItemSchema = t.Object(
  {
    required_quantity: t.Number({
      title: 'required_quantity',
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the inventory item to associate the variant with.',
    }),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the variant.' }),
  },
  { description: 'The associations to create between a product variant and an inventory item.' },
)

export const AdminBatchDeleteVariantInventoryItemSchema = t.Object(
  {
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the inventory item associated with the variant.',
    }),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the variant.' }),
  },
  { description: "Delete a product variant's association with an inventory item." },
)

export const AdminBatchImageVariantRequestSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.String({ title: 'add', description: 'The ID of the variant to add.' }), {
        description: 'The IDs of product variants to add the image to.',
      }),
    ),
    remove: t.Optional(
      t.Array(t.String({ title: 'remove', description: 'The ID of the variant to remove.' }), {
        description: 'The IDs of product variants to remove the image from.',
      }),
    ),
  },
  { description: 'Details of the associations between variants and a product image to manage.' },
)

export const AdminBatchImageVariantResponseSchema = t.Object(
  {
    added: t.Array(t.String({ title: 'added', description: 'The ID of the variant added.' }), {
      description: 'The IDs of product variants added the image to.',
    }),
    removed: t.Array(
      t.String({ title: 'removed', description: 'The ID of the variant removed.' }),
      { description: 'The IDs of product variants removed the image from.' },
    ),
  },
  { description: 'Result of managing the associations between variants and a product image.' },
)

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = t.Object(
  {
    stocked_quantity: t.Optional(
      t.Number({
        title: 'stocked_quantity',
        description: "The inventory level's stocked quantity.",
      }),
    ),
    incoming_quantity: t.Optional(
      t.Number({
        title: 'incoming_quantity',
        description: "The inventory level's incoming quantity.",
      }),
    ),
    location_id: t.String({
      title: 'location_id',
      description: "The associated stock location's ID.",
    }),
    id: t.Optional(t.String({ title: 'id', description: 'The ID of the location level.' })),
  },
  { description: "The inventory level's details." },
)

export const AdminBatchInventoryItemLocationLevelsSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminBatchCreateInventoryItemLocationLevelsSchema, {
        description: 'The inventory levels to create.',
      }),
    ),
    update: t.Optional(
      t.Array(AdminBatchUpdateInventoryItemLocationLevelsSchema, {
        description: 'The inventory levels to update.',
      }),
    ),
    delete: t.Optional(
      t.Array(
        t.String({ title: 'delete', description: 'The ID of the inventory level to delete.' }),
        { description: 'The inventory levels to delete.' },
      ),
    ),
    force: t.Optional(
      t.Boolean({
        title: 'force',
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      }),
    ),
  },
  { description: 'The inventory levels to create, update, or delete.' },
)

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = t.Object(
  {
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the associated stock location.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the associated inventory item.',
    }),
    stocked_quantity: t.Optional(
      t.Number({ title: 'stocked_quantity', description: 'The stocked quantity.' }),
    ),
    incoming_quantity: t.Optional(
      t.Number({
        title: 'incoming_quantity',
        description: 'The incoming quantity to be added to stock.',
      }),
    ),
    id: t.Optional(t.String({ title: 'id', description: "The update's ID." })),
  },
  { description: 'The details of an inventory level to update.' },
)

export const AdminBatchInventoryItemsLocationLevelsSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminBatchCreateInventoryItemsLocationLevelsSchema, {
        description: 'The inventory levels to create.',
      }),
    ),
    update: t.Optional(
      t.Array(AdminBatchUpdateInventoryItemsLocationLevelsSchema, {
        description: 'The inventory levels to update.',
      }),
    ),
    delete: t.Optional(
      t.Array(
        t.String({ title: 'delete', description: 'The ID of the inventory level to delete.' }),
        { description: 'The IDs of the inventory levels to delete.' },
      ),
    ),
    force: t.Optional(
      t.Boolean({
        title: 'force',
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      }),
    ),
  },
  { description: 'The inventory levels to manage.' },
)

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = t.Object(
  {
    created: t.Optional(
      t.Array(AdminInventoryLevelSchema, { description: 'The created inventory levels.' }),
    ),
    updated: t.Optional(
      t.Array(AdminInventoryLevelSchema, { description: 'The updated inventory levels.' }),
    ),
    deleted: t.Optional(
      t.Array(t.String({ title: 'deleted', description: 'The ID of a deleted inventory level.' }), {
        description: 'The IDs of deleted inventory levels.',
      }),
    ),
  },
  { description: 'The result of managing inventory levels.' },
)

export const AdminBatchLinkSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.String({ title: 'add', description: "The entity's ID." }), {
        description: 'The IDs of an entity to add to the other.',
      }),
    ),
    remove: t.Optional(
      t.Array(t.String({ title: 'remove', description: "The entity's ID." }), {
        description: 'The IDs of an entity to remove from the other.',
      }),
    ),
  },
  { description: 'A batch operation to manage the associations between two entities.' },
)

export const AdminCreateProductOptionSchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The product option's title." }),
    values: t.Array(
      t.String({ example: 'Red', title: 'values', description: 'An option value.' }),
      { description: "The product option's values." },
    ),
    ranks: t.Optional(
      t.Object(
        {},
        {
          example: { Small: 1, Medium: 2, Large: 3 },
          description:
            "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
        },
      ),
    ),
    is_exclusive: t.Optional(
      t.Boolean({
        title: 'is_exclusive',
        description: 'Whether the option is exclusive to the product.',
      }),
    ),
  },
  { description: "The product option's details." },
)

export const AdminCreateProductVariantPriceSchema = t.Object(
  {
    currency_code: t.String({ title: 'currency_code', description: "The price's currency code." }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    min_quantity: t.Optional(
      t.Number({
        title: 'min_quantity',
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      }),
    ),
    max_quantity: t.Optional(
      t.Number({
        title: 'max_quantity',
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      }),
    ),
    rules: t.Optional(
      t.Object({}, { example: { region_id: 'reg_123' }, description: "The price's rules." }),
    ),
  },
  { description: "The details of a variant's price." },
)

export const AdminCreateProductVariantInventoryKitSchema = t.Object(
  {
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: "The inventory item's ID.",
    }),
    required_quantity: t.Number({
      title: 'required_quantity',
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
  },
  { description: "The details of a variant's inventory item." },
)

export const AdminCreateProductVariantSchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The variant's title." }),
    sku: t.Optional(t.String({ title: 'sku', description: "The variant's SKU." })),
    ean: t.Optional(t.String({ title: 'ean', description: "The variant's EAN." })),
    upc: t.Optional(t.String({ title: 'upc', description: "The variant's UPC." })),
    barcode: t.Optional(t.String({ title: 'barcode', description: "The variant's barcode." })),
    hs_code: t.Optional(t.String({ title: 'hs_code', description: "The variant's HS code." })),
    mid_code: t.Optional(t.String({ title: 'mid_code', description: "The variant's MID code." })),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description: "Whether it's allowed to order this variant when it's out of stock.",
      }),
    ),
    manage_inventory: t.Optional(
      t.Boolean({
        title: 'manage_inventory',
        description:
          "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: t.Optional(
      t.Number({
        title: 'variant_rank',
        description: 'The sorting order of the variant among other variants in the product.',
      }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The variant's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The variant's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The variant's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The variant's width." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The variant's origin country." }),
    ),
    material: t.Optional(t.String({ title: 'material', description: "The variant's material." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The variant's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    prices: t.Array(AdminCreateProductVariantPriceSchema, { description: "The variant's prices." }),
    options: t.Optional(
      t.Object(
        {},
        {
          example: { Color: 'Black' },
          description:
            "The variant's options, where the key is an option's name, and the value is the option's value.",
        },
      ),
    ),
    inventory_items: t.Optional(
      t.Array(AdminCreateProductVariantInventoryKitSchema, {
        description: "The variant's inventory items to create.",
      }),
    ),
  },
  { description: "The product variant's details." },
)

export const AdminCreateProductSchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The product's title." }),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The product's subtitle." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The product's description." }),
    ),
    is_giftcard: t.Optional(
      t.Boolean({ title: 'is_giftcard', description: 'Whether the product is a gift card.' }),
    ),
    discountable: t.Optional(
      t.Boolean({ title: 'discountable', description: 'Whether the product is discountable.' }),
    ),
    images: t.Optional(
      t.Array(
        t.Object(
          { url: t.String({ title: 'url', description: "The image's URL." }) },
          { description: "A product's image details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The URL of the product's thumbnail." }),
    ),
    handle: t.Optional(t.String({ title: 'handle', description: "The product's handle." })),
    status: t.Optional(
      t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
        description: "The product's status.",
        default: undefined,
      }),
    ),
    type_id: t.Optional(
      t.String({ title: 'type_id', description: 'The ID of the type the product belongs to.' }),
    ),
    collection_id: t.Optional(
      t.String({
        title: 'collection_id',
        description: 'The ID of the collection the product belongs to.',
      }),
    ),
    categories: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The category's ID." }) },
          { description: "A category's details." },
        ),
        { description: 'The categories the product belongs to.' },
      ),
    ),
    tags: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The tag's ID." }) },
          { description: "A tag's details." },
        ),
        { description: "The product's tags." },
      ),
    ),
    options: t.Optional(
      t.Array(
        t.Union(
          [
            AdminCreateProductOptionSchema,
            t.Object(
              {
                id: t.String({ title: 'id', description: "The option's ID." }),
                value_ids: t.Optional(
                  t.Array(t.String({ title: 'value_ids', description: "The value's ID." }), {
                    description:
                      'The IDs of the option values to associate with the product. This is useful to associate specific values from a global option.',
                  }),
                ),
              },
              { description: 'Existing global options to associate with the product.' },
            ),
          ],
          { description: "The product option's details." },
        ),
        { description: "The product's options." },
      ),
    ),
    variants: t.Optional(
      t.Array(AdminCreateProductVariantSchema, { description: "The product's variants." }),
    ),
    sales_channels: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The sales channel's ID." }) },
          { description: "A sales channel's details." },
        ),
        { description: 'The sales channels the product is available in.' },
      ),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The product's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The product's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The product's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The product's width." })),
    hs_code: t.Optional(t.String({ title: 'hs_code', description: "The product's HS code." })),
    mid_code: t.Optional(t.String({ title: 'mid_code', description: "The product's MID code." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The product's origin country." }),
    ),
    material: t.Optional(t.String({ title: 'material', description: "The product's material." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product in an external or third-party system.',
      }),
    ),
    shipping_profile_id: t.Optional(
      t.String({
        title: 'shipping_profile_id',
        description: "The ID of the product's shipping profile.",
      }),
    ),
  },
  { description: "The product's details." },
)

export const AdminUpdateProductVariantSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The product variant's title." })),
    sku: t.Optional(t.String({ title: 'sku', description: "The product variant's SKU." })),
    ean: t.Optional(t.String({ title: 'ean', description: "The product variant's EAN." })),
    upc: t.Optional(t.String({ title: 'upc', description: "The product variant's UPC." })),
    barcode: t.Optional(
      t.String({ title: 'barcode', description: "The product variant's barcode." }),
    ),
    hs_code: t.Optional(
      t.String({ title: 'hs_code', description: "The product variant's HS code." }),
    ),
    mid_code: t.Optional(
      t.String({ title: 'mid_code', description: "The product variant's MID code." }),
    ),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description: "Whether customers can order the variant even if it's not in stock.",
      }),
    ),
    manage_inventory: t.Optional(
      t.Boolean({
        title: 'manage_inventory',
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: t.Optional(
      t.Number({
        title: 'variant_rank',
        description: "The product variant's rank among its siblings.",
      }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The product variant's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The product variant's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The product variant's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The product variant's width." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The product variant's origin country." }),
    ),
    material: t.Optional(
      t.String({ title: 'material', description: "The product variant's material." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product variant's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    prices: t.Optional(
      t.Array(AdminCreateProductVariantPriceSchema, {
        description: "The product variant's prices.",
      }),
    ),
    options: t.Optional(t.Object({}, { description: "The product variant's options." })),
  },
  { description: 'The properties to update of a product variant.' },
)

export const AdminBatchUpdateProductSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The product's title." })),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The product's subtitle." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The product's description." }),
    ),
    is_giftcard: t.Optional(
      t.Boolean({ title: 'is_giftcard', description: 'Whether the product is a gift card.' }),
    ),
    discountable: t.Optional(
      t.Boolean({
        title: 'discountable',
        description: 'Whether discounts can be applied on the product.',
      }),
    ),
    images: t.Optional(
      t.Array(
        t.Object(
          {
            url: t.String({ title: 'url', description: "The image's URL." }),
            id: t.Optional(t.String({ title: 'id', description: "The image's ID." })),
          },
          { description: "The image's details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The product's thumbnail URL." }),
    ),
    handle: t.Optional(t.String({ title: 'handle', description: "The product's unique handle." })),
    status: t.Optional(
      t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
        description: "The product's status.",
        default: undefined,
      }),
    ),
    type_id: t.Optional(
      t.String({ title: 'type_id', description: "The ID of the product's type." }),
    ),
    collection_id: t.Optional(
      t.String({ title: 'collection_id', description: "The ID of the product's collection." }),
    ),
    categories: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The category's ID." }) },
          { description: "The product's category." },
        ),
        { description: "The product's categories." },
      ),
    ),
    tags: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The tag's ID." }) },
          { description: "The product's tag." },
        ),
        { description: "The product's tags." },
      ),
    ),
    variants: t.Optional(
      t.Array(t.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]), {
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      }),
    ),
    sales_channels: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The sales channel's ID." }) },
          { description: "The sales channel's details." },
        ),
        { description: 'The sales channels that the product is available in.' },
      ),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The product's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The product's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The product's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The product's width." })),
    hs_code: t.Optional(t.String({ title: 'hs_code', description: "The product's HS code." })),
    mid_code: t.Optional(t.String({ title: 'mid_code', description: "The product's MID code." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The product's origin country." }),
    ),
    material: t.Optional(t.String({ title: 'material', description: "The product's material." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product in an external or third-party system.',
      }),
    ),
    id: t.String({ title: 'id', description: "The product's ID." }),
    shipping_profile_id: t.Optional(
      t.String({
        title: 'shipping_profile_id',
        description: "The ID of the product's shipping profile.",
      }),
    ),
    option_ids: t.Optional(
      t.Array(t.String({ title: 'option_ids', description: "The product option's ID." }), {
        description: "The ID of the product's options.",
      }),
    ),
  },
  { description: "The product's details." },
)

export const AdminBatchProductRequestSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminCreateProductSchema, { description: 'The products to create.' }),
    ),
    update: t.Optional(
      t.Array(AdminBatchUpdateProductSchema, { description: 'The products to update.' }),
    ),
    delete: t.Optional(
      t.Array(t.String({ title: 'delete', description: "A product's ID." }), {
        description: 'The products to delete.',
      }),
    ),
  },
  { description: 'The products to create, update, or delete.' },
)

export const AdminBatchProductResponseSchema = t.Object(
  {
    created: t.Array(AdminProductSchema, { description: 'The created products' }),
    updated: t.Array(AdminProductSchema, { description: 'The updated products.' }),
    deleted: t.Object(
      {
        ids: t.Array(t.String({ title: 'ids', description: 'The ID of a deleted product.' }), {
          description: 'The IDs of deleted products.',
        }),
        object: t.String({
          title: 'object',
          description: 'The name of the deleted objects.',
          default: 'product',
        }),
        deleted: t.Boolean({ title: 'deleted', description: 'Whether the products were deleted.' }),
      },
      { description: "The deleted products' details." },
    ),
  },
  { description: 'The details of the products created, updated, or deleted.' },
)

export const AdminUpdateProductVariantPriceSchema = t.Object(
  {
    currency_code: t.Optional(
      t.String({ title: 'currency_code', description: "The price's currency code." }),
    ),
    amount: t.Optional(t.Number({ title: 'amount', description: "The price's amount." })),
    min_quantity: t.Optional(
      t.Number({
        title: 'min_quantity',
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      }),
    ),
    max_quantity: t.Optional(
      t.Number({
        title: 'max_quantity',
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      }),
    ),
    rules: t.Optional(
      t.Object({}, { example: { region_id: 'reg_123' }, description: "The price's rules." }),
    ),
    id: t.Optional(t.String({ title: 'id', description: "The price's ID." })),
  },
  { description: "The details of a variant's price." },
)

export const AdminBatchUpdateProductVariantSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The product variant's title." })),
    sku: t.Optional(t.String({ title: 'sku', description: "The product variant's SKU." })),
    ean: t.Optional(t.String({ title: 'ean', description: "The product variant's EAN." })),
    upc: t.Optional(t.String({ title: 'upc', description: "The product variant's UPC." })),
    barcode: t.Optional(
      t.String({ title: 'barcode', description: "The product variant's barcode." }),
    ),
    hs_code: t.Optional(
      t.String({ title: 'hs_code', description: "The product variant's HS code." }),
    ),
    mid_code: t.Optional(
      t.String({ title: 'mid_code', description: "The product variant's MID code." }),
    ),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description: "Whether customers can order the variant even if it's not in stock.",
      }),
    ),
    manage_inventory: t.Optional(
      t.Boolean({
        title: 'manage_inventory',
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: t.Optional(
      t.Number({
        title: 'variant_rank',
        description: "The product variant's rank among its siblings.",
      }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The product variant's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The product variant's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The product variant's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The product variant's width." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The product variant's origin country." }),
    ),
    material: t.Optional(
      t.String({ title: 'material', description: "The product variant's material." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product variant's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    prices: t.Optional(
      t.Array(AdminUpdateProductVariantPriceSchema, {
        description: "The product variant's prices.",
      }),
    ),
    options: t.Optional(t.Object({}, { description: "The product variant's options." })),
    id: t.String({ title: 'id', description: "The update's ID." }),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The variant's thumbnail." }),
    ),
  },
  { description: 'The properties to update of a product variant.' },
)

export const AdminBatchProductVariantRequestSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminCreateProductVariantSchema, { description: 'The product variants to create.' }),
    ),
    update: t.Optional(
      t.Array(AdminBatchUpdateProductVariantSchema, {
        description: 'The product variants to update.',
      }),
    ),
    delete: t.Optional(
      t.Array(t.String({ title: 'delete', description: "A product variant's ID." }), {
        description: 'The product variants to delete.',
      }),
    ),
  },
  { description: 'The product variants to create, update, or delete.' },
)

export const AdminBatchProductVariantResponseSchema = t.Object(
  {
    created: t.Array(AdminProductVariantSchema, { description: 'The created product variants.' }),
    updated: t.Array(AdminProductVariantSchema, { description: 'The updated product variants.' }),
    deleted: t.Object(
      {
        ids: t.Array(t.String({ title: 'ids', description: 'The ID of a deleted variant.' }), {
          description: 'The IDs of the deleted product variants.',
        }),
        object: t.String({
          title: 'object',
          description: 'The name of the deleted objects.',
          default: 'variant',
        }),
        deleted: t.Boolean({
          title: 'deleted',
          description: 'Whether the product variants were deleted.',
        }),
      },
      { description: 'The details of the deleted product variants.' },
    ),
  },
  { description: 'The details of the product variants created, updated, or deleted.' },
)

export const AdminPropertyLabelSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The property label's ID." }),
    entity: t.String({ title: 'entity', description: 'The entity the property label belongs to.' }),
    property: t.String({
      title: 'property',
      description: 'The property the label is associated with.',
    }),
    label: t.String({ title: 'label', description: 'The label for the property.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The property label's description." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the property label was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the property label was last updated.',
    }),
  },
  { description: "The property label's details." },
)

export const AdminBatchPropertyLabelResponseSchema = t.Object(
  {
    created: t.Array(AdminPropertyLabelSchema, { description: 'The created property labels.' }),
    updated: t.Array(AdminPropertyLabelSchema, { description: 'The updated property labels.' }),
    deleted: t.Array(
      t.Object(
        {
          id: t.String({ title: 'id', description: 'The ID of the deleted property label.' }),
          object: t.String({ title: 'object', description: 'The type of the deleted object.' }),
          deleted: t.Boolean({
            title: 'deleted',
            description: 'Indicates if the property label was deleted.',
          }),
        },
        { description: 'Details of a deleted property label.' },
      ),
      { description: 'The deleted property labels.' },
    ),
  },
  { description: 'The response of managing property labels.' },
)

export const AdminBatchPropertyLabelsSchema = t.Object(
  {
    create: t.Optional(
      t.Array(
        t.Object(
          {
            entity: t.String({
              title: 'entity',
              description: 'The name of the entity the property label belongs to.',
            }),
            property: t.String({
              title: 'property',
              description: 'The property the label is for.',
            }),
            label: t.String({ title: 'label', description: 'The label to use for the property.' }),
            description: t.Optional(
              t.String({
                title: 'description',
                description: 'The description of the property label.',
              }),
            ),
          },
          { description: 'The details of a property label to create.' },
        ),
        { description: 'The property labels to create.' },
      ),
    ),
    update: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: 'The ID of the property label to update.' }),
            label: t.Optional(
              t.String({ title: 'label', description: 'The updated label of the property label.' }),
            ),
            description: t.Optional(
              t.String({
                title: 'description',
                description: 'The updated description of the property label.',
              }),
            ),
          },
          { description: 'The details of a property label to update.' },
        ),
        { description: 'The property labels to update.' },
      ),
    ),
    delete: t.Optional(
      t.Array(
        t.String({ title: 'delete', description: 'The ID of the property label to delete.' }),
        { description: 'The property labels to delete.' },
      ),
    ),
  },
  { description: 'The property labels to manage.' },
)

export const AdminCreateTranslationSettingsSchema = t.Object(
  {
    entity_type: t.String({
      example: 'product',
      title: 'entity_type',
      description: 'The entity type to create the translation settings for.',
    }),
    fields: t.Array(
      t.String({
        example: 'title',
        title: 'fields',
        description: 'A field to support translations for.',
      }),
      { description: 'The fields to support translations for.' },
    ),
    is_active: t.Optional(
      t.Boolean({
        title: 'is_active',
        description: 'Whether translations are active for the given entity type.',
      }),
    ),
  },
  { description: 'The translation settings to create.' },
)

export const AdminUpdateTranslationSettingsSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the translation settings to update.' }),
    entity_type: t.Optional(
      t.String({
        title: 'entity_type',
        description: 'The entity type to update the translation settings for.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String({ title: 'fields', description: 'A field to update translations for.' }), {
        description: 'The fields to update translations for.',
      }),
    ),
    is_active: t.Optional(
      t.Boolean({
        title: 'is_active',
        description: 'Whether translations are active for the given entity type.',
      }),
    ),
  },
  { description: 'The translation settings to update.' },
)

export const AdminBatchTranslationSettingsSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminCreateTranslationSettingsSchema, {
        description: 'The translation settings to create.',
      }),
    ),
    update: t.Optional(
      t.Array(AdminUpdateTranslationSettingsSchema, {
        description: 'The translation settings to update.',
      }),
    ),
    delete: t.Optional(
      t.Array(
        t.String({
          title: 'delete',
          description: 'The IDs of the translation settings to delete.',
        }),
        { description: 'The translation settings to delete.' },
      ),
    ),
  },
  { description: 'The translation settings to create, update, or delete in batch.' },
)

export const AdminTranslationSettingsSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the translation settings.' }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the translation settings was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the translation settings was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the translation settings was deleted.',
    }),
    entity_type: t.String({
      example: 'product',
      title: 'entity_type',
      description: 'The entity type the translation settings are for.',
    }),
    fields: t.Array(
      t.String({ title: 'fields', description: 'A field supported for translations.' }),
      { description: 'The fields supported for translations.' },
    ),
    is_active: t.Boolean({
      title: 'is_active',
      description: 'Whether translations are active for the given entity type.',
    }),
  },
  { description: 'The translation settings details.' },
)

export const AdminBatchTranslationSettingsResponseSchema = t.Object(
  {
    created: t.Array(AdminTranslationSettingsSchema, {
      description: 'The created translation settings.',
    }),
    updated: t.Array(AdminTranslationSettingsSchema, {
      description: 'The updated translation settings.',
    }),
    deleted: t.Object(
      {
        ids: t.Array(
          t.String({ title: 'ids', description: 'The ID of a deleted translation settings.' }),
          { description: 'The IDs of the deleted translation settings.' },
        ),
        object: t.String({ title: 'object', description: 'The type of object deleted.' }),
        deleted: t.Boolean({
          title: 'deleted',
          description: 'Whether the deletion was successful.',
        }),
      },
      { description: 'The deletion result.' },
    ),
  },
  { description: 'The result of managing the translation settings in batch.' },
)

export const AdminBatchUpdateVariantInventoryItemSchema = t.Object(
  {
    required_quantity: t.Number({
      title: 'required_quantity',
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the inventory item the variant is associated with.',
    }),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the variant.' }),
  },
  { description: "Update a product variant's association with an inventory item." },
)

export const AdminBatchVariantImagesRequestSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.String({ title: 'add', description: 'The ID of the image to add.' }), {
        description: 'The IDs of product images to add to the variant.',
      }),
    ),
    remove: t.Optional(
      t.Array(t.String({ title: 'remove', description: 'The ID of the image to remove.' }), {
        description: 'The IDs of product images to remove from the variant.',
      }),
    ),
  },
  { description: 'Details of the associations between images and a product variant to manage.' },
)

export const AdminBatchVariantImagesResponseSchema = t.Object(
  {
    added: t.Array(t.String({ title: 'added', description: 'The ID of the image added.' }), {
      description: 'The IDs of product images added to the variant.',
    }),
    removed: t.Array(t.String({ title: 'removed', description: 'The ID of the image removed.' }), {
      description: 'The IDs of product images removed from the variant.',
    }),
  },
  { description: 'Result of managing the associations between images and a product variant.' },
)

export const AdminBatchVariantInventoryItemsSchema = t.Object(
  {
    create: t.Optional(
      t.Array(AdminBatchCreateVariantInventoryItemSchema, {
        description: 'The associations to create between product variants and inventory items.',
      }),
    ),
    update: t.Optional(
      t.Array(AdminBatchUpdateVariantInventoryItemSchema, {
        description: 'The product variants to update their association with inventory items.',
      }),
    ),
    delete: t.Optional(
      t.Array(AdminBatchDeleteVariantInventoryItemSchema, {
        description: 'The product variants to delete their association with inventory items.',
      }),
    ),
  },
  { description: 'The product variant inventories to manage.' },
)

export const AdminCampaignSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The campaign's ID." }),
    name: t.String({ title: 'name', description: "The campaign's name." }),
    description: t.String({ title: 'description', description: "The campaign's description." }),
    currency: t.String({ title: 'currency', description: "The campaign's currency." }),
    campaign_identifier: t.String({
      title: 'campaign_identifier',
      description: "The campaign's identifier.",
    }),
    starts_at: t.String({
      title: 'starts_at',
      description: 'The date and time that the campaign starts.',
    }),
    ends_at: t.String({
      title: 'ends_at',
      description: 'The date and time that the campaign ends.',
    }),
    budget: t.Object(
      {
        id: t.String({ title: 'id', description: "The budget's ID." }),
        type: t.UnionEnum(['spend', 'usage'], {
          description:
            "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
          default: undefined,
        }),
        currency_code: t.String({
          title: 'currency_code',
          description: "The budget's currency code.",
        }),
        limit: t.Number({ title: 'limit', description: "The budget's limit." }),
        used: t.Number({
          title: 'used',
          description:
            "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
        }),
        attribute: t.String({
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/promotion/campaign#attribute-based-budgets',
          },
          title: 'attribute',
          description: 'The cart attribute to limit the budget by.',
        }),
      },
      { description: "The campaign's budget." },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the campaign was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the campaign was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the campaign was deleted.' }),
  },
  { description: "The campaign's details." },
)

export const AdminCampaignResponseSchema = t.Object(
  { campaign: AdminCampaignSchema },
  { description: "The campaign's details." },
)

export const AdminCapturePaymentSchema = t.Object(
  { amount: t.Optional(t.Number({ title: 'amount', description: 'The amount to capture.' })) },
  { description: "The payment's details." },
)

export const BaseClaimItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The claim item's ID." }),
    claim_id: t.String({
      title: 'claim_id',
      description: 'The ID of the claim this item belongs to.',
    }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this item belongs to.',
    }),
    item_id: t.String({ title: 'item_id', description: 'The ID of the item in the order.' }),
    quantity: t.Number({ title: 'quantity', description: 'The quantity claimed.' }),
    reason: t.UnionEnum(['missing_item', 'wrong_item', 'production_failure', 'other'], {
      description: "The claim's reason.",
      default: undefined,
    }),
    raw_quantity: t.Object(
      {
        value: t.Union([
          t.String({ title: 'value', description: "The raw quantity's value." }),
          t.Number({ title: 'value', description: "The raw quantity's value." }),
        ]),
      },
      { description: 'The quantity claimed.' },
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the claim was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the claim was updated.' }),
    ),
    item: t.Optional(AdminOrderLineItemSchema),
  },
  { description: "The claim item's details." },
)

export const AdminReturnItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return item's ID." }),
    quantity: t.Number({ title: 'quantity', description: "The return item's quantity." }),
    received_quantity: t.Number({
      title: 'received_quantity',
      description:
        'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
    }),
    damaged_quantity: t.Number({
      title: 'damaged_quantity',
      description:
        "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
    }),
    reason_id: t.Optional(
      t.String({
        title: 'reason_id',
        description: 'The ID of the return reason associated with the item.',
      }),
    ),
    note: t.Optional(
      t.String({ title: 'note', description: 'A note about why the item was returned.' }),
    ),
    item_id: t.String({ title: 'item_id', description: 'The ID of the associated order item.' }),
    return_id: t.String({
      title: 'return_id',
      description: 'The ID of the return this return item belongs to.',
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The return item's details." },
)

export const AdminReturnSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return's ID." }),
    status: t.Optional(
      t.UnionEnum(['canceled', 'requested', 'received', 'partially_received'], {
        description: "The return's status.",
        default: undefined,
      }),
    ),
    refund_amount: t.Optional(
      t.Number({ title: 'refund_amount', description: 'The amount refunded by this return.' }),
    ),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    items: t.Array(AdminReturnItemSchema, { description: "The return's items." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the return was created.' }),
    canceled_at: t.Date({ title: 'canceled_at', description: 'The date the return was canceled.' }),
    exchange_id: t.Optional(
      t.String({ title: 'exchange_id', description: "The return's exchange id." }),
    ),
    location_id: t.Optional(
      t.String({ title: 'location_id', description: "The return's location id." }),
    ),
    claim_id: t.Optional(t.String({ title: 'claim_id', description: "The return's claim id." })),
    order_version: t.Number({ title: 'order_version', description: "The return's order version." }),
    display_id: t.Number({ title: 'display_id', description: "The return's display id." }),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          "Whether the customer should receive notifications about the return's updates.",
      }),
    ),
    received_at: t.String({
      title: 'received_at',
      description: 'The date the return was received.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the return.',
    }),
    requested_at: t.String({
      title: 'requested_at',
      description: 'The date the return was requested.',
    }),
  },
  { description: "The return's details." },
)

export const AdminClaimSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The claim's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order associated with the claim.',
    }),
    claim_items: t.Array(BaseClaimItemSchema, {
      description: 'The order items targetted by the claim.',
    }),
    additional_items: t.Array(BaseClaimItemSchema, {
      description: 'The outbound or new items of the claim.',
    }),
    return: AdminReturnSchema,
    return_id: t.Optional(
      t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether the customer should be notified about changes in the claim.',
      }),
    ),
    refund_amount: t.Optional(
      t.Number({ title: 'refund_amount', description: 'The amount to be refunded.' }),
    ),
    display_id: t.Number({ title: 'display_id', description: "The claim's display ID." }),
    shipping_methods: t.Optional(
      t.Array(AdminOrderShippingMethodSchema, { description: "The claim's shipping methods." }),
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
        description: "The claim's transactions.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: "The claim's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The claim's update date." }),
    order: AdminOrderSchema,
    type: t.UnionEnum(['replace', 'refund'], {
      description: "The claim's type.",
      default: undefined,
    }),
    order_version: t.String({
      title: 'order_version',
      description: 'The version of the order when the claim is applied.',
    }),
    created_by: t.Optional(
      t.String({ title: 'created_by', description: 'The ID of the user that created the claim.' }),
    ),
    canceled_at: t.Date({ title: 'canceled_at', description: 'The date the claim was canceled.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the claim was deleted.' }),
    ),
  },
  { description: "The claim's details." },
)

export const AdminClaimAddOutboundShippingSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description: 'Set a custom price for the shipping method.',
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note only viewed by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the shipping method used to ship outbound items.' },
)

export const AdminClaimDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The claim's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'claim',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the claim was deleted.' }),
  },
  { description: 'The details of the deleted claim.' },
)

export const AdminClaimListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    claims: t.Array(AdminClaimSchema, { description: 'The list of claims.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of claims.' },
)

export const OrderAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer the address belongs to.',
      }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's lower-case ISO 3166-2 province code.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The address's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: "The address's details." },
)

export const OrderLineItemTaxLineSchema = t.Object(
  {
    item: t.Object({}),
    item_id: t.String({
      title: 'item_id',
      description: 'The ID of the line item that the tax line belongs to.',
    }),
    total: t.Number({
      title: 'total',
      description: "The item's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The rate to charge.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider used to calculate the tax lines.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
    data: t.Optional(t.Object({}, { description: "The tax line's data." })),
    metadata: t.Optional(
      t.Object({}, { description: "The tax line's metadata, can hold custom key-value pairs." }),
    ),
  },
  { description: "The line item tax line's details." },
)

export const OrderLineItemAdjustmentSchema = t.Object(
  {
    item: t.Object({}),
    item_id: t.String({
      title: 'item_id',
      description: 'The ID of the item this adjustment is for.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({
        title: 'promotion_id',
        description: 'The ID of the promotion applied by this adjustment.',
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
    version: t.Number({ title: 'version', description: "The adjustment's version." }),
  },
  { description: "The line item adjustment's details." },
)

export const OrderItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    item_id: t.String({ title: 'item_id', description: 'The ID of the associated line item.' }),
    item: t.Object({}),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    fulfilled_quantity: t.Number({
      title: 'fulfilled_quantity',
      description: "The item's fulfilled quantity.",
    }),
    delivered_quantity: t.Number({
      title: 'delivered_quantity',
      description: "The item's delivered quantity.",
    }),
    shipped_quantity: t.Number({
      title: 'shipped_quantity',
      description: "The item's shipped quantity.",
    }),
    return_requested_quantity: t.Number({
      title: 'return_requested_quantity',
      description: "The item's quantity that's requested to be returned.",
    }),
    return_received_quantity: t.Number({
      title: 'return_received_quantity',
      description: "The item's quantity that's received through a return.",
    }),
    return_dismissed_quantity: t.Number({
      title: 'return_dismissed_quantity',
      description: "The item's quantity that's returned but dismissed because it's damaged.",
    }),
    written_off_quantity: t.Number({
      title: 'written_off_quantity',
      description: "The item's quantity that's removed due to an order change.",
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The item's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
  },
  { description: "The order item's detail." },
)

export const OrderLineItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The item's subtitle." })),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The item's thumbnail URL." }),
    ),
    variant_id: t.Optional(
      t.String({ title: 'variant_id', description: 'The ID of the associated variant.' }),
    ),
    product_id: t.Optional(
      t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
    ),
    product_title: t.Optional(
      t.String({ title: 'product_title', description: "The item's product title." }),
    ),
    product_description: t.Optional(
      t.String({ title: 'product_description', description: "The item's product description." }),
    ),
    product_subtitle: t.Optional(
      t.String({ title: 'product_subtitle', description: "The item's product subtitle." }),
    ),
    product_type: t.Optional(
      t.String({ title: 'product_type', description: "The ID of the associated product's type." }),
    ),
    product_collection: t.Optional(
      t.String({
        title: 'product_collection',
        description: "The ID of the associated product's collection.",
      }),
    ),
    product_handle: t.Optional(
      t.String({ title: 'product_handle', description: "The item's product handle." }),
    ),
    variant_sku: t.Optional(
      t.String({ title: 'variant_sku', description: "The item's variant SKU." }),
    ),
    variant_barcode: t.Optional(
      t.String({ title: 'variant_barcode', description: "The item's variant barcode." }),
    ),
    variant_title: t.Optional(
      t.String({ title: 'variant_title', description: "The item's variant title." }),
    ),
    variant_option_values: t.Optional(
      t.Object(
        {},
        {
          example: { Color: 'Red' },
          description: "The associated variant's values for the associated product's options.",
        },
      ),
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the item requires shipping.',
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: 'Whether the item is discountable.',
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the item's price includes taxes.",
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    unit_price: t.Number({
      title: 'unit_price',
      description: "The item's price for a single quantity.",
    }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    tax_lines: t.Optional(
      t.Array(OrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: t.Optional(
      t.Array(OrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: OrderItemSchema,
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The item's total including taxes and promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: 'The total taxes of the item excluding promotions.',
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The item's total for a single quantity, including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description:
        "The item's total for a single quantity, excluding taxes and including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: 'The total taxes of a single quantity of the item, including promotions.',
    }),
    total: t.Number({
      title: 'total',
      description: "The item's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: 'The total taxes of the item, including promotions.',
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The item's discount total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The total taxes on the discounted amount.',
    }),
    refundable_total: t.Number({
      title: 'refundable_total',
      description: 'The total amount of the item that can be refunded.',
    }),
    refundable_total_per_unit: t.Number({
      title: 'refundable_total_per_unit',
      description: 'The total amount that can be refunded of a single quantity of the item.',
    }),
    product_type_id: t.Optional(
      t.String({
        title: 'product_type_id',
        description: "The ID of the associated product's type.",
      }),
    ),
    is_giftcard: t.Boolean({
      title: 'is_giftcard',
      description: 'Whether the item is a gift card.',
    }),
    line_item_metadata: t.Optional(
      t.Object({}, { description: "Custom key-value pairs on the order's line items." }),
    ),
    is_custom_price: t.Boolean({
      title: 'is_custom_price',
      description: "Indicates whether the line item's unit price is a custom price.",
    }),
  },
  { description: "The order line item's details." },
)

export const OrderShippingMethodTaxLineSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method that this tax line is for.',
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The rate to charge.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider used to calculate taxes.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
    data: t.Optional(t.Object({}, { description: "The tax line's data." })),
    metadata: t.Optional(
      t.Object({}, { description: "The tax line's metadata. Can hold custom key-value pairs." }),
    ),
  },
  { description: "The shipping method tax line's details." },
)

export const OrderShippingMethodAdjustmentSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method this adjustment is for.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({
        title: 'promotion_id',
        description: 'The ID of the promotion this adjustment applies.',
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
    version: t.Number({ title: 'version', description: "The adjustment's version." }),
  },
  { description: "The shipping method adjustment's details." },
)

export const OrderShippingMethodSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order that the shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount includes taxes.",
    }),
    shipping_option_id: t.Optional(
      t.String({
        title: 'shipping_option_id',
        description: 'The ID of the shipping option this method was created from.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/concepts#data-property',
          },
          description:
            "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    tax_lines: t.Optional(
      t.Array(OrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: t.Optional(
      t.Array(OrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The shipping method's subtotal excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: 'The total taxes of the shipping method excluding promotions.',
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: 'The total taxes of the shipping method, including promotions.',
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The shipping method's discount total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The total taxes of the discount amount.',
    }),
    is_custom_amount: t.Boolean({
      title: 'is_custom_amount',
      description: 'Whether the shipping method price is custom amount or not.',
    }),
  },
  { description: "The shipping method's details." },
)

export const OrderTransactionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The transaction's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this transaction belongs to.',
    }),
    amount: t.Number({ title: 'amount', description: "The transaction's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The transaction's currency code.",
    }),
    reference: t.UnionEnum(['capture', 'refund'], {
      title: 'reference',
      description:
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      default: undefined,
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the referenced record in the referenced table.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The transaction's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date that the transaction was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date that the transaction was updated.',
    }),
    order: t.Object({}),
    version: t.Number({
      title: 'version',
      description: 'The order version that the transaction belongs to.',
    }),
  },
  { description: "The transaction's details." },
)

export const OrderSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The order's ID." }),
    version: t.Number({ title: 'version', description: "The order's version." }),
    order_change: t.Optional(t.Object({})),
    status: t.UnionEnum(
      ['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'],
      { description: "The order's status.", default: undefined },
    ),
    region_id: t.Optional(
      t.String({ title: 'region_id', description: 'The ID of the region the order belongs to.' }),
    ),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that placed the order.',
      }),
    ),
    sales_channel_id: t.Optional(
      t.String({
        title: 'sales_channel_id',
        description: 'The ID of the sales channel the order was placed in.',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        title: 'email',
        description: 'The email of the customer that placed the order.',
      }),
    ),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The order's currency code.",
    }),
    shipping_address: t.Optional(OrderAddressSchema),
    billing_address: t.Optional(OrderAddressSchema),
    items: t.Optional(t.Array(OrderLineItemSchema, { description: "The order's items." })),
    shipping_methods: t.Optional(
      t.Array(OrderShippingMethodSchema, { description: "The order's shipping methods." }),
    ),
    transactions: t.Optional(
      t.Array(OrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: t.Optional(
      t.Object(
        {
          pending_difference: t.Number({
            title: 'pending_difference',
            description: 'The remaining amount to be paid or refunded.',
          }),
          current_order_total: t.Number({
            title: 'current_order_total',
            description: "The order's current total.",
          }),
          original_order_total: t.Number({
            title: 'original_order_total',
            description: "The order's total before any changes.",
          }),
          transaction_total: t.Number({
            title: 'transaction_total',
            description: 'The total of the transactions (payments and refunds) made on the order.',
          }),
          paid_total: t.Number({ title: 'paid_total', description: 'The total paid amount.' }),
          refunded_total: t.Number({
            title: 'refunded_total',
            description: 'The total refunded amount.',
          }),
          credit_line_total: t.Number({
            title: 'credit_line_total',
            description: 'The total credit line amount.',
          }),
          accounting_total: t.Number({
            title: 'accounting_total',
            description: 'The total amount for accounting purposes.',
          }),
          raw_pending_difference: t.Object(
            {},
            { description: "The summary's raw pending difference." },
          ),
          raw_current_order_total: t.Object(
            {},
            { description: "The summary's raw current order total." },
          ),
          raw_original_order_total: t.Object(
            {},
            { description: "The summary's raw original order total." },
          ),
          raw_transaction_total: t.Object(
            {},
            { description: "The summary's raw transaction total." },
          ),
          raw_paid_total: t.Object({}, { description: "The summary's raw paid total." }),
          raw_refunded_total: t.Object({}, { description: "The summary's raw refunded total." }),
          raw_credit_line_total: t.Object(
            {},
            { description: "The summary's raw credit line total." },
          ),
          raw_accounting_total: t.Object(
            {},
            { description: "The summary's raw accounting total." },
          ),
        },
        { description: "The order's summary." },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the order was canceled.' }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The order items' total including taxes, excluding promotions.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description: "The order items' total excluding taxes, including promotions.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: 'The taxes total for order items, excluding promotions.',
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The order items' total including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The order items' total excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: 'The tax total of the order items including promotions.',
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The order's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: 'The tax total of the order excluding promotions.',
    }),
    total: t.Number({
      title: 'total',
      description: "The order's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The order's subtotal excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: 'The tax total of the order including promotions.',
    }),
    discount_subtotal: t.Number({
      title: 'discount_subtotal',
      description: 'The total discount excluding taxes.',
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discount including taxes.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The tax total applied on the discount.',
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The order's gift card tax total.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The total taxes of the order's shipping including taxes.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The total taxes of the order's shipping excluding promotions.",
    }),
    display_id: t.Number({ title: 'display_id', description: "The order's display ID." }),
    credit_lines: t.Optional(
      t.Array(OrderCreditLineSchema, {
        description:
          "The order's credit lines, useful to add additional payment amounts for an order.",
      }),
    ),
    is_draft_order: t.Optional(
      t.Boolean({ title: 'is_draft_order', description: 'Whether the order is a draft order.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the order was deleted.' }),
    ),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description: "The order's credit line total.",
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the order.',
      }),
    ),
    locale: t.Optional(
      t.String({
        example: 'en-US',
        title: 'locale',
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
      }),
    ),
  },
  { description: "The order change's order." },
)

export const AdminClaimOrderResponseSchema = t.Object(
  { order: OrderSchema, claim: AdminClaimSchema },
  { description: "The created claim's details." },
)

export const BaseExchangeItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    exchange_id: t.String({
      title: 'exchange_id',
      description: 'The ID of the exchange this item belongs to.',
    }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this item belongs to.',
    }),
    item_id: t.String({ title: 'item_id', description: 'The ID of the item in the order.' }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    item: t.Optional(AdminOrderLineItemSchema),
  },
  { description: "The item's details." },
)

export const BaseOrderShippingMethodSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping method's metadata, can hold custom key-value pairs.",
      },
    ),
    tax_lines: t.Optional(
      t.Array(BaseOrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: t.Optional(
      t.Array(BaseOrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The taxes applied on the discount amount.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
    detail: t.Optional(BaseOrderShippingDetailSchema),
  },
  { description: "The shipping method's details." },
)

export const BasePaymentProviderSchema = t.Object(
  { id: t.String({ title: 'id', description: "The payment provider's ID." }) },
  { description: "The payment provider's details." },
)

export const BasePaymentSessionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment session's ID." }),
    amount: t.Number({ title: 'amount', description: "The payment session's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The payment session's currency code.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the payment provider processing this session.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
      },
    ),
    context: t.Optional(
      t.Object(
        {},
        {
          example: { customer: { id: 'cus_123' } },
          description: "The context around the payment, such as the customer's details.",
        },
      ),
    ),
    status: t.UnionEnum(
      ['error', 'authorized', 'canceled', 'captured', 'pending', 'requires_more'],
      { description: "The payment session's status.", default: undefined },
    ),
    authorized_at: t.Optional(
      t.Date({
        title: 'authorized_at',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: t.Optional(t.Object({})),
    payment: t.Optional(BasePaymentSchema),
  },
  { description: "The payment session's details." },
)

export const BasePaymentCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment collection's ID." }),
    currency_code: t.String({
      title: 'currency_code',
      description: "The payment collection's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: 'The total amount to be paid.' }),
    authorized_amount: t.Optional(
      t.Number({
        title: 'authorized_amount',
        description: "The total authorized amount of the collection's payments.",
      }),
    ),
    captured_amount: t.Optional(
      t.Number({
        title: 'captured_amount',
        description: "The total captured amount of the collection's payments.",
      }),
    ),
    refunded_amount: t.Optional(
      t.Number({
        title: 'refunded_amount',
        description: "The total refunded amount of the collection's payments.",
      }),
    ),
    completed_at: t.Optional(
      t.Date({
        title: 'completed_at',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the payment collection was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the payment collection was updated.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The payment collection's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    status: t.UnionEnum(
      [
        'canceled',
        'not_paid',
        'awaiting',
        'authorized',
        'partially_authorized',
        'completed',
        'failed',
      ],
      { description: "The payment collection's status.", default: undefined },
    ),
    payment_providers: t.Array(BasePaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: t.Optional(
      t.Array(BasePaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: t.Optional(
      t.Array(BasePaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { description: "The payment collection's details." },
)

export const BaseOrderFulfillmentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment's ID." }),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: t.Date({ title: 'packed_at', description: 'The date the items were packed.' }),
    shipped_at: t.Date({ title: 'shipped_at', description: 'The date the items were shipped.' }),
    delivered_at: t.Date({
      title: 'delivered_at',
      description: 'The date the items were delivered.',
    }),
    canceled_at: t.Date({ title: 'canceled_at', description: 'The date the items were canceled.' }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      },
    ),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the fulfillment requires shipping.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the fulfillment.',
    }),
    marked_shipped_by: t.String({
      title: 'marked_shipped_by',
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { description: "The fulfillment's details." },
)

export const BaseOrderAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer this address belongs to.',
      }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's lower-case ISO 3166-2 province code.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: 'An order address.' },
)

export const BaseProductVariantSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The variant's ID." }),
    title: t.String({ title: 'title', description: "The variant's title." }),
    sku: t.String({ title: 'sku', description: "The variant's SKU." }),
    barcode: t.String({ title: 'barcode', description: "The variant's barcode." }),
    ean: t.String({ title: 'ean', description: "The variant's EAN code." }),
    upc: t.String({ title: 'upc', description: "The variant's UPC." }),
    allow_backorder: t.Boolean({
      title: 'allow_backorder',
      description: "Whether the variant can be ordered even if it's out of stock.",
    }),
    manage_inventory: t.Boolean({
      title: 'manage_inventory',
      description:
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
    }),
    inventory_quantity: t.Optional(
      t.Number({
        title: 'inventory_quantity',
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      }),
    ),
    hs_code: t.String({ title: 'hs_code', description: "The variant's HS code." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The variant's origin country.",
    }),
    mid_code: t.String({ title: 'mid_code', description: "The variant's MID code." }),
    material: t.String({ title: 'material', description: "The variant's material." }),
    weight: t.Number({ title: 'weight', description: "The variant's weight." }),
    length: t.Number({ title: 'length', description: "The variant's length." }),
    height: t.Number({ title: 'height', description: "The variant's height." }),
    width: t.Number({ title: 'width', description: "The variant's width." }),
    variant_rank: t.Optional(
      t.Number({
        title: 'variant_rank',
        description: "The variant's rank among its sibling variants.",
      }),
    ),
    options: t.Array(BaseProductOptionValueSchema, { description: "The variant's option values." }),
    product: t.Optional(BaseProductSchema),
    product_id: t.Optional(
      t.String({
        title: 'product_id',
        description: 'The ID of the product that the variant belongs to.',
      }),
    ),
    calculated_price: t.Optional(BaseCalculatedPriceSetSchema),
    created_at: t.Date({ title: 'created_at', description: 'The date the variant was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the variant was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the variant was deleted.' }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The variant's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    thumbnail: t.String({ title: 'thumbnail', description: "The variant's thumbnail." }),
    images: t.Optional(t.Array(BaseProductImageSchema, { description: "The variant's images." })),
  },
  { description: "The product variant's details." },
)

export const BaseOrderItemDetailSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "the detail's ID." }),
    item_id: t.String({ title: 'id', description: 'the ID of the associated line item.' }),
    item: t.Object({}),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    fulfilled_quantity: t.Number({
      title: 'fulfilled_quantity',
      description: "The item's fulfilled quantity.",
    }),
    delivered_quantity: t.Number({
      title: 'fulfilled_quantity',
      description: "The item's delivered quantity.",
    }),
    shipped_quantity: t.Number({
      title: 'shipped_quantity',
      description: "The item's shipped quantity.",
    }),
    return_requested_quantity: t.Number({
      title: 'return_requested_quantity',
      description: "The item's quantity that's requested to be returned.",
    }),
    return_received_quantity: t.Number({
      title: 'return_received_quantity',
      description:
        "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
    }),
    return_dismissed_quantity: t.Number({
      title: 'return_dismissed_quantity',
      description:
        "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
    }),
    written_off_quantity: t.Number({
      title: 'written_off_quantity',
      description: "The item's quantity that's removed from the order.",
    }),
    metadata: t.Object(
      {},
      { title: 'metadata', description: "The item's metadata, can hold custom key-value pairs." },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the detail was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the detail was updated.' }),
  },
  { description: "The item's detail." },
)

export const BaseOrderLineItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    subtitle: t.String({ title: 'subtitle', description: "The item's subtitle." }),
    thumbnail: t.String({ title: 'thumbnail', description: "The URL of the item's thumbnail." }),
    variant: t.Optional(BaseProductVariantSchema),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the associated variant.' }),
    product: t.Optional(BaseProductSchema),
    product_id: t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
    product_title: t.String({ title: 'product_title', description: "The item's product title." }),
    product_description: t.String({
      title: 'product_description',
      description: "The item's product description.",
    }),
    product_subtitle: t.String({
      title: 'product_subtitle',
      description: "The item's product subtitle.",
    }),
    product_type: t.String({ title: 'product_type', description: "The item's product type." }),
    product_collection: t.String({
      title: 'product_collection',
      description: "The ID of the collection the item's product belongs to.",
    }),
    product_handle: t.String({
      title: 'product_handle',
      description: "The item's product handle.",
    }),
    variant_sku: t.String({ title: 'variant_sku', description: "The item's variant SKU." }),
    variant_barcode: t.String({
      title: 'variant_barcode',
      description: "The item's variant barcode.",
    }),
    variant_title: t.String({ title: 'variant_title', description: "The item's variant title." }),
    variant_option_values: t.Object(
      {},
      { example: { Color: 'Blue' }, description: "The values of the item variant's options." },
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the item requires shipping.',
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: 'Whether the item is discountable.',
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: 'Whether the item is tax inclusive.',
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    unit_price: t.Number({ title: 'unit_price', description: "The item's unit price." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    tax_lines: t.Optional(
      t.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: t.Optional(
      t.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: BaseOrderItemDetailSchema,
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The item's metadata, can hold custom key-value pairs.",
      },
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The line item's original total before discounts, including taxes.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The line item's original subtotal before discounts, excluding taxes.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The line item's original tax total before discounts.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The line item's total after discounts, including taxes.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The line item's tax total after discounts.",
    }),
    total: t.Number({
      title: 'total',
      description: "The line item's total after discounts, including taxes.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The line item's tax total after discounts.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description:
        'The total amount of discounts applied to the line item, including the tax portion of discounts.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description:
        "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
    }),
    refundable_total: t.Number({
      title: 'refundable_total',
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: t.Number({
      title: 'refundable_total_per_unit',
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    product_type_id: t.String({
      title: 'product_type_id',
      description: "The ID of the associated product's type.",
    }),
  },
  { description: "The item's items." },
)

export const BaseOrderSchema = t.Object(
  {
    payment_collections: t.Optional(
      t.Array(BasePaymentCollectionSchema, { description: "The order's payment collections." }),
    ),
    fulfillments: t.Optional(
      t.Array(BaseOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    shipping_address: t.Optional(BaseOrderAddressSchema),
    billing_address: t.Optional(BaseOrderAddressSchema),
    id: t.String({ title: 'id', description: "The order's ID." }),
    version: t.Number({ title: 'version', description: "The order's version." }),
    region_id: t.String({
      title: 'region_id',
      description: 'The ID of the region associated with the order.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that placed the order.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel the order is placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: t.String({ title: 'currency_code', description: "The order's currency code." }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The order's display ID." }),
    ),
    items: t.Array(BaseOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: t.Array(BaseOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The order's payment status.", default: undefined },
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The order's fulfillment status.", default: undefined },
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description:
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description:
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: t.Number({
      title: 'total',
      description: "The order's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description:
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description:
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description:
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The tax total of the order's gift card.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    status: t.String({ title: 'status', description: "The order's status." }),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description:
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description:
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description:
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the order.',
      }),
    ),
  },
  { description: "The order's details." },
)

export const AdminExchangeSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the exchange is created for.',
    }),
    return_items: t.Array(AdminReturnItemSchema, {
      description: 'The items returned (inbound) by the exchange.',
    }),
    additional_items: t.Array(BaseExchangeItemSchema, {
      description: 'The new items (outbound) sent by the exchange.',
    }),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to send the customer notifications when the exchange is updated.',
      }),
    ),
    difference_due: t.Optional(
      t.Number({
        title: 'difference_due',
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      }),
    ),
    return: t.Optional(AdminReturnSchema),
    return_id: t.Optional(
      t.String({ title: 'return_id', description: 'The ID of the associated exchange.' }),
    ),
    id: t.String({ title: 'id', description: "The exchange's ID." }),
    display_id: t.Optional(
      t.String({ title: 'display_id', description: "The exchange's display ID." }),
    ),
    shipping_methods: t.Optional(
      t.Array(BaseOrderShippingMethodSchema, {
        description: 'The shipping methods used to send the new (outbound) items.',
      }),
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
        description: "The exchange's transactions.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date that the exchange was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date that the exchange was updated.',
    }),
    order_version: t.Optional(
      t.String({
        title: 'order_version',
        description: 'The version of the order once the exchange is applied.',
      }),
    ),
    created_by: t.Optional(
      t.String({
        title: 'created_by',
        description: 'The ID of the user that created the exchange.',
      }),
    ),
    canceled_at: t.Date({
      title: 'canceled_at',
      description: 'The date the exchange was canceled.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the exchange was deleted.' }),
    order: t.Optional(BaseOrderSchema),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description:
          'Whether variants that are out-of-stock can still be added as additional or outbound items.',
      }),
    ),
  },
  { description: "The exchange's details." },
)

export const AdminOrderChangeActionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The action's ID." }),
    order_change_id: t.String({
      title: 'order_change_id',
      description: 'The ID of the order change that the action belongs to.',
    }),
    order_change: t.Object({}),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the associated change is for.',
    }),
    return_id: t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    claim_id: t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    exchange_id: t.String({
      title: 'exchange_id',
      description: 'The ID of the associated exchange.',
    }),
    order: AdminOrderSchema,
    reference: t.UnionEnum(['claim', 'exchange', 'return', 'order_shipping_method'], {
      title: 'reference',
      description: 'The name of the table this action applies on.',
      default: undefined,
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the record in the referenced table.',
    }),
    action: t.UnionEnum(
      [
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
      ],
      { description: 'The applied action.', default: undefined },
    ),
    details: t.Object(
      {},
      { example: { reference_id: 123, quantity: 1 }, description: "The action's details." },
    ),
    internal_note: t.String({
      title: 'internal_note',
      description: "A note that's viewed only by admin users.",
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the action was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the action was updated.' }),
    ordering: t.Number({
      title: 'ordering',
      description: "The action's order in the sequence of actions.",
    }),
  },
  { description: "The order change action's details." },
)

export const AdminOrderChangeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The order change's ID." }),
    version: t.Number({
      title: 'version',
      description:
        "The order change's version. This will be the order's version when the change is applied.",
    }),
    change_type: t.Optional(
      t.UnionEnum(['return', 'exchange', 'claim', 'edit'], {
        description: "The order change's type.",
        default: undefined,
      }),
    ),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this change applies on.',
    }),
    return_id: t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    exchange_id: t.String({
      title: 'exchange_id',
      description: 'The ID of the associated exchange.',
    }),
    claim_id: t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    order: AdminOrderSchema,
    return_order: AdminReturnSchema,
    exchange: AdminExchangeSchema,
    claim: AdminClaimSchema,
    actions: t.Array(AdminOrderChangeActionSchema, { description: "The order change's actions." }),
    status: t.UnionEnum(['canceled', 'requested', 'pending', 'confirmed', 'declined'], {
      description: "The order change's status.",
      default: undefined,
    }),
    requested_by: t.String({
      title: 'requested_by',
      description: 'The ID of the user that requested the change.',
    }),
    requested_at: t.Date({
      title: 'requested_at',
      description: 'The date the order change was requested.',
    }),
    confirmed_by: t.String({
      title: 'confirmed_by',
      description: 'The ID of the user that confirmed the order change.',
    }),
    confirmed_at: t.Date({
      title: 'confirmed_at',
      description: 'The date the order change was confirmed.',
    }),
    declined_by: t.String({
      title: 'declined_by',
      description: 'The ID of the user that declined the order change.',
    }),
    declined_reason: t.String({
      title: 'declined_reason',
      description: 'The reason the order change was declined.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The order change's metadata, can hold custom key-value pairs.",
      },
    ),
    declined_at: t.Date({
      title: 'declined_at',
      description: 'The date the order change was declined.',
    }),
    canceled_by: t.String({
      title: 'canceled_by',
      description: 'The ID of the user that canceled the order change.',
    }),
    canceled_at: t.Date({
      title: 'canceled_at',
      description: 'The date the order change was canceled.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the order change was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the order change was updated.',
    }),
    carry_over_promotions: t.Optional(
      t.Boolean({
        title: 'carry_over_promotions',
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the order change.',
    }),
    internal_note: t.String({
      title: 'internal_note',
      description: "The order change's internal note.",
    }),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      }),
    ),
  },
  { description: "The order change's details." },
)

export const AdminOrderLinePreviewSchema = t.Object({
  actions: t.Optional(
    t.Array(AdminOrderChangeActionSchema, { description: "The item's actions." }),
  ),
  return_requested_total: t.Number({
    title: 'return_requested_total',
    description: "The item's return requested total.",
  }),
  variant: t.Optional(AdminProductVariantSchema),
  product: t.Optional(AdminProductSchema),
  title: t.String({ title: 'title', description: "The item's title." }),
  id: t.String({ title: 'id', description: "The item's ID." }),
  metadata: t.Object(
    {},
    {
      externalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
      description: "The item's metadata, can hold custom key-value pairs.",
    },
  ),
  created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
  updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
  item_total: t.Number({
    title: 'item_total',
    description: 'The total taxes of the item, including promotions.',
  }),
  item_subtotal: t.Number({
    title: 'item_subtotal',
    description: "The item's total excluding taxes, including promotions.",
  }),
  item_tax_total: t.Number({
    title: 'item_tax_total',
    description: 'The total taxes of the item, including promotions.',
  }),
  original_total: t.Number({
    title: 'original_total',
    description: "The item's total including taxes, excluding promotions.",
  }),
  original_subtotal: t.Number({
    title: 'original_subtotal',
    description: "The item's total excluding taxes, including promotions.",
  }),
  original_tax_total: t.Number({
    title: 'original_tax_total',
    description: 'The total taxes of the item, excluding promotions.',
  }),
  total: t.Number({
    title: 'total',
    description: "The item's total, including taxes and promotions.",
  }),
  subtotal: t.Number({
    title: 'subtotal',
    description: "The item's subtotal excluding taxes, including promotions.",
  }),
  tax_total: t.Number({
    title: 'tax_total',
    description: 'The tax total of the item including promotions.',
  }),
  discount_total: t.Number({
    title: 'discount_total',
    description: 'The total discount amount of the item.',
  }),
  discount_tax_total: t.Number({
    title: 'discount_tax_total',
    description: 'The total taxes applied on the discounted amount.',
  }),
  subtitle: t.String({ title: 'subtitle', description: "The item's subtitle." }),
  thumbnail: t.String({ title: 'thumbnail', description: "The URL of the item's thumbnail." }),
  variant_id: t.String({ title: 'variant_id', description: 'The ID of the associated variant.' }),
  product_id: t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
  product_title: t.String({ title: 'product_title', description: "The item's product title." }),
  product_description: t.String({
    title: 'product_description',
    description: "The item's product description.",
  }),
  product_subtitle: t.String({
    title: 'product_subtitle',
    description: "The item's product subtitle.",
  }),
  product_type_id: t.String({
    title: 'product_type_id',
    description: "The ID of the associated product's type.",
  }),
  product_type: t.String({ title: 'product_type', description: "The item's product type." }),
  product_collection: t.String({
    title: 'product_collection',
    description: "The ID of the collection the item's product belongs to.",
  }),
  product_handle: t.String({ title: 'product_handle', description: "The item's product handle." }),
  variant_sku: t.String({ title: 'variant_sku', description: "The item's variant SKU." }),
  variant_barcode: t.String({
    title: 'variant_barcode',
    description: "The item's variant barcode.",
  }),
  variant_title: t.String({ title: 'variant_title', description: "The item's variant title." }),
  variant_option_values: t.Object(
    {},
    { example: { Color: 'Blue' }, description: "The values of the item variant's options." },
  ),
  requires_shipping: t.Boolean({
    title: 'requires_shipping',
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: t.Boolean({
    title: 'is_discountable',
    description: 'Whether the item is discountable.',
  }),
  is_tax_inclusive: t.Boolean({
    title: 'is_tax_inclusive',
    description: 'Whether the item is tax inclusive.',
  }),
  compare_at_unit_price: t.Optional(
    t.Number({
      title: 'compare_at_unit_price',
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: t.Number({ title: 'unit_price', description: "The item's unit price." }),
  quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
  tax_lines: t.Optional(
    t.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
  ),
  adjustments: t.Optional(
    t.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
  ),
  detail: BaseOrderItemDetailSchema,
  refundable_total: t.Number({
    title: 'refundable_total',
    description: "The total refundable amount of the item's total.",
  }),
  refundable_total_per_unit: t.Number({
    title: 'refundable_total_per_unit',
    description: "The total refundable amount of the item's total for a single quantity.",
  }),
})

export const BaseOrderChangeActionSchema = t.Object({}, { description: "The action's details." })

export const AdminOrderPreviewSchema = t.Object(
  {
    return_requested_total: t.Number({
      title: 'return_requested_total',
      description: 'The total of the requested return.',
    }),
    order_change: AdminOrderChangeSchema,
    items: t.Array(AdminOrderLinePreviewSchema, { description: "The order's items." }),
    shipping_methods: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderShippingMethodSchema,
          t.Object(
            {
              actions: t.Optional(
                t.Array(BaseOrderChangeActionSchema, {
                  description: 'The actions applied on the shipping method.',
                }),
              ),
            },
            { description: "The shipping method's details." },
          ),
        ]),
        { description: "The order's shipping methods." },
      ),
    ),
    currency_code: t.String({ title: 'currency_code', description: "The order's currency code." }),
    version: t.Number({
      title: 'version',
      description: "The order's version when this preview is applied.",
    }),
    id: t.String({ title: 'id', description: "The order's ID." }),
    region_id: t.String({
      title: 'region_id',
      description: "The ID of the order's associated region.",
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that placed the order.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel that the order was placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The order's display ID." }),
    ),
    shipping_address: t.Optional(AdminOrderAddressSchema),
    billing_address: t.Optional(AdminOrderAddressSchema),
    payment_collections: t.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The order's payment status.", default: undefined },
    ),
    fulfillments: t.Optional(
      t.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The order's fulfillment status.", default: undefined },
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The order's tax total, excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The order's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The order's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The order's discount or promotions total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The tax total of the order's gift card.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The tax total of the order's shipping.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    customer: t.Optional(AdminCustomerSchema),
    sales_channel: t.Optional(AdminSalesChannelSchema),
    status: t.String({ title: 'status', description: "The order's status." }),
    region: t.Optional(AdminRegionSchema),
    credit_lines: t.Optional(
      t.Array(OrderCreditLineSchema, { description: "The order preview's credit lines." }),
    ),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description: "The order preview's credit line total.",
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the order.',
      }),
    ),
  },
  {
    description:
      'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  },
)

export const AdminClaimPreviewResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema },
  {
    description:
      'The details of the claim, as well as a preview of the order when the claim is applied.',
  },
)

export const AdminClaimRequestResponseSchema = t.Object(
  { return: AdminReturnSchema, order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema },
  {
    description:
      'The details of the claim, its return, and a preview of the order when the claim is applied.',
  },
)

export const AdminClaimResponseSchema = t.Object(
  { claim: AdminClaimSchema },
  { description: "The claim's details." },
)

export const AdminClaimReturnPreviewResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  {
    description:
      "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  },
)

export const AdminClaimUpdateInboundShippingSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: "The shipping method's custom amount." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note only viewed by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the shipping method.' },
)

export const AdminClaimUpdateOutboundShippingSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: "The shipping method's custom amount." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note only viewed by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the shipping method.' },
)

export const AdminCollectionDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The collection's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'collection',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the collection was deleted.' }),
  },
  { description: 'The details of the deleted collection.' },
)

export const AdminCollectionListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned results.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    collections: t.Array(AdminCollectionSchema, {
      description: 'The list of product collections.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product collections.' },
)

export const AdminCollectionResponseSchema = t.Object(
  { collection: AdminCollectionSchema },
  { description: "The collection's details." },
)

export const RelationshipFilterConfigSchema = t.Object(
  {
    entity: t.String({
      title: 'entity',
      description: 'The entity the relationship filter is for.',
    }),
    value_field: t.String({
      title: 'value_field',
      description: "The relationship filter's value field.",
    }),
    display_field: t.String({
      title: 'display_field',
      description: "The relationship filter's display field.",
    }),
    multiple: t.Boolean({
      title: 'multiple',
      description: 'Whether the relationship filter allows multiple selections.',
    }),
    endpoint: t.String({ title: 'endpoint', description: "The relationship filter's endpoint." }),
    filter_key: t.Optional(
      t.String({ title: 'filter_key', description: "The relationship's filter key." }),
    ),
  },
  {
    description:
      "The filter's relationship details. Only available if the filter is a relationship filter.",
  },
)

export const AdminColumnSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The column's ID." }),
    name: t.String({
      title: 'name',
      description: "The column's name. This is displayed in the view header.",
    }),
    description: t.Optional(
      t.String({ title: 'description', description: "The column's description." }),
    ),
    field: t.String({ title: 'field', description: "The column's field in the entity." }),
    sortable: t.Boolean({ title: 'sortable', description: 'Whether the column is sortable.' }),
    hideable: t.Boolean({ title: 'hideable', description: 'Whether the column is hideable.' }),
    default_visible: t.Boolean({
      title: 'default_visible',
      description: 'Whether the column is visible by default.',
    }),
    data_type: t.UnionEnum(['string', 'number', 'boolean', 'object', 'date', 'currency', 'enum'], {
      description: "The data type of the column's value.",
      default: undefined,
    }),
    semantic_type: t.Optional(
      t.String({
        title: 'semantic_type',
        description: "The column's semantic type. It can be `computed`, or other primitive types.",
      }),
    ),
    context: t.Optional(
      t.String({
        title: 'context',
        description: "The column's context. It can be `display` or `generic`.",
      }),
    ),
    computed: t.Optional(
      t.Object(
        {
          type: t.String({ title: 'type', description: "The computed's type for rendering." }),
          required_fields: t.Array(
            t.String({
              title: 'required_fields',
              description: 'A required field in the computed column.',
            }),
            { description: 'The required fields in the computed column.' },
          ),
          optional_fields: t.Array(
            t.String({
              title: 'optional_fields',
              description: 'An optional field in the computed column.',
            }),
            { description: 'The optional fields in the computed column.' },
          ),
        },
        {
          description:
            "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
        },
      ),
    ),
    relationship: t.Optional(
      t.Object(
        {
          entity: t.String({ title: 'entity', description: 'The related entity.' }),
          field: t.String({ title: 'field', description: 'The field in the related entity.' }),
        },
        { description: 'The relationship details. Only available for relationship columns.' },
      ),
    ),
    default_order: t.Optional(
      t.Number({
        title: 'default_order',
        description: "The column's sort order in the default view configuration.",
      }),
    ),
    category: t.Optional(
      t.UnionEnum(['status', 'metadata', 'identifier', 'timestamp', 'metric', 'relationship'], {
        description: "The column's category.",
        default: undefined,
      }),
    ),
    render_mode: t.Optional(
      t.String({ title: 'render_mode', description: "The column's render mode." }),
    ),
    filter: t.Optional(
      t.Object(
        {
          enabled: t.Boolean({
            title: 'enabled',
            description: "Whether the column's filter is enabled.",
          }),
          operators: t.Optional(
            t.Array(
              t.String({ title: 'operators', description: "An operator for the column's filter." }),
              { description: "The filter's operators." },
            ),
          ),
          enumValues: t.Optional(
            t.Array(
              t.String({
                title: 'enumValues',
                description: "An enum value for the column's filter.",
              }),
              { description: "The filter's enum values, if the filter supports enums." },
            ),
          ),
          relationship: t.Optional(RelationshipFilterConfigSchema),
        },
        { description: "The column's filter." },
      ),
    ),
    source: t.Optional(
      t.Object(
        {
          module: t.String({ title: 'module', description: "The source's module." }),
          entity: t.String({ title: 'entity', description: "The source's entity." }),
        },
        {
          description:
            "The column's source details. Only available if the column is from a source.",
        },
      ),
    ),
    custom_label: t.Optional(
      t.Boolean({ title: 'custom_label', description: 'Whether the column has a custom label.' }),
    ),
    label_id: t.Optional(
      t.String({
        title: 'label_id',
        description: "The ID of the column's label, if it has a custom label.",
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: "The column's metadata." })),
  },
  { description: 'The details of a column in a view configuration.' },
)

export const AdminConfirmReceiveReturnSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to send the customer a notification about the confirmation.',
      }),
    ),
  },
  { description: "The confirmation's details." },
)

export const AdminConfirmReturnRequestSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to send the customer a notification about the confirmation.',
      }),
    ),
  },
  { description: "The confirmation's details." },
)

export const AdminCreateApiKeySchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The API key's title." }),
    type: t.UnionEnum(['publishable', 'secret'], {
      description:
        "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
      default: undefined,
    }),
  },
  { description: "The API key's details." },
)

export const AdminCreateShippingOptionTypeSchema = t.Object(
  {
    label: t.String({ title: 'label', description: "The type's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The type's description." }),
    ),
    code: t.String({ title: 'code', description: "The type's code." }),
  },
  { description: "The shipping option type's details." },
)

export const AdminCreateShippingOptionRuleSchema = t.Object(
  {
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'], {
      description: 'The operator used to check whether a rule applies.',
      default: undefined,
    }),
    attribute: t.String({
      example: 'customer_group',
      title: 'attribute',
      description: 'The name of a property or table that the rule applies to.',
    }),
    value: t.Union([
      t.String({
        example: 'cusgroup_123',
        title: 'value',
        description: 'A value of the attribute that enables this rule.',
      }),
      t.Array(
        t.String({
          example: 'cusgroup_123',
          title: 'value',
          description: 'A value of the attribute that enables this rule.',
        }),
        { description: 'Values of the attribute that enable this rule.' },
      ),
    ]),
  },
  { description: 'The details of the shipping option rule.' },
)

export const AdminCreateCalculatedShippingOptionSchema = t.Object(
  {
    price_type: t.UnionEnum(['calculated', 'flat'], {
      title: 'price_type',
      description: "The calculated shipping option's price type.",
      default: undefined,
    }),
    name: t.String({ title: 'name', description: "The calculated shipping option's name." }),
    service_zone_id: t.String({
      title: 'service_zone_id',
      description: 'The ID of the associated service zone.',
    }),
    shipping_profile_id: t.String({
      title: 'shipping_profile_id',
      description: 'The ID of the associated shipping profile.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
          description: "The calculated shipping option's data.",
        },
      ),
    ),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider handling this calculated shipping option.',
    }),
    type: t.Optional(AdminCreateShippingOptionTypeSchema),
    type_id: t.Optional(
      t.String({
        title: 'type_id',
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      }),
    ),
    rules: t.Optional(
      t.Array(AdminCreateShippingOptionRuleSchema, {
        description: "The calculated shipping option's rules.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        { description: "The shipping option's metadata, can hold custom key-value pairs." },
      ),
    ),
  },
  { description: "The calculated shipping option's details." },
)

export const AdminCreateClaimSchema = t.Object(
  {
    type: t.UnionEnum(['refund', 'replace'], {
      description: "The claim's type.",
      default: undefined,
    }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the claim is created for.',
    }),
    description: t.Optional(
      t.String({ title: 'description', description: "The claim's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: 'The ID of the associated return reason.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The claim's details." },
)

export const AdminCreateCustomerGroupSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The customer group's name." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer group's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The customer group's details." },
)

export const AdminCreateExchangeSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this exchange is created for.',
    }),
    description: t.Optional(
      t.String({ title: 'description', description: "The exchange's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The exchange's details." },
)

export const AdminCreateFlatRateShippingOptionSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The flat-rate shipping option's name." }),
    service_zone_id: t.String({
      title: 'service_zone_id',
      description: 'The ID of the associated service zone.',
    }),
    shipping_profile_id: t.String({
      title: 'shipping_profile_id',
      description: 'The ID of the associated shipping profile.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
          description:
            "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
        },
      ),
    ),
    price_type: t.UnionEnum(['flat', 'calculated'], {
      description:
        "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
      default: undefined,
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider handling this shipping option.',
    }),
    type: t.Optional(AdminCreateShippingOptionTypeSchema),
    prices: t.Array(
      t.Union([
        t.Object(
          {
            currency_code: t.String({
              example: 'usd',
              title: 'currency_code',
              description: "The price's currency code.",
            }),
            amount: t.Number({ title: 'amount', description: "The price's amount." }),
            rules: t.Optional(
              t.Array(
                t.Object(
                  {
                    attribute: t.String({
                      title: 'attribute',
                      description: "The rule's attribute.",
                    }),
                    operator: t.UnionEnum(['gt', 'lt', 'eq', 'lte', 'gte'], {
                      description: "The rule's operator.",
                      default: undefined,
                    }),
                    value: t.Number({ title: 'value', description: "The rule's value." }),
                  },
                  { description: "The rule's details." },
                ),
                { description: "The price's rules." },
              ),
            ),
          },
          { description: "The price's details." },
        ),
        t.Object(
          {
            region_id: t.String({
              title: 'region_id',
              description: 'The ID of the region this price is used in.',
            }),
            amount: t.Number({ title: 'amount', description: "The price's amount." }),
            rules: t.Optional(
              t.Array(
                t.Object(
                  {
                    attribute: t.String({
                      title: 'attribute',
                      description: "The rule's attribute.",
                    }),
                    operator: t.UnionEnum(['gt', 'lt', 'eq', 'lte', 'gte'], {
                      description: "The rule's operator.",
                      default: undefined,
                    }),
                    value: t.Number({ title: 'value', description: "The rule's value." }),
                  },
                  { description: "The rule's details." },
                ),
                { description: "The price's rules." },
              ),
            ),
          },
          { description: "The price's details." },
        ),
      ]),
      { description: "The shipping option's prices." },
    ),
    type_id: t.Optional(
      t.String({
        title: 'type_id',
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      }),
    ),
    rules: t.Optional(
      t.Array(AdminCreateShippingOptionRuleSchema, { description: "The shipping option's rules." }),
    ),
    metadata: t.Optional(t.Object({}, { description: "The shipping option's metadata." })),
  },
  { description: "The flat rate shipping option's details." },
)

export const AdminFulfillmentDeliveryAddressSchema = t.Object(
  {
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The customer's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The customer's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    company: t.Optional(
      t.String({ title: 'company', description: "The delivery address's company." }),
    ),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The delivery address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The delivery address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The delivery address's city." })),
    country_code: t.Optional(
      t.String({ title: 'country_code', description: "The delivery address's country code." }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The delivery address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The delivery address's postal code." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The delivery address's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The address to deliver the items to.' },
)

export const AdminCreateFulfillmentItemSchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The item's title." }),
    sku: t.String({ title: 'sku', description: "The item's SKU." }),
    quantity: t.Number({ title: 'quantity', description: 'The quantity to fulfill of the item.' }),
    barcode: t.String({ title: 'barcode', description: "The item's barcode." }),
    line_item_id: t.Optional(
      t.String({ title: 'line_item_id', description: 'The ID of the associated line item.' }),
    ),
    inventory_item_id: t.Optional(
      t.String({
        title: 'inventory_item_id',
        description: 'The ID of the inventory item associated with the underlying variant.',
      }),
    ),
  },
  { description: 'An item to fulfill.' },
)

export const AdminCreateFulfillmentLabelSchema = t.Object(
  {
    tracking_number: t.String({
      title: 'tracking_number',
      description: "The label's tracking number.",
    }),
    tracking_url: t.String({ title: 'tracking_url', description: "The label's tracking URL." }),
    label_url: t.String({ title: 'label_url', description: "The label's URL." }),
  },
  { description: 'Details of the fulfillment label to create.' },
)

export const AdminCreateFulfillmentSchema = t.Object(
  {
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the items are fulfilled from.',
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the provider handling this fulfillment.',
    }),
    delivery_address: AdminFulfillmentDeliveryAddressSchema,
    items: t.Array(AdminCreateFulfillmentItemSchema, { description: 'The items to fulfill.' }),
    labels: t.Array(AdminCreateFulfillmentLabelSchema, {
      description: "The labels for the fulfillment's shipments.",
    }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this fulfillment is created for.',
    }),
    shipping_option_id: t.Optional(
      t.String({
        title: 'shipping_option_id',
        description: 'The ID of the shipping option used in the order.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
            description: 'Learn more about the data property.',
          },
          description: 'Any data useful for the fulfillment provider to handle the fulfillment.',
        },
      ),
    ),
    packed_at: t.Optional(
      t.Date({ title: 'packed_at', description: 'The date and time the fulfillment was packed.' }),
    ),
    shipped_at: t.Optional(
      t.Date({
        title: 'shipped_at',
        description: 'The date and time the fulfillment was shipped.',
      }),
    ),
    delivered_at: t.Optional(
      t.Date({
        title: 'delivered_at',
        description: 'The date and time the fulfillment was delivered.',
      }),
    ),
    canceled_at: t.Optional(
      t.Date({
        title: 'canceled_at',
        description: 'The date and time the fulfillment was canceled.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The fulfillment's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The filfillment's details." },
)

export const AdminCreateFulfillmentSetServiceZoneSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The service zone's name." }),
    geo_zones: t.Array(
      t.Union([
        t.Object(
          {
            metadata: t.Object(
              {},
              {
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
                description: "The geo zone's metadata.",
              },
            ),
            country_code: t.String({
              title: 'country_code',
              description: "The geo zone's country code.",
            }),
            type: t.String({
              title: 'type',
              description: "The geo zone's type.",
              default: 'country',
            }),
          },
          { description: 'A country geo zone.' },
        ),
        t.Object(
          {
            metadata: t.Object(
              {},
              {
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
                description: "The geo zone's metadata.",
              },
            ),
            country_code: t.String({
              title: 'country_code',
              description: "The geo zone's country code.",
            }),
            type: t.String({
              title: 'type',
              description: "The geo zone's type.",
              default: 'province',
            }),
            province_code: t.String({
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
              example: 'us-ca',
              title: 'province_code',
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
            }),
          },
          { description: 'A province geo zone.' },
        ),
        t.Object(
          {
            metadata: t.Object(
              {},
              {
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
                description: "The geo zone's metadata.",
              },
            ),
            country_code: t.String({
              title: 'country_code',
              description: "The geo zone's country code.",
            }),
            type: t.String({ title: 'type', description: "The geo zone's type.", default: 'city' }),
            province_code: t.String({
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
              example: 'us-ca',
              title: 'province_code',
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
            }),
            city: t.String({ title: 'city', description: "The geo zone's city." }),
          },
          { description: 'A city geo zone' },
        ),
        t.Object(
          {
            metadata: t.Object(
              {},
              {
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
                description: "The geo zone's metadata.",
              },
            ),
            country_code: t.String({
              title: 'country_code',
              description: "The geo zone's country code.",
            }),
            type: t.String({ title: 'type', description: "The geo zone's type.", default: 'zip' }),
            province_code: t.String({
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
              example: 'us-ca',
              title: 'province_code',
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
            }),
            city: t.String({ title: 'city', description: "The geo zone's city." }),
            postal_expression: t.Object(
              {},
              { description: "The geo zone's postal expression or ZIP code." },
            ),
          },
          { description: 'A ZIP geo zone.' },
        ),
      ]),
      { description: "The service zone's geo zones." },
    ),
  },
  { description: 'Details of the service zone to create for the fulfillment set.' },
)

export const AdminCreateFulfillmentShipmentSchema = t.Object(
  { labels: t.Array(AdminCreateFulfillmentLabelSchema, { description: "The shipment's labels." }) },
  { description: 'Details of the shipment to create for a fulfillment.' },
)

export const AdminCreateGiftCardParamsSchema = t.Object(
  {
    code: t.String({ title: 'code', description: "The gift card's code." }),
    value: t.Number({ example: 20, title: 'value', description: "The gift card's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The gift card's currency code.",
    }),
    expires_at: t.String({
      title: 'expires_at',
      description: 'The date the gift card expires at.',
    }),
    reference_id: t.String({ title: 'reference_id', description: "The gift card's reference ID." }),
    reference: t.String({ title: 'reference', description: "The gift card's reference." }),
    line_item_id: t.String({
      title: 'line_item_id',
      description: 'The ID of the line item associated with the gift card.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer associated with the gift card.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The gift card's metadata, can hold custom key-value pairs.",
      },
    ),
  },
  { description: 'The details of the gift card to create.' },
)

export const AdminCreateInventoryItemSchema = t.Object(
  {
    sku: t.Optional(t.String({ title: 'sku', description: "The inventory item's SKU." })),
    hs_code: t.Optional(
      t.String({ title: 'hs_code', description: "The inventory item's HS code." }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The inventory item's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The inventory item's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The inventory item's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The inventory item's width." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The inventory item's origin country." }),
    ),
    mid_code: t.Optional(
      t.String({ title: 'mid_code', description: "The inventory item's mid code." }),
    ),
    material: t.Optional(
      t.String({ title: 'material', description: "The inventory item's material." }),
    ),
    title: t.Optional(t.String({ title: 'title', description: "The inventory item's title." })),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'The description of the variant associated with the inventory item.',
      }),
    ),
    requires_shipping: t.Optional(
      t.Boolean({ title: 'requires_shipping', description: 'Whether the item requires shipping.' }),
    ),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The inventory item's thumbnail." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The inventory item's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    location_levels: t.Optional(
      t.Array(AdminBatchCreateInventoryItemLocationLevelsSchema, {
        description: "The inventory item's location levels.",
      }),
    ),
    unit_of_measure: t.Optional(
      t.String({
        example: 'kg',
        title: 'unit_of_measure',
        description: "The inventory item's unit of measure.",
      }),
    ),
  },
  { description: "The inventory item's details." },
)

export const AdminCreateOrderCreditLineSchema = t.Object(
  {
    amount: t.Number({
      example: 100,
      title: 'amount',
      description: 'The amount of the credit line.',
    }),
    reference: t.String({
      example: 'order',
      title: 'reference',
      description: 'The name of the table that the credit line is referencing.',
    }),
    reference_id: t.String({
      example: 'order_123',
      title: 'reference_id',
      description: 'The ID of a record in the table that the credit line is referencing.',
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The credit line's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of a credit line to add to an order.' },
)

export const AdminCreatePaymentCollectionSchema = t.Object(
  {
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    amount: t.Number({ title: 'amount', description: 'The amount to be paid.' }),
  },
  { description: "The payment collection's details." },
)

export const AdminCreatePriceListPriceSchema = t.Object(
  {
    currency_code: t.String({ title: 'currency_code', description: "The price's currency code." }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    variant_id: t.String({
      title: 'variant_id',
      description: 'The ID of the product variant this price is for.',
    }),
    min_quantity: t.Optional(
      t.Number({
        title: 'min_quantity',
        description: 'The minimum quantity required in the cart for this price to be applied.',
      }),
    ),
    max_quantity: t.Optional(
      t.Number({
        title: 'max_quantity',
        description:
          "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
      }),
    ),
    rules: t.Optional(
      t.Object({}, { example: { region_id: 'reg_123' }, description: "The price's rules." }),
    ),
  },
  { description: 'The details of a price to be created within a price list.' },
)

export const AdminCreatePriceListSchema = t.Object(
  {
    title: t.String({ title: 'title', description: "The price list's title." }),
    description: t.String({ title: 'description', description: "The price list's description." }),
    starts_at: t.Optional(
      t.Date({ title: 'starts_at', description: 'The date and time the price list starts at.' }),
    ),
    ends_at: t.Optional(
      t.Date({ title: 'ends_at', description: 'The date and time the price list ends at.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'draft'], {
        description: "The price list's status.",
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['sale', 'override'], {
        description: "The price list's type.",
        default: undefined,
      }),
    ),
    rules: t.Optional(
      t.Object(
        {},
        { example: { product_category_id: 'pcat_123' }, description: "The price list's rules." },
      ),
    ),
    prices: t.Optional(
      t.Array(AdminCreatePriceListPriceSchema, { description: "The price list's prices." }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { description: "The price list's details." },
)

export const AdminCreatePricePreferenceSchema = t.Object(
  {
    attribute: t.String({
      example: 'currency_code',
      title: 'attribute',
      description: 'The name of the attribute the price preference applies on.',
    }),
    value: t.String({ example: 'usd', title: 'value', description: "The attribute's value." }),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description:
          'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
      }),
    ),
  },
  { description: "The price preference's details." },
)

export const AdminCreateProductCategorySchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The product category's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The product category's description." }),
    ),
    handle: t.Optional(
      t.String({ title: 'handle', description: "The product category's handle." }),
    ),
    is_internal: t.Optional(
      t.Boolean({
        title: 'is_internal',
        description: 'Whether the product category is only used and seen by admin users.',
      }),
    ),
    is_active: t.Optional(
      t.Boolean({ title: 'is_active', description: 'Whether the product category is active.' }),
    ),
    parent_category_id: t.Optional(
      t.String({
        title: 'parent_category_id',
        description: "The ID of a category that's the parent of this one.",
      }),
    ),
    rank: t.Optional(
      t.Number({
        title: 'rank',
        description: 'The sorting order of the product category among sibling categories.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product category's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product category in an external or third-party system.',
      }),
    ),
  },
  { description: "The product category's details." },
)

export const AdminCreateProductTagSchema = t.Object(
  {
    value: t.String({ title: 'value', description: "The product tag's value." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product tag's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product tag in an external or third-party system.',
      }),
    ),
  },
  { description: "The product tag's details." },
)

export const AdminCreateProductTypeSchema = t.Object(
  {
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    value: t.String({ title: 'value', description: "The product type's value." }),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product type in an external or third-party system.',
      }),
    ),
  },
  { description: 'The details of the product type to create.' },
)

export const AdminCreatePromotionRuleSchema = t.Object(
  {
    operator: t.UnionEnum(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in'], {
      description:
        "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
      default: undefined,
    }),
    description: t.Optional(
      t.String({ title: 'description', description: "The rule's description." }),
    ),
    attribute: t.String({
      example: 'items.product.id',
      title: 'attribute',
      description:
        'The attribute to compare against when checking whether a promotion can be applied on a cart.',
    }),
    values: t.Union([
      t.String({ example: 'prod_123', title: 'values', description: "The attribute's value." }),
      t.Array(
        t.String({ example: 'prod_123', title: 'values', description: 'An attribute value.' }),
        { description: 'The allowed attribute values.' },
      ),
    ]),
  },
  { description: "The promotion rule's details." },
)

export const AdminCreatePropertyLabelSchema = t.Object(
  {
    entity: t.String({
      title: 'entity',
      description: 'The name of the entity the property label belongs to.',
    }),
    property: t.String({ title: 'property', description: 'The property the label is for.' }),
    label: t.String({ title: 'label', description: 'The label to use for the property.' }),
    description: t.Optional(
      t.String({ title: 'description', description: 'The description of the property label.' }),
    ),
  },
  { description: 'The details of a property label to create.' },
)

export const AdminCreateRefundReasonSchema = t.Object(
  {
    label: t.String({ title: 'label', description: "The refund reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The refund reason's description." }),
    ),
    code: t.String({ title: 'code', description: "The refund reason's code." }),
  },
  { description: "The refund reason's details." },
)

export const AdminCreateRegionSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The region's name." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The region's currency code.",
    }),
    countries: t.Optional(
      t.Array(t.String({ example: 'us', title: 'countries', description: 'A country code.' }), {
        description: "The region's countries.",
      }),
    ),
    automatic_taxes: t.Optional(
      t.Boolean({
        title: 'automatic_taxes',
        description: 'Whether taxes are calculated automatically during checkout in this region.',
      }),
    ),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description: 'Whether prices in this region are tax inclusive.',
      }),
    ),
    payment_providers: t.Optional(
      t.Array(
        t.String({
          example: 'pp_stripe_stripe',
          title: 'payment_providers',
          description: "A payment provider's ID.",
        }),
        { description: 'The payment providers enabled in this region.' },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The region's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The region's details." },
)

export const AdminCreateReservationSchema = t.Object(
  {
    line_item_id: t.Optional(
      t.String({
        title: 'line_item_id',
        description: 'The ID of the line item this reservation is created for.',
      }),
    ),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the quantity is reserved from.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: "The ID of the inventory item associated with the line item's variant.",
    }),
    quantity: t.Number({ title: 'quantity', description: 'The reserved quantity.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The reservation's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The reservation's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The reservation's details." },
)

export const AdminCreateReturnReasonSchema = t.Object(
  {
    value: t.String({ title: 'value', description: "The return reason's value." }),
    label: t.String({ title: 'label', description: "The return reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The return reason's description." }),
    ),
    parent_return_reason_id: t.Optional(
      t.String({
        title: 'parent_return_reason_id',
        description: 'The ID of the parent return reason.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the return reason to create.' },
)

export const AdminCreateSalesChannelSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The sales channel's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The sales channel's description." }),
    ),
    is_disabled: t.Optional(
      t.Boolean({ title: 'is_disabled', description: 'Whether the sales channel is disabled.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The sales channel's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The sales channel's details." },
)

export const AdminCreateShippingProfileSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The shipping profile's name." }),
    type: t.String({ title: 'type', description: "The shipping profile's type." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping profile's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping profile's details." },
)

export const AdminUpsertStockLocationAddressSchema = t.Object(
  {
    address_1: t.String({ title: 'address_1', description: "The address's first line." }),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    country_code: t.String({
      example: 'usd',
      title: 'country_code',
      description: "The address's country code.",
    }),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: "The address's metadata." })),
  },
  { description: 'The details of the stock location address to create.' },
)

export const AdminCreateStockLocationSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The stock location's name." }),
    address_id: t.Optional(
      t.String({ title: 'address_id', description: "The ID of the stock location's address." }),
    ),
    address: t.Optional(AdminUpsertStockLocationAddressSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The stock location's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The stock location's details." },
)

export const AdminCreateStockLocationFulfillmentSetSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The fulfillment set's name." }),
    type: t.String({ title: 'type', description: "The fulfillment set's type." }),
  },
  { description: 'The fulfillment set to create.' },
)

export const AdminCreateStoreCreditAccountSchema = t.Object(
  {
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The store credit account's currency code.",
    }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The store credit account's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the store credit account to create.' },
)

export const AdminCreateTaxRateRuleSchema = t.Object(
  {
    reference: t.String({
      example: 'product_type',
      title: 'reference',
      description: 'The name of a table in the database that this rule points to.',
    }),
    reference_id: t.String({
      example: 'ptype_123',
      title: 'reference_id',
      description: 'The ID of a record in the table specified in reference.',
    }),
  },
  { description: "The tax rate rule's details." },
)

export const AdminCreateTaxRateSchema = t.Object(
  {
    name: t.String({ example: 'VAT', title: 'name', description: "The tax rate's name." }),
    tax_region_id: t.String({
      title: 'tax_region_id',
      description: 'The ID of the tax region this rate belongs to.',
    }),
    rate: t.Optional(t.Number({ example: 10, title: 'rate', description: 'The rate to charge.' })),
    code: t.String({ title: 'code', description: 'The code the tax rate is identified by.' }),
    rules: t.Optional(
      t.Array(AdminCreateTaxRateRuleSchema, { description: "The tax rate's rules." }),
    ),
    is_default: t.Optional(
      t.Boolean({
        title: 'is_default',
        description: 'Whether the tax rate is the default in its tax region.',
      }),
    ),
    is_combinable: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
        title: 'is_combinable',
        description: 'Whether the tax rate should be combined with parent rates.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tax rate's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The tax rate's details." },
)

export const AdminCreateTaxRegionSchema = t.Object(
  {
    country_code: t.String({
      example: 'us',
      title: 'country_code',
      description: "The tax region's country code.",
    }),
    province_code: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province_code',
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    parent_id: t.Optional(
      t.String({ title: 'parent_id', description: 'The ID of the parent tax region.' }),
    ),
    default_tax_rate: t.Optional(
      t.Object(
        {
          rate: t.Optional(
            t.Number({ example: 10, title: 'rate', description: 'The rate to charge.' }),
          ),
          code: t.String({ title: 'code', description: 'The code the tax rate is identified by' }),
          name: t.String({
            example: 'VAT',
            title: 'name',
            description: "The default tax rate's name.",
          }),
          is_combinable: t.Optional(
            t.Boolean({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
              },
              description: 'Whether the tax rate should be combined with parent rates.',
            }),
          ),
          metadata: t.Optional(
            t.Object(
              {},
              {
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
                description:
                  "The default tax rate's metadata, used to store custom key-value pairs.",
              },
            ),
          ),
        },
        { description: "The tax region's default tax rate." },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tax region's metadata, used to store custom key-value pairs.",
        },
      ),
    ),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description:
          'The ID of the tax provider used to calculate the tax rate in this tax region.',
      }),
    ),
  },
  { description: "The tax region's details." },
)

export const AdminCreateTranslationSchema = t.Object(
  {
    reference: t.String({
      example: 'product',
      title: 'reference',
      description: 'The resource that the translation belongs to.',
    }),
    reference_id: t.String({
      example: 'prod_123',
      title: 'reference_id',
      description:
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
    }),
    locale_code: t.String({
      example: 'fr-FR',
      title: 'locale_code',
      description: "The translation's locale code in BCP 47 format.",
    }),
    translations: t.Object(
      {},
      {
        example: { title: 'Chaussures', description: 'Des chaussures élégantes.' },
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
      },
    ),
  },
  { description: "The translation's details." },
)

export const AdminCreateVariantInventoryItemSchema = t.Object(
  {
    required_quantity: t.Number({
      title: 'required_quantity',
      description: 'The quantity of the variant in the inventory item.',
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: "The inventory item's ID.",
    }),
  },
  { description: 'The details of the variant-inventory item association.' },
)

export const AdminCreateViewConfigurationSchema = t.Object(
  {
    is_system_default: t.Optional(
      t.Boolean({
        title: 'is_system_default',
        description:
          "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
      }),
    ),
    set_active: t.Optional(
      t.Boolean({ title: 'set_active', description: 'Whether the view is set as active.' }),
    ),
    configuration: t.Optional(
      t.Object(
        {
          visible_columns: t.Array(
            t.String({ title: 'visible_columns', description: "The visible column's name." }),
            { description: "The configuration's visible columns." },
          ),
          column_order: t.Array(
            t.String({ title: 'column_order', description: "The column's name." }),
            { description: 'The columns in the order they should be displayed.' },
          ),
          search: t.Optional(
            t.String({ title: 'search', description: 'The search query used in the view.' }),
          ),
          column_widths: t.Optional(
            t.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: t.Optional(t.Object({}, { description: 'The filters applied to the view.' })),
          sorting: t.Optional(
            t.Object(
              {
                id: t.String({ title: 'id', description: 'The ID of the sorting column.' }),
                desc: t.Boolean({
                  title: 'desc',
                  description: 'Whether the sorting is descending.',
                }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
        },
        { description: "The view's configuration." },
      ),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The view's name." })),
  },
  { description: 'The details of a view configuration to create.' },
)

export const AdminCreateWorkflowsAsyncResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description: "The workflows execution's transaction ID.",
    }),
    step_id: t.String({
      title: 'step_id',
      description: 'The ID of the step whose status was changed.',
    }),
    response: t.Optional(t.Unknown()),
    compensate_input: t.Optional(t.Unknown()),
    action: t.Optional(
      t.UnionEnum(['invoke', 'compensate'], {
        description: 'Whether to invoke or compensate the step.',
        default: undefined,
      }),
    ),
  },
  { description: "The details of changing a workflow execution's step status." },
)

export const AdminCreateWorkflowsRunSchema = t.Object(
  {
    input: t.Optional(t.Unknown()),
    transaction_id: t.Optional(
      t.String({
        title: 'transaction_id',
        description: "The ID of the workflow execution's transaction.",
      }),
    ),
  },
  { description: 'The details of the workflow to execute.' },
)

export const AdminCreditStoreCreditAccountParamsSchema = t.Object(
  {
    amount: t.Number({
      title: 'amount',
      description: 'The amount to credit the store credit account with.',
    }),
    note: t.Optional(
      t.String({
        title: 'note',
        description: 'An additional note to add to the store credit transaction.',
      }),
    ),
  },
  { description: 'The details of crediting a store credit account.' },
)

export const AdminCurrencySchema = t.Object(
  {
    code: t.String({ example: 'usd', title: 'code', description: "The currency's code." }),
    symbol: t.String({ example: '$', title: 'symbol', description: "The currency's symbol." }),
    symbol_native: t.String({
      example: '$',
      title: 'symbol_native',
      description: "The currency's native symbol, if different than the symbol.",
    }),
    name: t.String({ title: 'name', description: "The currency's name." }),
    decimal_digits: t.Number({
      title: 'decimal_digits',
      description: 'The number of digits after the decimal for prices in this currency.',
    }),
    rounding: t.Number({
      title: 'rounding',
      description: 'The rounding percision applied on prices in this currency.',
    }),
    created_at: t.Date({ title: 'created_at', description: "The currency's creation date." }),
    updated_at: t.Date({ title: 'updated_at', description: "The currency's update date." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The currency's deletion date." }),
  },
  { description: "The currency's currencies." },
)

export const AdminCurrencyListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    currencies: t.Array(AdminCurrencySchema, { description: 'The list of currencies.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of currencies.' },
)

export const AdminCurrencyResponseSchema = t.Object(
  { currency: AdminCurrencySchema },
  { description: "The currency's details." },
)

export const AdminCustomerAddressResponseSchema = t.Object(
  { address: AdminCustomerAddressSchema },
  { description: "The address's details." },
)

export const AdminCustomerGroupResponseSchema = t.Object(
  { customer_group: AdminCustomerGroupSchema },
  { description: "The customer group's details." },
)

export const AdminCustomerInGroupFiltersSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a customer's ID." }),
        t.Array(t.String({ title: 'id', description: "A customer's ID." }), {
          description: 'Filter by customer IDs.',
        }),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({ format: 'email', title: 'email', description: "Filter by a customer's email." }),
        t.Array(t.String({ format: 'email', title: 'email', description: "A customer's email." }), {
          description: 'Filter by customer emails.',
        }),
        t.Object(
          {
            $and: t.Optional(
              t.Array(t.Object({}), {
                title: '$and',
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
            $or: t.Optional(
              t.Array(t.Object({}), {
                title: '$or',
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
            $eq: t.Optional(
              t.Union([
                t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                  description: 'Filter by exact matches',
                }),
              ]),
            ),
            $ne: t.Optional(
              t.String({
                title: '$ne',
                description: 'Filter by values not equal to this parameter.',
              }),
            ),
            $in: t.Optional(
              t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
                description: 'Filter by values in this array.',
              }),
            ),
            $nin: t.Optional(
              t.Array(
                t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
                { description: 'Filter by values not in this array.' },
              ),
            ),
            $not: t.Optional(
              t.Union([
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                t.Object(
                  {},
                  {
                    description: 'Filter by values not matching the conditions in this parameter.',
                  },
                ),
                t.Array(
                  t.String({
                    title: '$not',
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  {
                    description: 'Filter by values not matching the conditions in this parameter.',
                  },
                ),
              ]),
            ),
            $gt: t.Optional(
              t.String({
                title: '$gt',
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              }),
            ),
            $gte: t.Optional(
              t.String({
                title: '$gte',
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              }),
            ),
            $lt: t.Optional(
              t.String({
                title: '$lt',
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              }),
            ),
            $lte: t.Optional(
              t.String({
                title: '$lte',
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              }),
            ),
            $like: t.Optional(
              t.String({
                title: '$like',
                description: 'Apply a `like` filter. Useful for strings only.',
              }),
            ),
            $re: t.Optional(
              t.String({
                title: '$re',
                description: 'Apply a regex filter. Useful for strings only.',
              }),
            ),
            $ilike: t.Optional(
              t.String({
                title: '$ilike',
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              }),
            ),
            $fulltext: t.Optional(
              t.String({
                title: '$fulltext',
                description: 'Filter to apply on full-text properties.',
              }),
            ),
            $overlap: t.Optional(
              t.Array(
                t.String({
                  title: '$overlap',
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
                { description: 'Filter arrays that have overlapping values with this parameter.' },
              ),
            ),
            $contains: t.Optional(
              t.Array(
                t.String({
                  title: '$contains',
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
                { description: 'Filter arrays that contain some of the values of this parameter.' },
              ),
            ),
            $contained: t.Optional(
              t.Array(
                t.String({
                  title: '$contained',
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
                { description: 'Filter arrays that contain all values of this parameter.' },
              ),
            ),
            $exists: t.Optional(
              t.Boolean({
                title: '$exists',
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              }),
            ),
          },
          { description: "Apply filters on the customer's email." },
        ),
      ]),
    ),
    default_billing_address_id: t.Optional(
      t.Union([
        t.String({
          title: 'default_billing_address_id',
          description: "Filter by the ID of a customer's default billing address.",
        }),
        t.Array(
          t.String({
            title: 'default_billing_address_id',
            description: "The ID of a customer's default billing address.",
          }),
          { description: "Filter by the IDs of a customers' default billing address." },
        ),
      ]),
    ),
    default_shipping_address_id: t.Optional(
      t.Union([
        t.String({
          title: 'default_shipping_address_id',
          description: "Filter by the ID of a customer's default shipping address.",
        }),
        t.Array(
          t.String({
            title: 'default_shipping_address_id',
            description: "The ID of a customer's default shipping address.",
          }),
          { description: "Filter by the IDs of a customers' default shipping address." },
        ),
      ]),
    ),
    company_name: t.Optional(
      t.Union([
        t.String({ title: 'company_name', description: "Filter by a customer's company name." }),
        t.Array(t.String({ title: 'company_name', description: 'A company name.' }), {
          description: "Filter by customers' company names.",
        }),
      ]),
    ),
    first_name: t.Optional(
      t.Union([
        t.String({ title: 'first_name', description: "Filter by a customer's first name." }),
        t.Array(t.String({ title: 'first_name', description: 'A first name.' }), {
          description: "Filter by customers' first names.",
        }),
      ]),
    ),
    last_name: t.Optional(
      t.Union([
        t.String({ title: 'last_name', description: "Filter by a customer's last name." }),
        t.Array(t.String({ title: 'last_name', description: 'A last name.' }), {
          description: "Filter by customers' last names.",
        }),
      ]),
    ),
    created_by: t.Optional(
      t.Union([
        t.String({
          title: 'created_by',
          description:
            'Filter by the ID of a user to retrieve the groups of the customers they created.',
        }),
        t.Array(t.String({ title: 'created_by', description: "A user's ID." }), {
          description:
            'Filter by the ID of users to retrieve the groups of the customers they created.',
        }),
      ]),
    ),
    created_at: t.Optional(
      t.Object(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by exact matches',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.Object(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's update date." },
      ),
    ),
    deleted_at: t.Optional(
      t.Object(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's deletion date." },
      ),
    ),
  },
  { description: 'Filters to apply on customers to retrieve their groups.' },
)

export const AdminCustomerResponseSchema = t.Object(
  { customer: AdminCustomerSchema },
  { description: "The customer's details." },
)

export const AdminDebitStoreCreditAccountParamsSchema = t.Object(
  {
    amount: t.Number({
      title: 'amount',
      description:
        "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
    }),
    note: t.Optional(
      t.String({
        title: 'note',
        description: 'An additional note to add to the store credit transaction.',
      }),
    ),
  },
  { description: 'The details of debiting a store credit account.' },
)

export const AdminDeletePaymentCollectionResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment collection's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the object that was deleted.',
      default: 'payment-collection',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the object was deleted.' }),
  },
  { description: 'The result of deleting the payment collection.' },
)

export const AdminDismissItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: 'The ID of the item in the order.' }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The items details.' },
      ),
    ),
  },
  { description: 'The items details.' },
)

export const AdminDraftOrderSchema = t.Object(
  {
    payment_collections: t.Array(AdminPaymentCollectionSchema, {
      description: "The draft order's payment collections.",
    }),
    fulfillments: t.Optional(
      t.Array(AdminOrderFulfillmentSchema, { description: "The draft order's fulfillments." }),
    ),
    sales_channel: t.Optional(AdminSalesChannelSchema),
    customer: t.Optional(AdminCustomerSchema),
    shipping_address: t.Optional(AdminOrderAddressSchema),
    billing_address: t.Optional(AdminOrderAddressSchema),
    items: t.Array(AdminOrderLineItemSchema, { description: "The draft order's items." }),
    shipping_methods: t.Array(AdminOrderShippingMethodSchema, {
      description: "The draft order's shipping methods.",
    }),
    status: t.String({ title: 'status', description: "The draft order's status." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The draft order's currency code.",
    }),
    id: t.String({ title: 'id', description: "The draft order's ID." }),
    version: t.Number({ title: 'version', description: "The draft order's version." }),
    region_id: t.String({
      title: 'region_id',
      description: 'The ID of the region associated with the draft order.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that the draft order belongs to.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel that the draft order is placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The customer email associated with the draft order.',
    }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The draft order's display ID." }),
    ),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The draft order's payment status.", default: undefined },
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The draft order's fulfillment status.", default: undefined },
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The draft order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The draft order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the draft order was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the draft order was updated.',
    }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The total of the draft order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description: "The total of the draft order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The tax total of the draft order's items excluding promotions.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The total of the draft order's items including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The total of the draft order's items excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The tax total of the draft order's items including promotions.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The draft order's total excluding promotions, including taxes.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The draft order's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The draft order's tax total, excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The draft order's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The draft order's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The draft order's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The draft order's discount or promotions total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: "The tax total of draft order's discount or promotion.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The draft order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The tax total of the draft order's gift card.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The draft order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The draft order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The tax total of the draft order's shipping.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description: "The draft order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description: "The draft order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The tax total of the draft order's shipping excluding promotions.",
    }),
    region: t.Optional(AdminRegionSchema),
    credit_lines: t.Optional(
      t.Array(OrderCreditLineSchema, { description: "The draft order's credit lines." }),
    ),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description: "The draft order's credit line total.",
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description: "The total discount amount applied on the draft order's items.",
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description: "The total discount amount applied on the draft order's shipping.",
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the draft order.',
      }),
    ),
  },
  { description: "The draft order's details." },
)

export const AdminDraftOrderListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items retrieved.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total count of items available.' }),
    draft_orders: t.Array(AdminDraftOrderSchema, { description: 'The list of draft orders.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The list of draft orders with pagination fields.' },
)

export const AdminDraftOrderParamsSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
  },
  { description: 'The parameters for retrieving draft orders.' },
)

export const AdminDraftOrderPreviewSchema = t.Object(
  {
    return_requested_total: t.Number({
      title: 'return_requested_total',
      description: 'The total of the requested return.',
    }),
    order_change: AdminOrderChangeSchema,
    items: t.Array(AdminOrderLinePreviewSchema, { description: "The order's items." }),
    shipping_methods: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderShippingMethodSchema,
          t.Object(
            {
              actions: t.Optional(
                t.Array(BaseOrderChangeActionSchema, {
                  description: 'The actions applied on the shipping method.',
                }),
              ),
            },
            { description: "The shipping method's details." },
          ),
        ]),
        { description: "The order's shipping methods." },
      ),
    ),
    currency_code: t.String({ title: 'currency_code', description: "The order's currency code." }),
    version: t.Number({
      title: 'version',
      description: "The order's version when this preview is applied.",
    }),
    id: t.String({ title: 'id', description: "The order's ID." }),
    region_id: t.String({
      title: 'region_id',
      description: "The ID of the order's associated region.",
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that placed the order.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel that the order was placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The order's display ID." }),
    ),
    shipping_address: t.Optional(AdminOrderAddressSchema),
    billing_address: t.Optional(AdminOrderAddressSchema),
    payment_collections: t.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The order's payment status.", default: undefined },
    ),
    fulfillments: t.Optional(
      t.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The order's fulfillment status.", default: undefined },
    ),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The order's tax total, excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The order's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The order's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: "The order's discount or promotions total.",
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The tax total of the order's gift card.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The tax total of the order's shipping.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    customer: t.Optional(AdminCustomerSchema),
    sales_channel: t.Optional(AdminSalesChannelSchema),
    status: t.String({ title: 'status', description: "The order's status." }),
    region: t.Optional(AdminRegionSchema),
    credit_lines: t.Optional(
      t.Array(OrderCreditLineSchema, { description: "The order preview's credit lines." }),
    ),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description: "The draft order preview's credit line total.",
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description: "The total discount amount applied on the draft order's items.",
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description: "The total discount amount applied on the draft order's shipping.",
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the draft order.',
      }),
    ),
  },
  { description: "The draft order preview's details." },
)

export const AdminDraftOrderPreviewResponseSchema = t.Object(
  { draft_order_preview: AdminDraftOrderPreviewSchema },
  { description: 'The details of the preview on the draft order.' },
)

export const AdminDraftOrderResponseSchema = t.Object(
  { draft_order: AdminDraftOrderSchema },
  { description: "The draft order's details." },
)

export const AdminEntityInfoSchema = t.Object(
  {
    name: t.String({ title: 'name', description: "The entity's name." }),
    pluralName: t.String({ title: 'pluralName', description: "The entity's plural name." }),
    module: t.String({ title: 'module', description: 'The module the entity belongs to.' }),
    propertyCount: t.Number({
      title: 'propertyCount',
      description: 'The number of properties the entity has.',
    }),
    hasOverrides: t.Boolean({
      title: 'hasOverrides',
      description: 'Whether the entity has overrides.',
    }),
  },
  { description: 'The details of an entity.' },
)

export const AdminEntityListResponseSchema = t.Object(
  { entities: t.Array(AdminEntityInfoSchema, { description: 'The list of entities.' }) },
  { description: 'The list of entities in the view.' },
)

export const AdminExchangeAddOutboundShippingSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description: 'Set a custom amount for the shipping method.',
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed by admin users only.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The outbound shipping method's details." },
)

export const AdminExchangeDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The exchange's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'exchange',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the exchange was deleted.' }),
  },
  { description: 'The details of deleting an exchange.' },
)

export const AdminExchangeOrderResponseSchema = t.Object(
  { order: OrderSchema, exchange: AdminExchangeSchema },
  { description: "The exchange's details." },
)

export const AdminExchangePreviewResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema, exchange: AdminExchangeSchema },
  { description: 'A preview of the order once the exchange is applied.' },
)

export const AdminExchangeRequestResponseSchema = t.Object(
  {
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    exchange: AdminExchangeSchema,
  },
  { description: 'The details of a requested exchange.' },
)

export const AdminExchangeResponseSchema = t.Object(
  { exchange: AdminExchangeSchema },
  { description: "The exchange's details." },
)

export const AdminExchangeReturnResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  { description: "The details of an exchange's return." },
)

export const AdminExchangeUpdateInboundShippingSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: "The shipping method's custom amount." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed by admin users only.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the shipping method to update.' },
)

export const AdminExchangeUpdateOutboundShippingSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: "The shipping method's custom amount." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed by admin users only.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the shipping method to update.' },
)

export const AdminExportCustomerRequestSchema = t.Object(
  {
    format: t.Optional(
      t.UnionEnum(['csv', 'json'], {
        description: 'The format of the exported file. Defaults to `json`.',
        default: undefined,
      }),
    ),
    batch_size: t.Optional(
      t.Union([
        t.String({
          title: 'batch_size',
          description:
            'The number of customers to retrieve in each batch while generating the export.',
        }),
        t.Number({
          title: 'batch_size',
          description:
            'The number of customers to retrieve in each batch while generating the export.',
        }),
      ]),
    ),
  },
  { description: 'The details of the customer export.' },
)

export const AdminExportCustomerResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description: "The ID of the export customer workflow's transaction.",
    }),
  },
  { description: "The details of the customer export's workflow execution." },
)

export const AdminExportInventoryItemResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
    }),
  },
  { description: 'The response for initiating an export inventory items workflow.' },
)

export const AdminExportOrderResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
    }),
  },
  { description: 'The details of the order export.' },
)

export const AdminExportProductResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
    }),
  },
  { description: 'The details of the product export.' },
)

export const AdminFileSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The file's ID." }),
    url: t.String({ title: 'url', description: "The file's URL." }),
  },
  { description: "A file's details." },
)

export const AdminFileListResponseSchema = t.Object(
  { files: t.Array(AdminFileSchema, { description: 'The list of uploaded files.' }) },
  { description: 'The list of uploaded files.' },
)

export const AdminFileResponseSchema = t.Object(
  { file: AdminFileSchema },
  { description: "A file's details." },
)

export const AdminFulfillmentProviderSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The provider's ID." }),
    is_enabled: t.Boolean({ title: 'is_enabled', description: "The provider's is enabled." }),
  },
  { description: "The fulfillment provider's details." },
)

export const AdminFulfillmentAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    fulfillment_id: t.String({
      title: 'fulfillment_id',
      description: 'The ID of the fulfillment that the address belongs to.',
    }),
    company: t.String({ title: 'company', description: "The address's company." }),
    first_name: t.String({ title: 'first_name', description: "The address's first name." }),
    last_name: t.String({ title: 'last_name', description: "The address's last name." }),
    address_1: t.String({ title: 'address_1', description: "The address's first line." }),
    address_2: t.String({ title: 'address_2', description: "The address's second line." }),
    city: t.String({ title: 'city', description: "The address's city." }),
    country_code: t.String({ title: 'country_code', description: "The address's country code." }),
    province: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province',
      description: "The address's lower-case ISO 3166-2 province code.",
    }),
    postal_code: t.String({ title: 'postal_code', description: "The address's postal code." }),
    phone: t.String({ title: 'phone', description: "The address's phone." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the address was deleted.' }),
  },
  { description: "An address's details." },
)

export const AdminFulfillmentItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity to be fulfilled." }),
    sku: t.String({ title: 'sku', description: "The item's SKU." }),
    barcode: t.String({ title: 'barcode', description: "The item's barcode." }),
    line_item_id: t.String({
      title: 'line_item_id',
      description: "The ID of the order's line item to be fulfilled.",
    }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the inventory item of the underlying product variant.',
    }),
    fulfillment_id: t.String({
      title: 'fulfillment_id',
      description: 'The ID of the fulfillment the item belongs to.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the item was deleted.' }),
  },
  { description: "The details of a fulfillment's item." },
)

export const AdminFulfillmentLabelSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The label's ID." }),
    tracking_number: t.String({
      title: 'tracking_number',
      description: "The label's tracking number.",
    }),
    tracking_url: t.String({ title: 'tracking_url', description: "The label's tracking URL." }),
    label_url: t.String({ title: 'label_url', description: "The label's URL." }),
    fulfillment_id: t.String({
      title: 'fulfillment_id',
      description: 'The ID of the fulfillment the label is associated with.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the label was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the label was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the label was deleted.' }),
  },
  { description: "The details of a fulfillmet's shipment label." },
)

export const AdminFulfillmentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment's ID." }),
    location_id: t.String({
      title: 'location_id',
      description: "The ID of the location the fulfillment's items are shipped from.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider handling this fulfillment.',
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option this fulfillment is created for.',
    }),
    provider: AdminFulfillmentProviderSchema,
    delivery_address: AdminFulfillmentAddressSchema,
    items: t.Array(AdminFulfillmentItemSchema, { description: "The fulfillment's items." }),
    labels: t.Array(AdminFulfillmentLabelSchema, {
      description: "The fulfillment's shipment labels.",
    }),
    packed_at: t.String({
      title: 'packed_at',
      description: 'The date the fulfillment was packed at.',
    }),
    shipped_at: t.String({
      title: 'shipped_at',
      description: 'The date the fulfillment was shipped at.',
    }),
    delivered_at: t.String({
      title: 'delivered_at',
      description: 'The date the fulfillment was delivered at.',
    }),
    canceled_at: t.String({
      title: 'canceled_at',
      description: 'The date the fulfillment was canceled at.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the fulfillment was created at.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the fulfillment was updated at.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the fulfillment was deleted at.',
    }),
  },
  { description: "The fulfillment's details." },
)

export const AdminFulfillmentProviderListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total count of items.' }),
    fulfillment_providers: t.Array(AdminFulfillmentProviderSchema, {
      description: 'The list of fulfillment providers.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of fulfillment providers.' },
)

export const AdminFulfillmentProviderOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment option's ID." }),
    is_return: t.Boolean({
      title: 'is_return',
      description: 'Whether the fulfillment option is used for returns.',
    }),
  },
  { description: "The fulfillment option's details." },
)

export const AdminFulfillmentProviderOptionsListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    fulfillment_options: t.Array(AdminFulfillmentProviderOptionSchema, {
      description: 'The list of fulfillment options.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of fulfillment options.' },
)

export const AdminFulfillmentResponseSchema = t.Object(
  { fulfillment: AdminFulfillmentSchema },
  { description: "A fulfillment's details." },
)

export const AdminStockLocationAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    address_1: t.String({ title: 'address_1', description: "The address's first line." }),
    address_2: t.String({ title: 'address_2', description: "The address's second line." }),
    company: t.String({ title: 'company', description: "The address's company." }),
    country_code: t.String({
      example: 'us',
      title: 'country_code',
      description: "The address's country code.",
    }),
    city: t.String({ title: 'city', description: "The address's city." }),
    phone: t.String({ title: 'phone', description: "The address's phone." }),
    postal_code: t.String({ title: 'postal_code', description: "The address's postal code." }),
    province: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province',
      description: "The address's lower-case ISO 3166-2 province code.",
    }),
    metadata: t.Object({}, { description: "The address's metadata." }),
  },
  { description: 'The details of the stock location address.' },
)

export const AdminStockLocationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The location's ID." }),
    name: t.String({ title: 'name', description: "The location's name." }),
    address_id: t.String({ title: 'address_id', description: 'The ID of the associated address.' }),
    address: t.Optional(AdminStockLocationAddressSchema),
    sales_channels: t.Optional(
      t.Array(AdminSalesChannelSchema, {
        description: 'The sales channels associated with the location.',
      }),
    ),
    fulfillment_providers: t.Optional(
      t.Array(AdminFulfillmentProviderSchema, {
        description: 'The fulfillment providers associated with the location.',
      }),
    ),
    fulfillment_sets: t.Optional(
      t.Array(t.Object({}), { description: 'The fulfillment sets associated with the location.' }),
    ),
    metadata: t.Object({}, { description: 'Key-value pairs of custom data.' }),
  },
  { description: "The stock location's details." },
)

export const AdminGeoZoneSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The geo zone's ID." }),
    type: t.UnionEnum(['country', 'province', 'city', 'zip'], {
      description: "The geo zone's type.",
      default: undefined,
    }),
    country_code: t.String({ title: 'country_code', description: "The geo zone's country code." }),
    province_code: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province_code',
      description: "The geo zone's lower-case ISO 3166-2 province code.",
    }),
    city: t.String({ title: 'city', description: "The geo zone's city." }),
    postal_expression: t.Object({}, { description: "The geo zone's postal expression." }),
    created_at: t.Date({ title: 'created_at', description: "The geo zone's created at." }),
    updated_at: t.Date({ title: 'updated_at', description: "The geo zone's updated at." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The geo zone's deleted at." }),
  },
  { description: "The geo zone's geo zones." },
)

export const AdminShippingOptionTypeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option's ID." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping option was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping option was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the shipping option was deleted.',
    }),
    label: t.String({ title: 'label', description: "The type's label." }),
    description: t.String({ title: 'description', description: "The type's description." }),
    code: t.String({ title: 'code', description: "The type's code." }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: "The type's shipping option id.",
    }),
  },
  { description: "The shipping option's details." },
)

export const AdminShippingOptionRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option rule's ID." }),
    attribute: t.String({
      example: 'is_return',
      title: 'attribute',
      description: "The shipping option rule's attribute.",
    }),
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'], {
      description: "The rule's operator.",
      default: undefined,
    }),
    value: t.Union([
      t.String({
        example: 'true',
        title: 'value',
        description: "The shipping option rule's value.",
      }),
      t.Array(
        t.String({
          example: 'true',
          title: 'value',
          description: 'A value of the shipping option rule.',
        }),
        { description: "The shipping option rule's values." },
      ),
    ]),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option this rule is for.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping option rule was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping option rule was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the shipping option rule was deleted.',
    }),
  },
  { description: "The shipping option rule's details." },
)

export const AdminShippingOptionPriceRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price rule's ID." }),
    value: t.Union(
      [
        t.String({ title: 'value', description: "The price rule's value." }),
        t.Number({ title: 'value', description: "The price rule's value." }),
      ],
      { description: "The price rule's value." },
    ),
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'], {
      description: "The price rule's operator.",
      default: undefined,
    }),
    attribute: t.String({ title: 'attribute', description: "The price rule's attribute." }),
    price_id: t.String({
      title: 'price_id',
      description: 'The ID of the price this rule applies to.',
    }),
    priority: t.Number({ title: 'priority', description: "The price rule's priority." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the price rule was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the price rule was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the price rule was deleted.',
    }),
  },
  { description: "The details of a shipping option price's rule." },
)

export const AdminShippingOptionPriceSchema = t.Object(
  {
    price_rules: t.Array(AdminShippingOptionPriceRuleSchema, { description: "The price's rules." }),
    rules_count: t.Number({
      title: 'rules_count',
      description: 'The number of rules the price has.',
    }),
    id: t.String({ title: 'id', description: "The price's ID." }),
    title: t.String({ title: 'title', description: "The price's title." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The price's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    raw_amount: t.Object({}, { description: "The price's raw amount." }),
    min_quantity: t.Number({
      title: 'min_quantity',
      description: 'The minimum quantity required in the cart for this price to apply.',
    }),
    max_quantity: t.Number({
      title: 'max_quantity',
      description:
        "The maximum quantity that the cart's items must not surpass for this price to apply.",
    }),
    price_set_id: t.String({
      title: 'price_set_id',
      description: 'The ID of the price set this price belongs to.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the price was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the price was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the price was deleted.' }),
  },
  { description: "The details of the shipping option's price." },
)

export const AdminShippingOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option's ID." }),
    name: t.String({ title: 'name', description: "The shipping option's name." }),
    price_type: t.UnionEnum(['calculated', 'flat'], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      default: undefined,
    }),
    service_zone_id: t.String({
      title: 'service_zone_id',
      description: 'The ID of the service zone this option belongs to.',
    }),
    service_zone: t.Object({}),
    provider_id: t.String({
      title: 'provider_id',
      description:
        'The ID of the provider handling fulfillments created from this shipping option.',
    }),
    provider: AdminFulfillmentProviderSchema,
    shipping_option_type_id: t.String({
      title: 'shipping_option_type_id',
      description: 'The ID of the associated shipping option type.',
    }),
    type: AdminShippingOptionTypeSchema,
    shipping_profile_id: t.String({
      title: 'shipping_profile_id',
      description: 'The ID of the associated shipping profile.',
    }),
    shipping_profile: AdminShippingProfileSchema,
    rules: t.Array(AdminShippingOptionRuleSchema, { description: "The shipping option's rules." }),
    prices: t.Array(AdminShippingOptionPriceSchema, {
      description:
        "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping option's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping option was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping option was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the shipping option was deleted.',
    }),
  },
  { description: "The shipping option's details." },
)

export const AdminServiceZoneSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The service zone's ID." }),
    name: t.String({ title: 'name', description: "The service zone's name." }),
    fulfillment_set_id: t.String({
      title: 'fulfillment_set_id',
      description: "The service zone's fulfillment set id.",
    }),
    fulfillment_set: t.Object({}),
    geo_zones: t.Array(AdminGeoZoneSchema, { description: "The service zone's geo zones." }),
    shipping_options: t.Array(AdminShippingOptionSchema, {
      description: "The service zone's shipping options.",
    }),
    created_at: t.Date({ title: 'created_at', description: "The service zone's created at." }),
    updated_at: t.Date({ title: 'updated_at', description: "The service zone's updated at." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The service zone's deleted at." }),
  },
  { description: "The shipping option's service zone." },
)

export const AdminFulfillmentSetSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment set's ID." }),
    name: t.String({ title: 'name', description: "The fulfillment set's name." }),
    type: t.String({ title: 'type', description: "The fulfillment set's type." }),
    location: AdminStockLocationSchema,
    service_zones: t.Array(AdminServiceZoneSchema, {
      description: "The fulfillment set's service zones.",
    }),
    created_at: t.Date({ title: 'created_at', description: "The fulfillment set's created at." }),
    updated_at: t.Date({ title: 'updated_at', description: "The fulfillment set's updated at." }),
    deleted_at: t.Date({ title: 'deleted_at', description: "The fulfillment set's deleted at." }),
  },
  { description: "The service zone's fulfillment set." },
)

export const AdminFulfillmentSetDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment set's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'fulfillment_set',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the fulfillment set was deleted.',
    }),
  },
  { description: 'The deletion details.' },
)

export const AdminFulfillmentSetResponseSchema = t.Object(
  { fulfillment_set: AdminFulfillmentSetSchema },
  { description: "The fulfillment set's details." },
)

export const AdminGetInviteAcceptParamsSchema = t.Object(
  {
    email: t.Optional(
      t.String({ format: 'email', title: 'email', description: "The invite's email." }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The invited user's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The invited user's last name." }),
    ),
  },
  { description: 'The details of the user to be created.' },
)

export const AdminGiftCardSchema = t.Object(
  {
    line_item: AdminOrderLineItemSchema,
    customer: AdminCustomerSchema,
    id: t.String({ title: 'id', description: "The gift card's ID." }),
    code: t.String({ title: 'code', description: "The gift card's code." }),
    status: t.UnionEnum(['pending', 'redeemed'], {
      description: "The gift card's status.",
      default: undefined,
    }),
    value: t.Number({ title: 'value', description: "The gift card's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The gift card's currency code.",
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer associated with the gift card.',
    }),
    reference_id: t.String({ title: 'reference_id', description: "The gift card's reference ID." }),
    note: t.String({ title: 'note', description: "The gift card's note." }),
    reference: t.String({ title: 'reference', description: "The gift card's reference." }),
    expires_at: t.String({
      title: 'expires_at',
      description: 'The date the gift card expires at.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the gift card was created at.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the gift card was updated at.',
    }),
  },
  { description: "The gift card's details." },
)

export const AdminGiftCardResponseSchema = t.Object(
  { gift_card: AdminGiftCardSchema },
  { description: "The gift card's details." },
)

export const AdminGiftCardsResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of gift cards to return.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of gift cards to skip before retrieving the results.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of gift cards available.' }),
    gift_cards: t.Array(AdminGiftCardSchema, { description: 'The list of gift cards.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description: "The gift card's estimate count.",
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of gift cards.' },
)

export const AdminImportProductRequestSchema = t.Object(
  {
    file: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File',
          description: 'Learn more about the File API',
        },
        title: 'file',
        description: 'A File to upload.',
      },
    ),
  },
  { description: "The import's details." },
)

export const AdminImportProductResponseSchema = t.Object(
  {
    transaction_id: t.String({
      title: 'transaction_id',
      description:
        "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
    }),
    summary: t.Object(
      {
        toCreate: t.Number({
          title: 'toCreate',
          description: 'The number of products that will be created by this import.',
        }),
        toUpdate: t.Number({
          title: 'toUpdate',
          description: 'The number of products that will be updated by this import.',
        }),
      },
      { description: "The import's summary." },
    ),
  },
  { description: "The import process's details." },
)

export const AdminImportProductsSchema = t.Object(
  {
    file_key: t.String({
      title: 'file_key',
      description: 'The name of the file as stored in the configured File Module Provider.',
    }),
    originalname: t.String({ title: 'originalname', description: "The file's original name." }),
    extension: t.String({
      example: 'csv',
      title: 'extension',
      description: "The file's extension.",
    }),
    size: t.Number({ title: 'size', description: "The file's size in bytes." }),
    mime_type: t.String({
      example: 'text/csv',
      title: 'mime_type',
      description: "The file's mime type.",
    }),
  },
  { description: "The details of the product's import file." },
)

export const IndexInfoSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The index's ID." }),
    entity: t.String({ title: 'entity', description: "The index's entity." }),
    status: t.UnionEnum(['pending', 'error', 'done', 'processing'], {
      description: "The index's syncing or ingesting status.",
      default: undefined,
    }),
    fields: t.Array(t.String({ title: 'fields', description: "The index's fields." }), {
      description: "The index's fields.",
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the index was last updated.',
    }),
    last_synced_key: t.String({
      title: 'last_synced_key',
      description: 'The key of the last index sync.',
    }),
  },
  { description: "The index's metadata information." },
)

export const AdminIndexDetailsResponseSchema = t.Object(
  { metadata: t.Array(IndexInfoSchema, { description: "The index's metadata." }) },
  { description: "The index's metadata details." },
)

export const AdminIndexSyncPayloadSchema = t.Object(
  {
    strategy: t.UnionEnum(['full', 'reset'], {
      description:
        'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
      default: undefined,
    }),
  },
  { description: 'The details of the index sync.' },
)

export const AdminInitializePaymentSessionSchema = t.Object(
  {
    provider_id: t.String({
      example: 'pp_stripe_stripe',
      title: 'provider_id',
      description: 'The ID of the payment provider to initialize the session with.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
          description: 'Any data necessary for the payment provider to process the payment.',
        },
      ),
    ),
  },
  { description: 'The details of the payment session to initialize in the payment collection.' },
)

export const AdminInitiateReceiveReturnSchema = t.Object(
  {
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The return's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The return receival details.' },
)

export const AdminInitiateReturnRequestSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the return belongs to.',
    }),
    location_id: t.Optional(
      t.String({
        title: 'location_id',
        description: 'The ID of the location the items are returned to.',
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The return's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to send the customer a notification about the created return.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The return's details." },
)

export const AdminInventoryItemResponseSchema = t.Object(
  { inventory_item: AdminInventoryItemSchema },
  { description: "The inventory item's details." },
)

export const AdminRbacPolicySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The policy's ID." }),
    key: t.String({ title: 'key', description: "The policy's key." }),
    resource: t.String({
      example: 'product',
      title: 'resource',
      description: 'The resource that the policy applies to.',
    }),
    operation: t.String({
      example: 'create',
      title: 'operation',
      description: 'The operation that the policy allows or denies.',
    }),
    name: t.String({ title: 'name', description: "The policy's name. Used for display purposes." }),
    description: t.String({ title: 'description', description: "The policy's description." }),
    metadata: t.Object(
      {},
      { description: 'Key-value pairs that hold additional information about the policy.' },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the policy was created.' }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the policy was last updated.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the policy was deleted.' }),
  },
  { description: 'The details of an RBAC policy.' },
)

export const AdminRbacRoleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the RBAC role.' }),
    name: t.String({ title: 'name', description: 'The name of the RBAC role.' }),
    description: t.String({
      title: 'description',
      description: 'The description of the RBAC role.',
    }),
    metadata: t.Object(
      {},
      { description: 'Key-value pairs that hold additional information about the RBAC role.' },
    ),
    policies: t.Optional(
      t.Array(AdminRbacPolicySchema, { description: "The RBAC role's policies." }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the RBAC role was created.' }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the RBAC role was last updated.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the RBAC role was deleted.' }),
    scope: t.Optional(
      t.Object(
        {
          type: t.String({
            title: 'type',
            description: "The type of the scope's entity, such as `organization`.",
          }),
          id: t.String({
            title: 'id',
            description: "The ID of the scope's entity, such as `org_123`.",
          }),
        },
        { description: 'The scope the role is constrained to, if any.' },
      ),
    ),
  },
  { description: 'The details of an RBAC role.' },
)

export const AdminInviteSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The invite's ID." }),
    email: t.String({ format: 'email', title: 'email', description: "The invite's email." }),
    accepted: t.Boolean({
      title: 'accepted',
      description: 'Whether the invite has been accepted.',
    }),
    token: t.Optional(t.String({ title: 'token', description: "The invite's token." })),
    expires_at: t.Date({ title: 'expires_at', description: "The invite's expiry date." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The invite's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the invite was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the invite was updated.' }),
    rbac_roles: t.Optional(
      t.Array(AdminRbacRoleSchema, { description: 'The roles of the invited user.' }),
    ),
  },
  { description: "The invite's details." },
)

export const AdminInviteResponseSchema = t.Object(
  { invite: AdminInviteSchema },
  { description: "The invite's details." },
)

export const AdminLayoutConfigurationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The layout configuration's ID." }),
    zone: t.String({ title: 'zone', description: "The layout configuration's zone." }),
    user_id: t.String({
      title: 'user_id',
      description: 'The ID of the user who created the layout configuration.',
    }),
    is_system_default: t.Boolean({
      title: 'is_system_default',
      description: 'Whether the layout configuration is a system default.',
    }),
    configuration: t.Object(
      {
        widgets: t.Record(
          t.String(),
          t.Object({
            hidden: t.Optional(
              t.Boolean({ title: 'hidden', description: 'Whether the widget is hidden.' }),
            ),
            section: t.Optional(
              t.String({
                title: 'section',
                description: 'The section of the layout where the widget is placed.',
              }),
            ),
            order: t.Optional(t.Number({ title: 'order', description: "The widget's order." })),
          }),
          {
            description:
              "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
          },
        ),
      },
      { description: "The configuration's details." },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the layout configuration was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the layout configuration was last updated.',
    }),
  },
  { description: "The layout configuration's details." },
)

export const AdminLayoutConfigurationResponseSchema = t.Object(
  {
    personal_configuration: AdminLayoutConfigurationSchema,
    default_configuration: AdminLayoutConfigurationSchema,
    active_scope: t.UnionEnum(['default', 'personal'], {
      description: 'The active scope of the layout configuration.',
      default: undefined,
    }),
  },
  { description: 'The details for a layout configuration response.' },
)

export const AdminLinkPriceListProductsSchema = t.Object(
  {
    remove: t.Optional(
      t.Array(t.String({ title: 'remove', description: 'The ID of a product.' }), {
        description: 'The products to remove from the price list.',
      }),
    ),
  },
  { description: 'The products removal details.' },
)

export const AdminLinkProductOptionWithValuesSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The option's ID." }),
    value_ids: t.Array(t.String({ title: 'value_ids', description: "The value's ID." }), {
      description: 'The values to add to the product.',
    }),
  },
  { description: 'The details for linking a product option with its values.' },
)

export const AdminUpdateProductOptionValuesSchema = t.Object(
  {
    product_option_id: t.String({
      title: 'product_option_id',
      description: 'The ID of the product option to update.',
    }),
    add: t.Optional(
      t.Array(
        t.Union([
          t.String({ title: 'add', description: 'The value to add to the product option.' }),
          t.Object(
            {
              value: t.String({
                title: 'value',
                description: 'The value to add to the product option.',
              }),
            },
            { description: 'The details of the value to add to the product option.' },
          ),
        ]),
        { description: 'The values to add to the product option.' },
      ),
    ),
    remove: t.Optional(
      t.Array(
        t.String({
          title: 'remove',
          description: 'The ID of the value to remove from the product option.',
        }),
        { description: 'The values to remove from the product option.' },
      ),
    ),
  },
  { description: "The details to update a product option's values." },
)

export const AdminLinkProductOptionsSchema = t.Object(
  {
    add: t.Optional(
      t.Array(
        t.Union([
          t.String({ title: 'add', description: 'The details of the product option to add.' }),
          AdminCreateProductOptionSchema,
          AdminLinkProductOptionWithValuesSchema,
        ]),
        { description: 'The options to add to the product.' },
      ),
    ),
    remove: t.Optional(
      t.Array(
        t.String({ title: 'remove', description: 'The ID of the product option to remove.' }),
        { description: 'The IDs of the product options to remove from the product.' },
      ),
    ),
    update: t.Optional(
      t.Array(AdminUpdateProductOptionValuesSchema, { description: "The product's update." }),
    ),
  },
  { description: 'The details of linking product options to a product.' },
)

export const AdminLocaleSchema = t.Object(
  {
    code: t.String({
      example: 'fr-FR',
      title: 'code',
      description: "The locale's code in BCP 47 format.",
    }),
    name: t.String({ title: 'name', description: "The locale's display name." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date and time at which the locale was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date and time at which the locale was last updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date and time at which the locale was deleted.',
    }),
  },
  { description: "The locale's details." },
)

export const AdminLocaleListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of locales returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of locales skipped before retrieving the returned locales.',
    }),
    count: t.Number({
      title: 'count',
      description: 'The total number of locales matching the query.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    locales: t.Array(AdminLocaleSchema, { description: 'The list of locales.' }),
  },
  { description: 'The list of locales with pagination details.' },
)

export const AdminLocaleResponseSchema = t.Object(
  { locale: AdminLocaleSchema },
  { description: "The locale's details." },
)

export const AdminMarkOrderFulfillmentAsDeliveredSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
      }),
    ),
  },
  { description: 'The details of marking an order fulfillment as delivered.' },
)

export const AdminMarkPaymentCollectionAsPaidSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order associated with the payment collection.',
    }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description:
          'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
      }),
    ),
  },
  { description: 'The payment details.' },
)

export const AdminModuleSchema = t.Object(
  {
    key: t.String({
      title: 'key',
      description: "The module's key, such as `rbac` or a custom module's name.",
    }),
  },
  { description: 'A module installed in the Medusa application.' },
)

export const AdminModulesListResponseSchema = t.Object(
  {
    modules: t.Array(AdminModuleSchema, {
      description: 'The modules installed in the Medusa application.',
    }),
  },
  { description: 'The list of installed modules.' },
)

export const AdminNotificationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The notification's ID." }),
    to: t.String({
      title: 'to',
      description:
        'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
    }),
    channel: t.String({
      example: 'email',
      title: 'channel',
      description: 'Through which channel is the notification sent through.',
    }),
    template: t.String({
      title: 'template',
      description:
        "The ID of the template in a third-party service used as the notification's shape.",
    }),
    data: t.Optional(t.Object({}, { description: 'Data payload to send with the notification.' })),
    trigger_type: t.Optional(
      t.String({
        example: 'order.created',
        title: 'trigger_type',
        description: 'What triggered this notification.',
      }),
    ),
    resource_id: t.Optional(
      t.String({
        title: 'resource_id',
        description:
          'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
      }),
    ),
    resource_type: t.Optional(
      t.String({
        example: 'order',
        title: 'resource_type',
        description: 'The type of the resource that triggered the notification.',
      }),
    ),
    receiver_id: t.Optional(
      t.String({
        title: 'receiver_id',
        description: "The ID of the user or customer that's receiving this notification.",
      }),
    ),
    original_notification_id: t.Optional(
      t.String({
        title: 'original_notification_id',
        description: 'The ID of the original notification, if this notification is resent.',
      }),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the notification in an external or third-party system.',
      }),
    ),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the provider used to send the notification.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the notification was created.',
    }),
  },
  { description: "The notification's details." },
)

export const AdminNotificationListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total count of items.' }),
    notifications: t.Array(AdminNotificationSchema, { description: 'The list of notifications.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of notifications.' },
)

export const AdminNotificationResponseSchema = t.Object(
  { notification: AdminNotificationSchema },
  { description: "The notification's details." },
)

export const AdminOrderChangeResponseSchema = t.Object(
  { order_change: AdminOrderChangeSchema },
  { description: 'The details of the order change.' },
)

export const AdminOrderChangesResponseSchema = t.Object(
  { order_changes: t.Array(AdminOrderChangeSchema, { description: "An order's changes." }) },
  { description: "The details of an order's changes." },
)

export const AdminOrderEditPreviewResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema },
  { description: 'The preview of an order edit.' },
)

export const AdminOrderEditResponseSchema = t.Object(
  { order_change: AdminOrderChangeSchema },
  { description: "An order edit's details." },
)

export const AdminOrderItemSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this item belongs to.',
    }),
    item_id: t.String({ title: 'item_id', description: 'The ID of the associated line item.' }),
    version: t.Number({ title: 'version', description: "The order item's version." }),
    history: t.Object(
      {
        version: t.Object(
          {
            from: t.Number({ title: 'from', description: 'The original version.' }),
            to: t.Number({ title: 'to', description: 'The new version.' }),
          },
          { description: 'The version changes of the item.' },
        ),
      },
      { description: "The order item's history." },
    ),
    item: AdminOrderLineItemSchema,
  },
  { description: "The order item's details." },
)

export const AdminOrderPreviewResponseSchema = t.Object(
  { order: AdminOrderPreviewSchema },
  { description: 'The preview of an order.' },
)

export const AdminOrderResponseSchema = t.Object(
  { order: AdminOrderSchema },
  { description: "An order's details." },
)

export const AdminOrderReturnResponseSchema = t.Object(
  { order: OrderSchema, return: AdminReturnSchema },
  { description: 'The order return details.' },
)

export const AdminPaymentCollectionResponseSchema = t.Object(
  { payment_collection: AdminPaymentCollectionSchema },
  { description: "The payment collection's details." },
)

export const AdminPaymentResponseSchema = t.Object(
  { payment: AdminPaymentSchema },
  { description: "The payment's details." },
)

export const AdminPluginSchema = t.Object(
  { name: t.String({ title: 'name', description: "The plugin's name." }) },
  { description: "The plugin's details." },
)

export const AdminPluginsListResponseSchema = t.Object(
  { plugins: t.Array(AdminPluginSchema, { description: 'The list of plugins.' }) },
  { description: 'The list of plugins.' },
)

export const AdminPostCancelClaimReqSchemaSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: "Whether to send the customer a notification about the claim's cancelation.",
      }),
    ),
  },
  { description: 'The details of canceling a claim.' },
)

export const AdminPostCancelExchangeReqSchemaSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          "Whether to send a notification to the customer about the exchange's cancelation.",
      }),
    ),
  },
  { description: 'The details of canceling an exchange.' },
)

export const AdminPostCancelReturnReqSchemaSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: "Whether to send the customer a notification about the return's cancelation.",
      }),
    ),
  },
  { description: 'The details of canceling a return.' },
)

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: 'The ID of the associated return reason.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in an inbound (returned) item.' },
)

export const AdminPostOrderEditsAddItemsReqSchemaSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            variant_id: t.String({
              title: 'variant_id',
              description: 'The ID of the associated product variant.',
            }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            unit_price: t.Optional(
              t.Number({ title: 'unit_price', description: "The item's unit price." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
            allow_backorder: t.Optional(
              t.Boolean({
                title: 'allow_backorder',
                description:
                  "Whether the item can be added even if there's no available invenotory quantity of the variant.",
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The item's metadata, can hold custom key-value pairs.",
                },
              ),
            ),
            compare_at_unit_price: t.Optional(
              t.Number({
                title: 'compare_at_unit_price',
                description: 'The original price of the item before a promotion or sale.',
              }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The details of items to be edited.' },
      ),
    ),
  },
  { description: 'The details of items to be edited.' },
)

export const AdminPostOrderEditsItemsActionReqSchemaSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    unit_price: t.Optional(
      t.Number({ title: 'unit_price', description: "The item's unit price." }),
    ),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
  },
  { description: 'The details to update in the item.' },
)

export const AdminPostOrderEditsReqSchemaSchema = t.Object(
  {
    order_id: t.String({ title: 'order_id', description: 'The ID of the order this edit is for.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The order edit's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order edit's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The order edit's details." },
)

export const AdminPostOrderEditsShippingActionReqSchemaSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description: 'Set a custom price for the shipping method.',
      }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order edit's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const AdminPostOrderEditsShippingReqSchemaSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description: 'Set a custom price for the shipping method.',
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = t.Object(
  {
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    unit_price: t.Optional(
      t.Number({ title: 'unit_price', description: "The item's unit price." }),
    ),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { description: "The order item's details to update." },
)

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
  },
  { description: 'The details to update of the damaged item.' },
)

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
  },
  { description: 'The details of the received item.' },
)

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: 'The ID of the associated return reason.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the item.' },
)

export const AdminPostReturnsRequestItemsReqSchemaSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: "The item's ID." }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            description: t.Optional(
              t.String({ title: 'description', description: "The item's description." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
            reason_id: t.Optional(
              t.String({
                title: 'reason_id',
                description: 'The ID of the associated return reason.',
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The item's metadata, can hold custom key-value pairs.",
                },
              ),
            ),
          },
          { description: "An item's details." },
        ),
        { description: "The items' details." },
      ),
    ),
  },
  { description: "The items' details." },
)

export const AdminPostReturnsShippingReqSchemaSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({ title: 'custom_amount', description: 'Set the price of the shipping method.' }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The exchange's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const AdminPriceListPriceSchema = t.Object(
  {
    variant_id: t.String({
      title: 'variant_id',
      description: 'The ID of the product variant this price list is for.',
    }),
    rules: t.Object({}, { description: "The price's rules." }),
    id: t.String({ title: 'id', description: "The price's ID." }),
    title: t.String({ title: 'title', description: "The price's title." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The price's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    raw_amount: t.Object({}, { description: "The price's raw amount." }),
    min_quantity: t.Number({
      title: 'min_quantity',
      description:
        'The minimum quantity that must be available in the cart for the price to be applied.',
    }),
    max_quantity: t.Number({
      title: 'max_quantity',
      description:
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
    }),
    price_set_id: t.String({
      title: 'price_set_id',
      description: 'The ID of the price set this price belongs to.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the price was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the price was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the price was deleted.' }),
  },
  { description: "The details of a price list's price." },
)

export const AdminPriceListSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price list's ID." }),
    title: t.String({ title: 'title', description: "The price list's title." }),
    description: t.String({ title: 'description', description: "The price list's description." }),
    rules: t.Object({}, { description: "The price list's rules." }),
    starts_at: t.String({ title: 'starts_at', description: 'The date the price list starts.' }),
    ends_at: t.String({ title: 'ends_at', description: 'The date the price list ends.' }),
    status: t.UnionEnum(['draft', 'active'], {
      description: "The price list's status.",
      default: undefined,
    }),
    type: t.UnionEnum(['sale', 'override'], {
      description: "The price list's type.",
      default: undefined,
    }),
    prices: t.Array(AdminPriceListPriceSchema, { description: "The price list's prices." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the price list was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the price list was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the price list was deleted.',
    }),
    metadata: t.Object({}, { description: 'Key-value pairs of custom data.' }),
  },
  { description: "The price list's details." },
)

export const AdminPriceListBatchResponseSchema = t.Object(
  {
    created: t.Array(AdminPriceSchema, { description: 'The created prices.' }),
    updated: t.Array(AdminPriceSchema, { description: 'The updated prices.' }),
    deleted: t.Object(
      {
        ids: t.Array(t.String({ title: 'ids', description: "A price's ID." }), {
          description: 'The IDs of the deleted prices.',
        }),
        object: t.String({
          title: 'object',
          description: 'The name of the deleted object.',
          default: 'price',
        }),
        deleted: t.Boolean({ title: 'deleted', description: 'Whether the prices were deleted.' }),
      },
      { description: 'The details of the deleted prices.' },
    ),
  },
  { description: 'The details of the created, updated, and deleted prices in a price list.' },
)

export const AdminPriceListDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price list's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'price_list',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the price list was deleted.' }),
  },
  { description: 'The details of the deleted price list.' },
)

export const AdminPriceListListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    price_lists: t.Array(AdminPriceListSchema, { description: 'The list of price lists.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of price lists.' },
)

export const AdminPriceListPriceListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of prices to return.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the prices.',
    }),
    count: t.Number({ title: 'count', description: 'The maximum number of prices available.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    prices: t.Array(AdminPriceSchema, {
      description: 'The list of prices associated with the price list.',
    }),
  },
  { description: 'The list of prices associated with a price list.' },
)

export const AdminPriceListResponseSchema = t.Object(
  { price_list: AdminPriceListSchema },
  { description: "The price list's details." },
)

export const AdminPricePreferenceSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price preference's ID." }),
    attribute: t.String({
      example: 'region_id',
      title: 'attribute',
      description: "The price preference's attribute.",
    }),
    value: t.String({
      example: 'reg_123',
      title: 'value',
      description: "The price preference's value.",
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: 'Whether prices matching this preference include taxes.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the price preference was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the price preference was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the price preference was deleted.',
    }),
  },
  { description: "The price preference's details." },
)

export const AdminPricePreferenceDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price preference's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'price_preference',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the price preference was deleted.',
    }),
  },
  { description: 'The details of the deleted price preference.' },
)

export const AdminPricePreferenceListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total count of items.' }),
    price_preferences: t.Array(AdminPricePreferenceSchema, {
      description: 'The list of price preferences.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of price preferences.' },
)

export const AdminPricePreferenceResponseSchema = t.Object(
  { price_preference: AdminPricePreferenceSchema },
  { description: "The price preference's details." },
)

export const AdminProductCategoryDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product category's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product_category',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the product category was deleted.',
    }),
  },
  { description: 'The details of deleting the category.' },
)

export const AdminProductCategoryListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    product_categories: t.Array(AdminProductCategorySchema, {
      description: 'The list of product categories.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product categories.' },
)

export const AdminProductCategoryResponseSchema = t.Object(
  { product_category: AdminProductCategorySchema },
  { description: "The product category's details." },
)

export const AdminProductDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the product was deleted.' }),
  },
  { description: 'The details of the product deletion.' },
)

export const AdminProductOptionDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product option's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product_option',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the product option was deleted.',
    }),
    parent: t.Optional(AdminProductSchema),
  },
  { description: 'The details of the product option deletion.' },
)

export const AdminProductOptionResponseSchema = t.Object(
  { product_option: AdminProductOptionSchema },
  { description: "The product option's details." },
)

export const AdminProductOptionValueDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the deleted product option value.' }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product_option_value',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the Product Option Value was deleted.',
    }),
    parent: t.Optional(AdminProductOptionSchema),
  },
  { description: 'The details of the product option value deletion.' },
)

export const AdminProductOptionValueResponseSchema = t.Object(
  { product_option_value: AdminProductOptionValueSchema },
  { description: 'The details of a product option value.' },
)

export const AdminProductResponseSchema = t.Object(
  { product: AdminProductSchema },
  { description: "The product's details." },
)

export const AdminProductTagDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product tag's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product_tag',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the product tag was deleted.' }),
  },
  { description: 'The details of the product tag deletion.' },
)

export const AdminProductTagListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    product_tags: t.Array(AdminProductTagSchema, { description: 'The list of product tags.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product tags.' },
)

export const AdminProductTagResponseSchema = t.Object(
  { product_tag: AdminProductTagSchema },
  { description: "The product tag's details." },
)

export const AdminProductTypeDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product type's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'product_type',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the product type was deleted.' }),
  },
  { description: 'The details of the product type deletion.' },
)

export const AdminProductTypeListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    product_types: t.Array(AdminProductTypeSchema, { description: 'The list of product types.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product types.' },
)

export const AdminProductTypeResponseSchema = t.Object(
  { product_type: AdminProductTypeSchema },
  { description: "The product type's details." },
)

export const AdminProductVariantDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product variant's ID." }),
    object: t.String({ title: 'object', description: 'The name of the deleted object.' }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the product variant was deleted.',
      default: 'variant',
    }),
    parent: t.Optional(AdminProductSchema),
  },
  { description: "The details of the product variant's deletion." },
)

export const AdminProductVariantInventoryLinkSchema = t.Object(
  {
    Product: t.Object(
      {
        variant_id: t.String({
          title: 'variant_id',
          description: 'The ID of the product variant.',
        }),
      },
      { description: "The product variant's details." },
    ),
    Inventory: t.Object(
      {
        inventory_item_id: t.String({
          title: 'inventory_item_id',
          description: 'The ID of the inventory item.',
        }),
      },
      { description: "The inventory item's details." },
    ),
  },
  { description: 'A created association between a product variant and an inventory item.' },
)

export const AdminProductVariantInventoryBatchResponseSchema = t.Object(
  {
    created: t.Union([
      AdminProductVariantInventoryLinkSchema,
      t.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The created associations between product variants and inventory items.',
      }),
    ]),
    updated: t.Union([
      AdminProductVariantInventoryLinkSchema,
      t.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The updated associations between product variants and inventory items.',
      }),
    ]),
    deleted: t.Union([
      AdminProductVariantInventoryLinkSchema,
      t.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The deleted associations between product variants and inventory items.',
      }),
    ]),
  },
  {
    description:
      'The created, updated, and deleted associations between variants and inventory items.',
  },
)

export const AdminProductVariantInventoryLinkDeleteResponseSchema = t.Object(
  {
    id: AdminProductVariantInventoryLinkSchema,
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'variant-inventory-item-link',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the association was deleted.' }),
    parent: AdminProductVariantSchema,
  },
  {
    description:
      'The details of the deleted associated between a product variant and an inventory item.',
  },
)

export const AdminProductVariantResponseSchema = t.Object(
  { variant: AdminProductVariantSchema },
  { description: "The product variant's details." },
)

export const AdminPromotionSchema = t.Object(
  {
    application_method: t.Optional(AdminApplicationMethodSchema),
    rules: t.Optional(t.Array(AdminPromotionRuleSchema, { description: "The promotion's rules." })),
    id: t.String({ title: 'id', description: "The promotion's ID." }),
    code: t.Optional(
      t.String({ example: 'OFF50', title: 'code', description: "The promotion's code." }),
    ),
    type: t.Optional(
      t.UnionEnum(['standard', 'buyget'], {
        description: "The promotion's type.",
        default: undefined,
      }),
    ),
    is_automatic: t.Optional(
      t.Boolean({
        title: 'is_automatic',
        description:
          "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
      }),
    ),
    campaign_id: t.Optional(
      t.String({
        title: 'campaign_id',
        description: 'The ID of the campaign this promotion belongs to.',
      }),
    ),
    campaign: t.Optional(AdminCampaignSchema),
    created_at: t.Date({ title: 'created_at', description: 'The date the promotion was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the promotion was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the promotion was deleted.' }),
    status: t.Optional(
      t.UnionEnum(['draft', 'active', 'inactive'], {
        description: "The promotion's status.",
        default: undefined,
      }),
    ),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description:
          'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
      }),
    ),
    limit: t.Optional(
      t.Number({ title: 'limit', description: 'The limit of times the promotion can be used.' }),
    ),
    used: t.Optional(
      t.Number({ title: 'used', description: 'The number of times the promotion has been used.' }),
    ),
    metadata: t.Optional(
      t.Object({}, { description: 'Custom key-value pairs for the promotion.' }),
    ),
  },
  { description: "The promotion's details." },
)

export const AdminPromotionResponseSchema = t.Object(
  { promotion: AdminPromotionSchema },
  { description: "The promotion's details." },
)

export const AdminPropertyLabelDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the deleted property label.' }),
    object: t.String({
      title: 'object',
      description: 'The type of the deleted object, which is `property_label`.',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the property label was successfully deleted.',
    }),
  },
  { description: 'The details of deleting a property label.' },
)

export const AdminPropertyLabelListResponseSchema = t.Object(
  {
    property_labels: t.Array(AdminPropertyLabelSchema, {
      description: 'TThe list of property labels.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of property labels.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
  },
  { description: 'The paginated list of property labels.' },
)

export const AdminPropertyLabelResponseSchema = t.Object(
  { property_label: AdminPropertyLabelSchema },
  { description: 'The details of a property label.' },
)

export const AdminRbacRoleAssignmentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The assignment's ID." }),
    role_id: t.String({
      title: 'role_id',
      description: 'The ID of the role the assignment is for.',
    }),
    reference: t.String({
      title: 'reference',
      description: 'The type of entity the role is assigned to (e.g. `user`, `invite`).',
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the entity the role is assigned to.',
    }),
    scope: t.String({
      title: 'scope',
      description:
        "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
    }),
    scope_id: t.String({
      title: 'scope_id',
      description:
        "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
    }),
    metadata: t.Object({}, { description: "The assignment's metadata." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the assignment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the assignment was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the assignment was deleted.',
    }),
  },
  { description: 'The assignment of an RBAC role to an entity, such as a user.' },
)

export const AdminReceiveItemsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ title: 'id', description: 'The ID of the item in the order.' }),
            quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
            description: t.Optional(
              t.String({ title: 'description', description: "The item's description." }),
            ),
            internal_note: t.Optional(
              t.String({
                title: 'internal_note',
                description: 'A note viewed only by admin users.',
              }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The items details.' },
      ),
    ),
  },
  { description: 'The items details.' },
)

export const AdminRefundPaymentSchema = t.Object(
  {
    amount: t.Optional(t.Number({ title: 'amount', description: 'The amount to refund.' })),
    refund_reason_id: t.Optional(
      t.String({ title: 'refund_reason_id', description: 'The ID of a refund reason.' }),
    ),
    note: t.Optional(t.String({ title: 'note', description: 'A note to attach to the refund.' })),
    idempotency_key: t.Optional(
      t.String({ title: 'idempotency_key', description: "The payment's idempotency key." }),
    ),
  },
  { description: "The refund's details." },
)

export const AdminRefundReasonSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The refund reason's ID." }),
    label: t.String({ title: 'label', description: "The refund reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The refund reason's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The refund reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the refund reason was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the refund reason was updated.',
    }),
    code: t.String({ title: 'code', description: "The refund reason's code." }),
  },
  { description: "The refund reason's details." },
)

export const AdminRefundReasonDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The refund reason's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'refund_reason',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the refund reason was deleted.' }),
  },
  { description: "The deletion's details." },
)

export const AdminRegionResponseSchema = t.Object(
  { region: AdminRegionSchema },
  { description: "The region's details." },
)

export const AdminReindexSearchIndexSchema = t.Object(
  {
    since: t.Optional(
      t.Date({
        title: 'since',
        description:
          'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
      }),
    ),
    filters: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions',
            description: 'Learn about search index definitions and their seed function',
          },
          description:
            'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
        },
      ),
    ),
    strategy: t.Optional(
      t.UnionEnum(['swap', 'in_place'], {
        description:
          "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
        default: 'swap',
      }),
    ),
  },
  {
    description:
      'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  },
)

export const AdminRemoveDraftOrderPromotionsSchema = t.Object(
  {
    promo_codes: t.Array(
      t.String({
        title: 'promo_codes',
        description: 'A promotion code to remove from the draft order.',
      }),
      { description: 'The promotion codes to remove from the draft order.' },
    ),
  },
  { description: 'The promotion codes to remove from the draft order.' },
)

export const AdminRequestOrderEditSchema = t.Object(
  {
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          "Whether to send notifications to the customer regarding the order edit's updates.",
      }),
    ),
  },
  { description: 'The details of the request to edit an order.' },
)

export const AdminRequestOrderTransferSchema = t.Object(
  {
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer to transfer the order to.',
    }),
    description: t.Optional(
      t.String({
        title: 'description',
        description:
          'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'An internal note viewable only by admin users.',
      }),
    ),
    update_order_email: t.Optional(
      t.Boolean({
        title: 'update_order_email',
        description:
          "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
        default: false,
      }),
    ),
  },
  { description: 'The details of the request to transfer the order.' },
)

export const AdminReservationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The reservation's ID." }),
    line_item_id: t.String({
      title: 'line_item_id',
      description: 'The ID of the line item this reservation is for.',
    }),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the quantity is reserved from.',
    }),
    quantity: t.Number({ title: 'quantity', description: "The reservation's quantity." }),
    external_id: t.String({ title: 'external_id', description: 'An ID in an external system' }),
    description: t.String({ title: 'description', description: "The reservation's description." }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the inventory item this reservation is associated with.',
    }),
    inventory_item: t.Optional(AdminInventoryItemSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The reservation's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_by: t.Optional(
      t.String({
        title: 'created_by',
        description: 'The ID of the user that created this reservation.',
      }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date this reservation was deleted.' }),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date this reservation was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date this reservation was updated.' }),
    ),
  },
  { description: "The reservation's details." },
)

export const AdminReservationResponseSchema = t.Object(
  { reservation: AdminReservationSchema },
  { description: "The reservation's details." },
)

export const AdminReturnPreviewResponseSchema = t.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  { description: 'The details of a return and a preview of the order once the return is applied.' },
)

export const AdminReturnReasonSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return reason's ID." }),
    value: t.String({ title: 'value', description: "The return reason's value." }),
    label: t.String({ title: 'label', description: "The return reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The return reason's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the return reason was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the return reason was updated.',
    }),
  },
  { description: "The return reason's details." },
)

export const AdminReturnReasonDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return reason's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'return_reason',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the return reason was deleted.' }),
  },
  { description: 'The details of the return reason deletion.' },
)

export const AdminReturnReasonListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    return_reasons: t.Array(AdminReturnReasonSchema, {
      description: 'The list of return reasons.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of return reasons.' },
)

export const AdminReturnReasonResponseSchema = t.Object(
  { return_reason: AdminReturnReasonSchema },
  { description: "The return reason's details." },
)

export const AdminReturnResponseSchema = t.Object(
  { return: AdminReturnSchema },
  { description: "The return's details." },
)

export const AdminRevokeApiKeySchema = t.Object(
  {
    revoke_in: t.Optional(
      t.Number({
        title: 'revoke_in',
        description:
          'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
      }),
    ),
  },
  { description: 'The details of revoking the API key.' },
)

export const BaseRuleOperatorOptionsSchema = t.Object(
  {
    id: t.String({ example: 'in', title: 'id', description: "The operator's ID." }),
    value: t.String({ example: 'in', title: 'value', description: "The operator's value." }),
    label: t.String({ example: 'In', title: 'label', description: "The operator's label." }),
  },
  { description: "The operator's details." },
)

export const AdminRuleAttributeOptionSchema = t.Object(
  {
    id: t.String({
      example: 'customer_group',
      title: 'id',
      description: "The rule attribute's ID, which is a rule's `attribute` it refers to.",
    }),
    value: t.String({
      example: 'customer.groups.id',
      title: 'value',
      description: "The rule attribute's value.",
    }),
    label: t.String({
      example: 'Customer Group',
      title: 'label',
      description: "The rule attribute option's label.",
    }),
    operators: t.Array(BaseRuleOperatorOptionsSchema, {
      description: "The attribute's operators.",
    }),
  },
  { description: 'The details of a potential rule attribute.' },
)

export const AdminRuleValueOptionSchema = t.Object(
  {
    value: t.String({ example: 'reg_123', title: 'value', description: "The rule value's value." }),
    label: t.String({
      example: 'Europe Region',
      title: 'label',
      description: "The rule value's label.",
    }),
  },
  { description: 'The details of a potential rule value.' },
)

export const AdminSalesChannelDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The sales channel's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'sales-channel',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the sales channel was deleted.' }),
  },
  { description: 'The details of deleting a sales channel.' },
)

export const AdminSalesChannelResponseSchema = t.Object(
  { sales_channel: AdminSalesChannelSchema },
  { description: "The sales channel's details." },
)

export const AdminSearchIndexFieldSchema = t.Object(
  {
    name: t.String({
      title: 'name',
      description: "The field's dotted path in the index, such as `title` or `variants.sku`.",
    }),
    type: t.String({
      title: 'type',
      description:
        "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
    }),
    searchable: t.Boolean({
      title: 'searchable',
      description: 'Whether the field is matched against a free-text search query.',
    }),
    filterable: t.Boolean({
      title: 'filterable',
      description: "Whether the field can be used in a search query's filters.",
    }),
    sortable: t.Boolean({
      title: 'sortable',
      description: 'Whether search results can be sorted by this field.',
    }),
    facetable: t.Boolean({
      title: 'facetable',
      description: 'Whether the field can be used to build facets of search results.',
    }),
  },
  {
    externalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
    description: 'A leaf field stored in a search index, with the capabilities declared on it.',
  },
)

export const AdminSearchIndexSchema = t.Object(
  {
    name: t.String({
      title: 'name',
      description:
        "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
    }),
    entity: t.String({
      title: 'entity',
      description:
        "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
    }),
    provider: t.String({
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/providers',
        description: 'Learn about Search Module Providers',
      },
      title: 'provider',
      description:
        'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
    }),
    status: t.UnionEnum(['error', 'pending', 'building', 'ready'], {
      description:
        "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
      default: undefined,
    }),
    fields: t.Array(AdminSearchIndexFieldSchema, {
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
        description: 'Learn about search index field types and modifiers',
      },
      description:
        'The leaf fields stored in the index, each with the capabilities declared on it.',
    }),
  },
  { description: 'A search index registered in the application, and the fields it stores.' },
)

export const AdminSearchIndexDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The name of the deleted search index.' }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'search_index',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the search index was deleted successfully.',
    }),
    deleted_versions: t.Number({
      title: 'deleted_versions',
      description:
        "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
    }),
  },
  {
    description:
      'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  },
)

export const AdminSearchIndexListResponseSchema = t.Object(
  {
    search_indexes: t.Array(AdminSearchIndexSchema, {
      description: 'The registered search indexes.',
    }),
    enabled: t.Boolean({
      title: 'enabled',
      description:
        'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
    }),
  },
  { description: 'The list of search indexes registered in the application.' },
)

export const AdminSearchIndexReindexResponseSchema = t.Object(
  {
    job_id: t.String({ title: 'job_id', description: 'The ID of the triggered reindexing job.' }),
    indexes: t.Array(t.String({ title: 'indexes', description: "The search index's name." }), {
      description: 'The names of the indexes being reindexed.',
    }),
  },
  {
    description:
      "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  },
)

export const AdminServiceZoneDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The service zone's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'service_zone',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the service zone was deleted.' }),
    parent: t.Optional(AdminFulfillmentSetSchema),
  },
  { description: 'The details of the service zone deletion.' },
)

export const AdminServiceZoneResponseSchema = t.Object(
  { service_zone: AdminServiceZoneSchema },
  { description: "The service zone's details." },
)

export const AdminSetActiveViewConfigurationSchema = t.Object(
  {
    view_configuration_id: t.String({
      title: 'view_configuration_id',
      description:
        'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
    }),
  },
  { description: 'The details of a view configuration to set as active for the given entity.' },
)

export const AdminSetLayoutConfigurationSchema = t.Object(
  {
    is_default: t.Optional(
      t.Boolean({
        title: 'is_default',
        description: 'Whether the layout configuration is set as the default for the zone.',
      }),
    ),
    configuration: t.Object(
      {
        widgets: t.Record(
          t.String(),
          t.Object({
            hidden: t.Optional(
              t.Boolean({
                title: 'hidden',
                description: 'Whether the widget is hidden in the layout.',
              }),
            ),
            section: t.Optional(
              t.String({
                title: 'section',
                description: 'The section of the layout where the widget is placed.',
              }),
            ),
            order: t.Optional(t.Number({ title: 'order', description: "The widget's order." })),
          }),
          {
            description:
              "The widgets configuration for the layout. Each key represents a widget's ID, and the value is an object containing the widget's configuration details.",
          },
        ),
      },
      { description: "The layout's configuration." },
    ),
  },
  {
    description:
      'The details of setting the layout configuration for a zone in the admin dashboard.',
  },
)

export const AdminShippingOptionDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'shipping_option',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the shipping option was deleted.',
    }),
  },
  { description: "The details of the shipping option's deletion." },
)

export const AdminShippingOptionResponseSchema = t.Object(
  { shipping_option: AdminShippingOptionSchema },
  { description: "The shipping option's details." },
)

export const AdminShippingOptionTypeDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option type's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'shipping_option_type',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the Shipping Option Type was deleted.',
    }),
  },
  { description: 'The response returned after deleting a shipping option type.' },
)

export const AdminShippingOptionTypeListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before returning the results.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    shipping_option_types: t.Array(AdminShippingOptionTypeSchema, {
      description: 'The list of shipping option types.',
    }),
  },
  { description: 'The paginated list of shipping option types.' },
)

export const AdminShippingOptionTypeResponseSchema = t.Object(
  { shipping_option_type: AdminShippingOptionTypeSchema },
  { description: "The shipping option type's details." },
)

export const AdminShippingProfileDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping profile's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'shipping_profile',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the shipping profile was deleted.',
    }),
  },
  { description: "The details of the shipping profile's deletion." },
)

export const AdminShippingProfileResponseSchema = t.Object(
  { shipping_profile: AdminShippingProfileSchema },
  { description: "The shipping profile's details." },
)

export const AdminStockLocationDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The stock location's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'stock_location',
    }),
    deleted: t.Boolean({
      title: 'deleted',
      description: 'Whether the stock location was deleted.',
    }),
  },
  { description: "The details of the stock location's deletion." },
)

export const AdminStockLocationListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    stock_locations: t.Array(AdminStockLocationSchema, {
      description: 'The list of stock locations.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of stock locations.' },
)

export const AdminStockLocationResponseSchema = t.Object(
  { stock_location: AdminStockLocationSchema },
  { description: "The stock location's details." },
)

export const AdminStoreCurrencySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The currency's ID." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The currency's code.",
    }),
    store_id: t.String({
      title: 'store_id',
      description: 'The ID of the store this currency belongs to.',
    }),
    is_default: t.Boolean({
      title: 'is_default',
      description: 'Whether this currency is the default in the store.',
    }),
    currency: AdminCurrencySchema,
    created_at: t.Date({ title: 'created_at', description: 'The date the currency was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the currency was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the currency was deleted.' }),
  },
  { description: "The details of a store's currency." },
)

export const AdminStoreLocaleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The locale's ID." }),
    locale_code: t.String({
      title: 'locale_code',
      description: "The locale's code in BCP 47 format.",
    }),
    store_id: t.String({
      title: 'store_id',
      description: 'The ID of the store to which the locale belongs.',
    }),
    locale: AdminLocaleSchema,
    created_at: t.Date({ title: 'created_at', description: 'The date the locale was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the locale was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the locale was deleted.' }),
  },
  { description: "The details of a store's locale." },
)

export const AdminStoreSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The store's ID." }),
    name: t.String({ title: 'name', description: "The store's name." }),
    supported_currencies: t.Array(AdminStoreCurrencySchema, {
      description: "The store's supported currencies.",
    }),
    default_sales_channel_id: t.String({
      title: 'default_sales_channel_id',
      description: 'The ID of the sales channel used by default in the store.',
    }),
    default_region_id: t.String({
      title: 'default_region_id',
      description: 'The ID of the region used by default in the store.',
    }),
    default_location_id: t.String({
      title: 'default_location_id',
      description: 'The ID of the stock location used by default in the store.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The store's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the store was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the store was updated.' }),
    supported_locales: t.Array(AdminStoreLocaleSchema, {
      description: "The store's supported locales.",
    }),
  },
  { description: "The store's details." },
)

export const AdminStoreCreditAccountSchema = t.Object(
  {
    customer: AdminCustomerSchema,
    id: t.String({ title: 'id', description: "The store credit account's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The store credit account's currency code.",
    }),
    credits: t.Number({ title: 'credits', description: "The account's credits." }),
    debits: t.Number({ title: 'debits', description: "The account's debits." }),
    balance: t.Number({ title: 'balance', description: "The account's balance." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The store credit account's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the store credit account was created at.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the store credit account was updated at.',
    }),
    code: t.Optional(t.String({ title: 'code', description: "The store credit account's code." })),
  },
  { description: "The store credit account's details." },
)

export const AdminStoreCreditAccountResponseSchema = t.Object(
  { store_credit_account: AdminStoreCreditAccountSchema },
  { description: "The store credit account's details." },
)

export const AdminStoreCreditAccountsResponseSchema = t.Object(
  {
    limit: t.Number({
      title: 'limit',
      description: 'The maximum number of store credit accounts to return.',
    }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of store credit accounts to skip before retrieving the results.',
    }),
    count: t.Number({
      title: 'count',
      description: 'The total number of store credit accounts available.',
    }),
    store_credit_accounts: t.Array(AdminStoreCreditAccountSchema, {
      description: 'The list of store credit accounts.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description: "The store credit account's estimate count.",
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of store credit accounts.' },
)

export const AdminStoreListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    stores: t.Array(AdminStoreSchema, { description: 'The list of stores.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of stores.' },
)

export const AdminStoreResponseSchema = t.Object(
  { store: AdminStoreSchema },
  { description: "The store's details." },
)

export const AdminTaxProviderSchema = t.Object(
  {
    id: t.String({
      example: 'tp_taxjar_taxjar',
      title: 'id',
      description: "The tax provider's ID.",
    }),
    is_enabled: t.Boolean({
      title: 'is_enabled',
      description: 'Whether the tax provider is enabled in the Medusa application.',
    }),
  },
  { description: "The tax provider's details." },
)

export const AdminTaxRegionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tax region's ID." }),
    country_code: t.String({
      example: 'us',
      title: 'country_code',
      description: "The tax region's country code.",
    }),
    province_code: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province_code',
      description: "The tax region's lower-case ISO 3166-2 province code.",
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The tax region's metadata, can hold custom key-value pairs.",
      },
    ),
    parent_id: t.String({ title: 'parent_id', description: 'The ID of the parent tax region.' }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the tax region was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the tax region was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the tax region was deleted.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the tax region.',
    }),
    tax_rates: t.Array(t.Object({}), { description: "The tax region's rates." }),
    parent: t.Object({}),
    children: t.Array(t.Object({}), { description: "The tax region's children." }),
  },
  { description: "The tax region's details." },
)

export const AdminTaxRateRuleSchema = t.Object(
  {
    reference: t.String({
      example: 'product_type',
      title: 'reference',
      description: 'The name of the table this rule references.',
    }),
    reference_id: t.String({
      example: 'ptyp_1',
      title: 'reference_id',
      description: 'The ID of a record in the table that this rule references.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the tax rate rule was created.',
    }),
  },
  { description: "The tax rate rule's details." },
)

export const AdminTaxRateSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tax rate's ID." }),
    rate: t.Number({ example: 10, title: 'rate', description: 'The rate to charge.' }),
    code: t.String({ title: 'code', description: 'The code the tax rate is identified by.' }),
    name: t.String({ title: 'name', description: "The tax rate's name." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The tax rate's metadata, can hold custom key-value pairs.",
      },
    ),
    tax_region_id: t.String({
      title: 'tax_region_id',
      description: 'The ID of the tax region this rate belongs to.',
    }),
    is_combinable: t.Boolean({
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
      },
      title: 'is_combinable',
      description: 'Whether the tax rate should be combined with parent rates.',
    }),
    is_default: t.Boolean({
      title: 'is_default',
      description: 'Whether this tax rate is the default in the tax region.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax rate was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax rate was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the tax rate was deleted.' }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the tax rate.',
    }),
    tax_region: AdminTaxRegionSchema,
    rules: t.Array(AdminTaxRateRuleSchema, { description: "The tax rate's rules." }),
  },
  { description: "The tax rate's details." },
)

export const AdminTaxRateDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tax rate's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'tax_rate',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the tax rate was deleted.' }),
  },
  { description: 'The details of the tax rate deletion.' },
)

export const AdminTaxRateResponseSchema = t.Object(
  { tax_rate: AdminTaxRateSchema },
  { description: "The tax rate's details." },
)

export const AdminTaxRegionDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tax region's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'tax_region',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the tax region was deleted.' }),
  },
  { description: 'The details of the tax region deletion.' },
)

export const AdminTaxRegionResponseSchema = t.Object(
  { tax_region: AdminTaxRegionSchema },
  { description: "The tax region's details." },
)

export const AdminTransactionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The transaction's ID." }),
    account_id: t.String({
      title: 'account_id',
      description: 'The ID of the store credit account that the transaction belongs to.',
    }),
    type: t.UnionEnum(['credit', 'debit'], {
      description: "The transaction's type.",
      default: undefined,
    }),
    amount: t.Number({ title: 'amount', description: "The transaction's amount." }),
    account: AdminStoreCreditAccountSchema,
    note: t.Optional(t.String({ title: 'note', description: "The transaction's note." })),
    reference: t.Optional(
      t.String({ title: 'reference', description: "The transaction's reference." }),
    ),
    reference_id: t.Optional(
      t.String({ title: 'reference_id', description: "The transaction's reference ID." }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The transaction's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the transaction was created at.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the transaction was updated at.',
    }),
  },
  { description: "The transaction's details." },
)

export const AdminTransactionsResponseSchema = t.Object(
  {
    limit: t.Number({
      title: 'limit',
      description: 'The maximum number of transactions to return.',
    }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of transactions to skip before retrieving the results.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of transactions available.' }),
    transactions: t.Array(AdminTransactionSchema, { description: 'The list of transactions.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description: "The store credit account's estimate count.",
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of transactions.' },
)

export const AdminTransferOrderToGuestSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email to which the order will be transferred.',
    }),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'The internal note for the order transfer.',
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: 'Details of the order transfer to a guest.' }),
    ),
  },
  { description: 'The details of the order transfer to a guest.' },
)

export const AdminTranslationEntitiesResponseSchema = t.Object(
  {
    data: t.Array(
      t.Object({
        id: t.String({ title: 'id', description: "The entity's ID." }),
        translations: t.Array(AdminTranslationSchema, {
          description: "The entity's translations.",
        }),
      }),
      { description: 'The list of translatable entities.' },
    ),
    count: t.Number({ title: 'count', description: 'The total number of translatable entities.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    limit: t.Number({
      title: 'limit',
      description: 'The maximum number of items returned in the response.',
    }),
  },
  { description: 'The list of translatable entities.' },
)

export const AdminTranslationSettingsResponseSchema = t.Object(
  { translation_settings: t.Object({}, { description: 'The translation settings details.' }) },
  { description: "The translation settings' details." },
)

export const AdminTranslationStatisticsResponseSchema = t.Object(
  {
    statistics: t.Record(
      t.String(),
      t.Object({
        by_locale: t.Optional(
          t.Record(
            t.String(),
            t.Object({
              expected: t.Optional(
                t.Number({
                  title: 'expected',
                  description: 'The total number of translatable fields.',
                }),
              ),
              translated: t.Optional(
                t.Number({ title: 'translated', description: 'The number of translated fields.' }),
              ),
              missing: t.Optional(
                t.Number({
                  title: 'missing',
                  description: 'The number of fields that are yet to be translated.',
                }),
              ),
            }),
            {
              example: { 'fr-FR': { expected: 150, translated: 120, missing: 30 } },
              description:
                'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
            },
          ),
        ),
        expected: t.Optional(
          t.Number({
            title: 'expected',
            description: 'The total number of translatable fields across specified locales.',
          }),
        ),
        translated: t.Optional(
          t.Number({
            title: 'translated',
            description: 'The number of translated fields across specified locales.',
          }),
        ),
        missing: t.Optional(
          t.Number({
            title: 'missing',
            description:
              'The number of fields that are yet to be translated across specified locales.',
          }),
        ),
      }),
      {
        example: {
          product: {
            expected: 150,
            translated: 120,
            missing: 30,
            by_locale: { 'fr-FR': { expected: 150, translated: 120, missing: 30 } },
          },
        },
        description:
          'The translation statistics for different entity types. The key is the entity type, and the value is an object containing the statistics for that entity type.',
      },
    ),
  },
  { description: 'The translation statistics details.' },
)

export const AdminTranslationsBatchResponseSchema = t.Object(
  {
    created: t.Array(AdminTranslationSchema, { description: 'The created translations.' }),
    updated: t.Array(AdminTranslationSchema, { description: 'The updated translations.' }),
    deleted: t.Object(
      {
        ids: t.Array(t.String({ title: 'ids', description: 'A translation ID.' }), {
          description: 'The IDs of the deleted translations.',
        }),
        object: t.String({
          title: 'object',
          description: 'The type of object deleted.',
          default: 'translation',
        }),
        deleted: t.Boolean({
          title: 'deleted',
          description: 'Whether the translations were successfully deleted.',
        }),
      },
      { description: 'Summary of the deleted translations.' },
    ),
  },
  { description: 'The batch response for managing translations.' },
)

export const AdminUnassignUserRoleSchema = t.Object(
  {
    scope: t.Optional(
      t.String({
        title: 'scope',
        description:
          "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
      }),
    ),
    scope_id: t.Optional(
      t.String({
        title: 'scope_id',
        description:
          "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
      }),
    ),
  },
  { description: 'The scope to unassign the role from the user in.' },
)

export const AdminUnassignUserRolesSchema = t.Object(
  {
    assignments: t.Optional(
      t.Array(
        t.Object(
          {
            role_id: t.String({
              title: 'role_id',
              description: 'The ID of the role to unassign from the user.',
            }),
            scope: t.Optional(
              t.String({
                title: 'scope',
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              }),
            ),
            scope_id: t.Optional(
              t.String({
                title: 'scope_id',
                description:
                  "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
              }),
            ),
          },
          { description: 'A role to unassign from the user.' },
        ),
        { description: 'The roles to unassign from the user.' },
      ),
    ),
  },
  { description: 'The RBAC roles to unassign from a user.' },
)

export const AdminUpdateApiKeySchema = t.Object(
  { title: t.String({ title: 'title', description: "The API key's title." }) },
  { description: 'The details to update in an API key.' },
)

export const AdminUpdateClaimItemSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    reason_id: t.Optional(
      t.String({
        title: 'reason_id',
        description: 'The ID of the return reason associated with the item.',
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: "A note that's only viewed by admin users.",
      }),
    ),
  },
  { description: 'The details to update in the item.' },
)

export const AdminUpdateClaimOutboundItemSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    reason_id: t.Optional(
      t.String({
        title: 'reason_id',
        description: 'The ID of the return reason associated with the item.',
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: "A note that's only viewed by admin users.",
      }),
    ),
  },
  { description: 'The details to update in the item.' },
)

export const AdminUpdateCustomerGroupSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The customer group's name." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer group's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in a customer group.' },
)

export const AdminUpdateDraftOrderSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        format: 'email',
        title: 'email',
        description: 'The customer email associated with the draft order.',
      }),
    ),
    shipping_address: t.Optional(OrderAddressSchema),
    billing_address: t.Optional(OrderAddressSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The draft order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer associated with the draft order.',
      }),
    ),
    sales_channel_id: t.Optional(
      t.String({
        title: 'sales_channel_id',
        description: 'The ID of the sales channel associated with the draft order.',
      }),
    ),
    locale: t.Optional(t.String({ title: 'locale', description: "The draft order's locale." })),
  },
  { description: 'The data to update in the draft order.' },
)

export const AdminUpdateDraftOrderActionItemSchema = t.Object(
  {
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    unit_price: t.Optional(
      t.Number({ title: 'unit_price', description: "The item's unit price." }),
    ),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'A note viewed only by admin users about the item.',
      }),
    ),
  },
  { description: "The updates to make on a draft order's item." },
)

export const AdminUpdateDraftOrderActionShippingMethodSchema = t.Object(
  {
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'A note viewed only by admin users about the shipping method.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The updates to make on a changed shipping method.' },
)

export const AdminUpdateDraftOrderItemSchema = t.Object(
  {
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    unit_price: t.Optional(
      t.Number({ title: 'unit_price', description: "The item's unit price." }),
    ),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'A note viewed only by admin users about the item.',
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { description: "The updates to make on a draft order's item." },
)

export const AdminUpdateDraftOrderShippingMethodSchema = t.Object(
  {
    shipping_option_id: t.Optional(
      t.String({
        title: 'shipping_option_id',
        description: 'The ID of the associated shipping option.',
      }),
    ),
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    internal_note: t.Optional(
      t.String({
        title: 'internal_note',
        description: 'A note viewed only by admin users about the shipping method.',
      }),
    ),
  },
  { description: "The updates to make on a draft order's shipping method." },
)

export const AdminUpdateExchangeOutboundItemSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note only viewed by admin users.' }),
    ),
  },
  { description: 'The details to update in an outbound item.' },
)

export const AdminUpdateFulfillmentSetServiceZoneSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The service zone's name." })),
    geo_zones: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              type: t.String({
                title: 'type',
                description: "The geo zone's type.",
                default: 'country',
              }),
              metadata: t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The geo zone's metadata.",
                },
              ),
              country_code: t.String({
                title: 'country_code',
                description: "The geo zone's country code.",
              }),
              id: t.Optional(
                t.String({ title: 'id', description: 'The ID of an existing geo zone.' }),
              ),
            },
            { description: 'A country geo zone.' },
          ),
          t.Object(
            {
              type: t.String({
                title: 'type',
                description: "The geo zone's type.",
                default: 'province',
              }),
              metadata: t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The geo zone's metadata.",
                },
              ),
              country_code: t.String({
                title: 'country_code',
                description: "The geo zone's country code.",
              }),
              province_code: t.String({
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
                example: 'us-ca',
                title: 'province_code',
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              }),
              id: t.Optional(
                t.String({ title: 'id', description: 'The ID of an existing geo zone.' }),
              ),
            },
            { description: 'A province geo zone.' },
          ),
          t.Object(
            {
              type: t.String({
                title: 'type',
                description: "The geo zone's type.",
                default: 'city',
              }),
              metadata: t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The geo zone's metadata.",
                },
              ),
              city: t.String({ title: 'city', description: "The geo zone's city." }),
              country_code: t.String({
                title: 'country_code',
                description: "The geo zone's country code.",
              }),
              province_code: t.String({
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
                example: 'us-ca',
                title: 'province_code',
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              }),
              id: t.Optional(
                t.String({ title: 'id', description: 'The ID of an existing geo zone.' }),
              ),
            },
            { description: 'A city geo zone' },
          ),
          t.Object(
            {
              type: t.String({
                title: 'type',
                description: "The geo zone's type.",
                default: 'zip',
              }),
              metadata: t.Object(
                {},
                {
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                  description: "The geo zone's metadata.",
                },
              ),
              city: t.String({ title: 'city', description: "The geo zone's city." }),
              country_code: t.String({
                title: 'country_code',
                description: "The geo zone's country code.",
              }),
              province_code: t.String({
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
                example: 'us-ca',
                title: 'province_code',
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              }),
              postal_expression: t.Object(
                {},
                { description: "The geo zone's postal expression or ZIP code." },
              ),
              id: t.Optional(
                t.String({ title: 'id', description: 'The ID of an existing geo zone.' }),
              ),
            },
            { description: 'A ZIP geo zone.' },
          ),
        ]),
        { description: "The service zone's associated geo zones." },
      ),
    ),
  },
  { description: "The service zone's details." },
)

export const AdminUpdateGiftCardParamsSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['pending', 'redeemed'], {
        description: "The gift card's status.",
        default: undefined,
      }),
    ),
    value: t.Optional(t.Number({ title: 'value', description: "The gift card's amount." })),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that the gift card belongs to.',
      }),
    ),
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description: "The gift card's currency code.",
      }),
    ),
    note: t.Optional(t.String({ title: 'note', description: "The gift card's note." })),
    expires_at: t.Optional(
      t.String({ title: 'expires_at', description: 'The date the gift card expires at.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The gift card's metadata.",
        },
      ),
    ),
  },
  { description: 'The details to update in the gift card.' },
)

export const AdminUpdateInventoryItemSchema = t.Object(
  {
    sku: t.Optional(t.String({ title: 'sku', description: "The inventory item's SKU." })),
    hs_code: t.Optional(
      t.String({ title: 'hs_code', description: "The inventory item's HS code." }),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The inventory item's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The inventory item's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The inventory item's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The inventory item's width." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The inventory item's origin country." }),
    ),
    mid_code: t.Optional(
      t.String({ title: 'mid_code', description: "The inventory item's MID code." }),
    ),
    material: t.Optional(
      t.String({ title: 'material', description: "The inventory item's material." }),
    ),
    title: t.Optional(t.String({ title: 'title', description: "The inventory item's title." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The inventory item's description." }),
    ),
    requires_shipping: t.Optional(
      t.Boolean({
        title: 'requires_shipping',
        description: 'Whether the inventory item requires shipping.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        title: 'thumbnail',
        description:
          "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The inventory item's metadata. Can be custom data in key-value pairs.",
        },
      ),
    ),
    unit_of_measure: t.Optional(
      t.String({
        example: 'kg',
        title: 'unit_of_measure',
        description: "The inventory item's unit of measure.",
      }),
    ),
  },
  { description: 'The properties to update in the inventory item.' },
)

export const AdminUpdateInventoryLevelSchema = t.Object(
  {
    stocked_quantity: t.Optional(
      t.Number({
        title: 'stocked_quantity',
        description: "The inventory level's stocked quantity.",
      }),
    ),
    incoming_quantity: t.Optional(
      t.Number({
        title: 'incoming_quantity',
        description: "The inventory level's incoming quantity.",
      }),
    ),
  },
  { description: 'The properties to update in the inventory level.' },
)

export const AdminUpdateOrderSchema = t.Object(
  {
    email: t.Optional(
      t.String({ format: 'email', title: 'email', description: "The order's email." }),
    ),
    shipping_address: t.Optional(OrderAddressSchema),
    billing_address: t.Optional(OrderAddressSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    locale: t.Optional(
      t.String({
        example: 'en-US',
        title: 'locale',
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
      }),
    ),
  },
  { description: 'The details to update in the order.' },
)

export const AdminUpdateOrderChangeSchema = t.Object(
  {
    carry_over_promotions: t.Optional(
      t.Boolean({
        title: 'carry_over_promotions',
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: "The order change's internal note." }),
    ),
  },
  { description: 'The data to update in the order change.' },
)

export const AdminUpdatePriceListSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The price list's title." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The price list's description." }),
    ),
    starts_at: t.Optional(
      t.String({ title: 'starts_at', description: 'The date the price list starts.' }),
    ),
    ends_at: t.Optional(
      t.String({ title: 'ends_at', description: 'The date the price list ends.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'draft'], {
        description: "The price list's status.",
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['sale', 'override'], {
        description: "The price list's type.",
        default: undefined,
      }),
    ),
    rules: t.Optional(
      t.Object(
        {},
        { example: { customer_group_id: ['cusgrp_123'] }, description: "The price list's rules." },
      ),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { description: 'the details to update in a price list.' },
)

export const AdminUpdatePricePreferenceSchema = t.Object(
  {
    attribute: t.Optional(
      t.String({
        example: 'region_id',
        title: 'attribute',
        description: "The price preference's attribute.",
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'reg_123',
        title: 'value',
        description: "The price preference's value.",
      }),
    ),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description: 'Whether prices are tax inclusive for this price preference.',
      }),
    ),
  },
  { description: 'The details to update in the price preference.' },
)

export const AdminUpdateProductOptionSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The option's title." })),
    values: t.Optional(
      t.Array(t.String({ title: 'values', description: 'An option value.' }), {
        description: "The option's values.",
      }),
    ),
    id: t.Optional(t.String({ title: 'id', description: "The option's ID." })),
    ranks: t.Optional(t.Object({}, { description: "The product option's ranks." })),
    is_exclusive: t.Optional(
      t.Boolean({
        title: 'is_exclusive',
        description:
          'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description: 'Key-value pairs that hold additional information about the product option.',
        },
      ),
    ),
  },
  { description: 'The details to update in a product option.' },
)

export const AdminUpdateProductSchema = t.Object(
  {
    title: t.Optional(t.String({ title: 'title', description: "The product's title." })),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The product's subtitle." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The product's description." }),
    ),
    is_giftcard: t.Optional(
      t.Boolean({ title: 'is_giftcard', description: 'Whether the product is a gift card.' }),
    ),
    discountable: t.Optional(
      t.Boolean({
        title: 'discountable',
        description: 'Whether discounts can be applied on the product.',
      }),
    ),
    images: t.Optional(
      t.Array(
        t.Object(
          { url: t.String({ title: 'url', description: "The image's URL." }) },
          { description: "The image's details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The product's thumbnail URL." }),
    ),
    handle: t.Optional(t.String({ title: 'handle', description: "The product's unique handle." })),
    status: t.Optional(
      t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
        description: "The product's status.",
        default: undefined,
      }),
    ),
    type_id: t.Optional(
      t.String({ title: 'type_id', description: "The ID of the product's type." }),
    ),
    collection_id: t.Optional(
      t.String({ title: 'collection_id', description: "The ID of the product's collection." }),
    ),
    categories: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The category's ID." }) },
          { description: "The product's category." },
        ),
        { description: "The product's categories." },
      ),
    ),
    tags: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The tag's ID." }) },
          { description: "The product's tag." },
        ),
        { description: "The product's tags." },
      ),
    ),
    options: t.Optional(
      t.Array(AdminUpdateProductOptionSchema, { description: "The product's options." }),
    ),
    variants: t.Optional(
      t.Array(t.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]), {
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      }),
    ),
    sales_channels: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ title: 'id', description: "The sales channel's ID." }) },
          { description: "The sales channel's details." },
        ),
        { description: 'The sales channels that the product is available in.' },
      ),
    ),
    weight: t.Optional(t.Number({ title: 'weight', description: "The product's weight." })),
    length: t.Optional(t.Number({ title: 'length', description: "The product's length." })),
    height: t.Optional(t.Number({ title: 'height', description: "The product's height." })),
    width: t.Optional(t.Number({ title: 'width', description: "The product's width." })),
    hs_code: t.Optional(t.String({ title: 'hs_code', description: "The product's HS code." })),
    mid_code: t.Optional(t.String({ title: 'mid_code', description: "The product's MID code." })),
    origin_country: t.Optional(
      t.String({ title: 'origin_country', description: "The product's origin country." }),
    ),
    material: t.Optional(t.String({ title: 'material', description: "The product's material." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: 'The ID of the product in an external or third-party system.',
      }),
    ),
  },
  { description: "The product's details." },
)

export const AdminUpdateProductCategorySchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The product category's name." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The product category's description." }),
    ),
    handle: t.Optional(
      t.String({
        title: 'handle',
        description: "The product category's handle. Must be a unique value.",
      }),
    ),
    is_internal: t.Optional(
      t.Boolean({
        title: 'is_internal',
        description:
          "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
      }),
    ),
    is_active: t.Optional(
      t.Boolean({ title: 'is_active', description: 'Whether the product category is active.' }),
    ),
    parent_category_id: t.Optional(
      t.String({ title: 'parent_category_id', description: 'The ID of a parent category.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product category's metadata. Can hold custom key-value pairs.",
        },
      ),
    ),
    rank: t.Optional(
      t.Number({
        title: 'rank',
        description: "The product category's rank among other categories.",
      }),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The product category's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: 'The properties to update in the product category.' },
)

export const AdminUpdateProductOptionValueSchema = t.Object(
  {
    value: t.Optional(t.String({ title: 'value', description: "The product option's value." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            'Key-value pairs that hold additional information about the product option value.',
        },
      ),
    ),
  },
  { description: 'The details of updating a product option value.' },
)

export const AdminUpdateProductTagSchema = t.Object(
  {
    value: t.Optional(t.String({ title: 'value', description: "The product tag's value." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product tag's metadata. Can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The product tag's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: 'The properties to update in the product tag.' },
)

export const AdminUpdateProductTypeSchema = t.Object(
  {
    value: t.Optional(t.String({ title: 'value', description: "The product type's value." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product type's metadata. Can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The product type's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: 'The properties to update in the product type.' },
)

export const AdminUpdatePromotionRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The buy rule's ID." }),
    operator: t.Optional(
      t.UnionEnum(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in'], {
        description:
          "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({ title: 'description', description: "The buy rule's description." }),
    ),
    attribute: t.Optional(
      t.String({
        example: 'items.product.id',
        title: 'attribute',
        description:
          'The attribute to compare against when checking whether a promotion can be applied on a cart.',
      }),
    ),
    values: t.Union([
      t.String({ example: 'prod_123', title: 'values', description: "The attribute's value." }),
      t.Array(
        t.String({ example: 'prod_123', title: 'values', description: 'An attribute value.' }),
        { description: 'The allowed attribute values.' },
      ),
    ]),
  },
  { description: 'The properties to update in a buy rule.' },
)

export const AdminUpdatePropertyLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ title: 'label', description: 'The label of the property.' })),
    description: t.Optional(
      t.String({ title: 'description', description: "The property label's description." }),
    ),
  },
  { description: 'The details to update in a property label.' },
)

export const AdminUpdateRefundReasonSchema = t.Object(
  {
    label: t.Optional(t.String({ title: 'label', description: "The refund reason's label." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The refund reason's description." }),
    ),
    code: t.Optional(t.String({ title: 'code', description: "The refund reason's code." })),
  },
  { description: 'The properties to update in the refund reason.' },
)

export const AdminUpdateRegionSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The region's name." })),
    currency_code: t.Optional(
      t.String({ title: 'currency_code', description: "The region's currency code." }),
    ),
    countries: t.Optional(
      t.Array(t.String({ title: 'countries', description: 'A country code.' }), {
        description: "The region's countries.",
      }),
    ),
    automatic_taxes: t.Optional(
      t.Boolean({
        title: 'automatic_taxes',
        description: 'Whether taxes are calculated automatically for carts in the region.',
      }),
    ),
    payment_providers: t.Optional(
      t.Array(t.String({ title: 'payment_providers', description: "A payment provider's ID." }), {
        description: 'The payment providers enabled in the region.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The region's metadata. Can hold custom key-value pairs.",
        },
      ),
    ),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description: 'Whether the prices in the region are tax inclusive.',
      }),
    ),
  },
  { description: 'The propeties to update in the region.' },
)

export const AdminUpdateReservationSchema = t.Object(
  {
    location_id: t.Optional(
      t.String({ title: 'location_id', description: 'The ID of the associated location.' }),
    ),
    quantity: t.Optional(t.Number({ title: 'quantity', description: 'The reserved quantity.' })),
    description: t.Optional(
      t.String({ title: 'description', description: "The reservation's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The reservation's metadata. Can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The properties to update in the reservation.' },
)

export const AdminUpdateReturnItemsSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ title: 'quantity', description: "The item's quantity." })),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: 'The ID of the associated return reason.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The claim's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the item.' },
)

export const AdminUpdateReturnReasonSchema = t.Object(
  {
    label: t.String({ title: 'label', description: "The return reason's label." }),
    value: t.String({ title: 'value', description: "The return reason's value." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The return reason's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in a return reason.' },
)

export const AdminUpdateReturnRequestSchema = t.Object(
  {
    location_id: t.Optional(
      t.String({ title: 'location_id', description: 'The ID of the location to return items to.' }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          'Whether the customer should receive notifications about updates to the return.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The return's details." },
)

export const AdminUpdateReturnShippingSchema = t.Object(
  {
    custom_amount: t.Optional(
      t.Number({
        title: 'custom_amount',
        description: 'Set a custom price for the shipping method.',
      }),
    ),
    internal_note: t.Optional(
      t.String({ title: 'internal_note', description: 'A note viewed only by admin users.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const AdminUpdateSalesChannelSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The sales channel's name." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The sales channel's description." }),
    ),
    is_disabled: t.Optional(
      t.Boolean({ title: 'is_disabled', description: 'Whether the sales channel is disabled.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The sales channel's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The properties to update in the sales channel.' },
)

export const PriceRuleSchema = t.Object(
  {
    attribute: t.String({ title: 'attribute', description: "The rule's attribute." }),
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'lte', 'gte'], {
      title: 'operator',
      description: "The rule's operator.",
      default: undefined,
    }),
    value: t.Number({ title: 'value', description: "The rule's value." }),
  },
  { description: "The price rule's details." },
)

export const AdminUpdateShippingOptionPriceWithCurrencySchema = t.Object(
  {
    id: t.Optional(
      t.String({
        title: 'id',
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      }),
    ),
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description: "The price's currency code.",
      }),
    ),
    amount: t.Optional(t.Number({ title: 'amount', description: "The price's amount." })),
    rules: t.Optional(
      t.Array(PriceRuleSchema, {
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      }),
    ),
  },
  { description: 'The properties to update in a shipping option price with a currency.' },
)

export const AdminUpdateShippingOptionPriceWithRegionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        title: 'id',
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      }),
    ),
    region_id: t.Optional(
      t.String({
        title: 'region_id',
        description: 'The ID of the region the price is associated with.',
      }),
    ),
    amount: t.Optional(t.Number({ title: 'amount', description: "The price's amount." })),
    rules: t.Optional(
      t.Array(PriceRuleSchema, {
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      }),
    ),
  },
  { description: 'The properties to update in a shipping option price with a region.' },
)

export const AdminUpdateShippingOptionRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The rule's ID." }),
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'], {
      description: 'The operator used to check whether a rule applies.',
      default: undefined,
    }),
    attribute: t.String({
      example: 'customer_group',
      title: 'attribute',
      description: 'The name of a property or table that the rule applies to.',
    }),
    value: t.Union([
      t.String({
        example: 'cusgroup_123',
        title: 'value',
        description: 'A value of the attribute that enables this rule.',
      }),
      t.Array(
        t.String({
          example: 'cusgroup_123',
          title: 'value',
          description: 'A value of the attribute that enables this rule.',
        }),
        { description: 'Values of the attribute that enable this rule.' },
      ),
    ]),
  },
  { description: 'The properties to update in the shipping option rule.' },
)

export const AdminUpdateShippingOptionSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The shipping option's name." })),
    data: t.Optional(t.Object({}, { description: "The shipping option's data." })),
    price_type: t.Optional(
      t.UnionEnum(['flat', 'calculated'], {
        description: "The shipping option's price type.",
        default: undefined,
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The shipping option's provider id." }),
    ),
    shipping_profile_id: t.Optional(
      t.String({
        title: 'shipping_profile_id',
        description: "The shipping option's shipping profile id.",
      }),
    ),
    type: t.Optional(AdminCreateShippingOptionTypeSchema),
    type_id: t.Optional(
      t.String({ title: 'type_id', description: "The shipping option's type id." }),
    ),
    prices: t.Optional(
      t.Array(
        t.Union([
          AdminUpdateShippingOptionPriceWithCurrencySchema,
          AdminUpdateShippingOptionPriceWithRegionSchema,
        ]),
        {
          description:
            "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
        },
      ),
    ),
    rules: t.Optional(
      t.Array(t.Union([AdminCreateShippingOptionRuleSchema, AdminUpdateShippingOptionRuleSchema]), {
        description: "The shipping option's rules.",
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: "The shipping option's metadata." })),
  },
  { description: 'The properties to update in the shipping option type.' },
)

export const AdminUpdateShippingOptionTypeSchema = t.Object(
  {
    code: t.Optional(t.String({ title: 'code', description: "The shipping option type's code." })),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping option type's description." }),
    ),
    label: t.Optional(
      t.String({ title: 'label', description: "The shipping option type's label." }),
    ),
  },
  { description: 'The properties to update in the shipping option type.' },
)

export const AdminUpdateShippingProfileSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The shipping profile's name." })),
    type: t.Optional(t.String({ title: 'type', description: "The shipping profile's type." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping profile's metadata.",
        },
      ),
    ),
  },
  { description: 'The properties to update in the shipping profile.' },
)

export const AdminUpdateStockLocationSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The stock location's name." })),
    address: t.Optional(AdminUpsertStockLocationAddressSchema),
    address_id: t.Optional(
      t.String({
        title: 'address_id',
        description:
          'The ID of an existing stock location address to associate the stock location with.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The stock location's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The properties to update in a stock location.' },
)

export const AdminUpdateStoreSupportedCurrencySchema = t.Object(
  {
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The currency's code.",
    }),
    is_default: t.Optional(
      t.Boolean({
        title: 'is_default',
        description: 'Whether the currency is the default in the store.',
      }),
    ),
    is_tax_inclusive: t.Optional(
      t.Boolean({
        title: 'is_tax_inclusive',
        description: 'Whether prices using this currency are tax inclusive.',
      }),
    ),
  },
  { description: 'The details to update in a supported currency of the store.' },
)

export const AdminUpdateStoreSupportedLocaleSchema = t.Object(
  {
    locale_code: t.String({
      example: 'fr-FR',
      title: 'locale_code',
      description:
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
    }),
  },
  { description: "The payload to update a store's supported locale." },
)

export const AdminUpdateStoreSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "The store's name." })),
    supported_currencies: t.Optional(
      t.Array(AdminUpdateStoreSupportedCurrencySchema, {
        description: "The store's supported currencies.",
      }),
    ),
    default_sales_channel_id: t.Optional(
      t.String({
        title: 'default_sales_channel_id',
        description: 'The ID of the default sales channel in the store.',
      }),
    ),
    default_region_id: t.Optional(
      t.String({
        title: 'default_region_id',
        description: 'The ID of the default region in the store.',
      }),
    ),
    default_location_id: t.Optional(
      t.String({
        title: 'default_location_id',
        description: 'The ID of the default stock location in the store.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The store's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    supported_locales: t.Optional(
      t.Array(AdminUpdateStoreSupportedLocaleSchema, {
        description: "The store's supported locales.",
      }),
    ),
  },
  { description: 'The properties to update in a store.' },
)

export const AdminUpdateTaxRateSchema = t.Object(
  {
    rate: t.Optional(t.Number({ title: 'rate', description: 'The rate to charge.' })),
    code: t.Optional(
      t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    ),
    rules: t.Optional(
      t.Array(AdminCreateTaxRateRuleSchema, { description: "The tax rate's rules." }),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The tax rate's name." })),
    is_default: t.Optional(
      t.Boolean({
        title: 'is_default',
        description: 'Whether the tax rate is the default in the store.',
      }),
    ),
    is_combinable: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
        title: 'is_combinable',
        description: 'Whether the tax rate should be combined with parent rates.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tax rate's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The properties to update in the tax rate.' },
)

export const AdminUpdateTaxRegionSchema = t.Object(
  {
    province_code: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province_code',
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tax region's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description:
          'The ID of the tax provider to use when calculating taxes for this tax region.',
      }),
    ),
  },
  { description: 'The details to update in a tax region.' },
)

export const AdminUpdateTranslationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of the translation to update.' }),
    reference: t.Optional(
      t.String({
        example: 'product',
        title: 'reference',
        description: 'The resource that the translation belongs to.',
      }),
    ),
    reference_id: t.Optional(
      t.String({
        example: 'prod_123',
        title: 'reference_id',
        description:
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      }),
    ),
    locale_code: t.Optional(
      t.String({
        example: 'fr-FR',
        title: 'locale_code',
        description: "The translation's locale code in BCP 47 format.",
      }),
    ),
    translations: t.Optional(
      t.Object(
        {},
        {
          example: {
            title: 'Chaussures Modifiées',
            description: 'Des chaussures élégantes et modifiées.',
          },
          description:
            'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        },
      ),
    ),
  },
  { description: 'The data for updating a translation.' },
)

export const AdminUpdateUserSchema = t.Object(
  {
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The user's first name." }),
    ),
    last_name: t.Optional(t.String({ title: 'last_name', description: "The user's last name." })),
    avatar_url: t.Optional(
      t.String({ title: 'avatar_url', description: "The URL of the user's avatar." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The user's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The properties to update in a user.' },
)

export const AdminUpdateVariantInventoryItemSchema = t.Object(
  {
    required_quantity: t.Number({
      title: 'required_quantity',
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
  },
  { description: "The properties to update of the variant's inventory item association." },
)

export const AdminUpdateViewConfigurationSchema = t.Object(
  {
    set_active: t.Optional(
      t.Boolean({ title: 'set_active', description: 'Whether the view is set as active.' }),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The view's name." })),
    is_system_default: t.Optional(
      t.Boolean({
        title: 'is_system_default',
        description: 'Whether the view is the system default.',
      }),
    ),
    configuration: t.Optional(
      t.Object(
        {
          search: t.Optional(
            t.String({ title: 'search', description: 'The search query used in the view.' }),
          ),
          visible_columns: t.Optional(
            t.Array(
              t.String({ title: 'visible_columns', description: "The visible column's name." }),
              { description: "The configuration's visible columns." },
            ),
          ),
          column_order: t.Optional(
            t.Array(t.String({ title: 'column_order', description: "The column's name." }), {
              description: 'The columns in the order they should be displayed.',
            }),
          ),
          column_widths: t.Optional(
            t.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: t.Optional(t.Object({}, { description: 'The filters applied to the view.' })),
          sorting: t.Optional(
            t.Object(
              {
                id: t.String({ title: 'id', description: 'The ID of the sorting column.' }),
                desc: t.Boolean({
                  title: 'desc',
                  description: 'Whether the sorting is descending.',
                }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
        },
        { description: "The view's configuration." },
      ),
    ),
  },
  { description: 'The details to update in a view configuration.' },
)

export const AdminUploadPreSignedUrlSchema = t.Object(
  {
    originalname: t.String({ title: 'originalname', description: "The file's original name." }),
    size: t.Number({ title: 'size', description: "The file's size in bytes." }),
    mime_type: t.String({
      example: 'text/csv',
      title: 'mime_type',
      description: "The file's mime type.",
    }),
    access: t.Optional(
      t.UnionEnum(['public', 'private'], {
        description:
          'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
        default: undefined,
      }),
    ),
  },
  { description: 'The details of the file to upload.' },
)

export const AdminUploadPreSignedUrlResponseSchema = t.Object(
  {
    url: t.String({ title: 'url', description: "The file's pre-signed upload URL." }),
    filename: t.String({ title: 'filename', description: "The file's filename." }),
    originalname: t.String({ title: 'originalname', description: "The file's orignal name." }),
    mime_type: t.String({
      example: 'text/csv',
      title: 'mime_type',
      description: "The file's mime type.",
    }),
    extension: t.String({
      example: 'csv',
      title: 'extension',
      description: "The file's extension.",
    }),
    size: t.Number({ title: 'size', description: "The file's size in bytes." }),
  },
  { description: 'The result of the pre-signed URL upload request.' },
)

export const AdminUserSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The user's ID." }),
    email: t.String({ format: 'email', title: 'email', description: "The user's email." }),
    first_name: t.String({ title: 'first_name', description: "The user's first name." }),
    last_name: t.String({ title: 'last_name', description: "The user's last name." }),
    avatar_url: t.String({ title: 'avatar_url', description: "The URL of the user's avatar." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The user's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the user was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the user was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the user was deleted.' }),
    roles: t.Optional(
      t.Array(t.String({ title: 'roles', description: "The role's roles." }), {
        description: "The user's roles.",
      }),
    ),
  },
  { description: "The user's details." },
)

export const AdminUserAuthProvidersResponseSchema = t.Object(
  {
    providers: t.Array(
      t.String({
        example: 'emailpass',
        title: 'providers',
        description: "The provider's identifier.",
      }),
      {
        description:
          'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
      },
    ),
  },
  {
    description:
      'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  },
)

export const AdminUserDeleteResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The user's ID." }),
    object: t.String({
      title: 'object',
      description: 'The name of the deleted object.',
      default: 'user',
    }),
    deleted: t.Boolean({ title: 'deleted', description: 'Whether the user was deleted.' }),
  },
  { description: 'The details of the deleted user.' },
)

export const AdminUserListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    users: t.Array(AdminUserSchema, { description: 'The list of users.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of users.' },
)

export const AdminUserResetPasswordTokenResponseSchema = t.Object(
  {
    token: t.String({
      title: 'token',
      description:
        "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
    }),
  },
  {
    description:
      "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  },
)

export const AdminUserResponseSchema = t.Object(
  { user: AdminUserSchema },
  { description: "The user's details." },
)

export const AdminUserRoleListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items retrieved.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    roles: t.Array(AdminRbacRoleSchema, { description: 'The list of roles.' }),
  },
  { description: 'The paginated list of roles assigned to the user.' },
)

export const AdminViewConfigurationSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The view configuration's ID." }),
    entity: t.String({
      title: 'entity',
      description: 'The entity the view configuration belongs to.',
    }),
    name: t.String({ title: 'name', description: "The view configuration's name." }),
    user_id: t.String({
      title: 'user_id',
      description:
        'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
    }),
    is_system_default: t.Boolean({
      title: 'is_system_default',
      description: 'Whether the view configuration is the system default.',
    }),
    configuration: t.Optional(
      t.Object(
        {
          visible_columns: t.Array(
            t.String({ title: 'visible_columns', description: "The visible column's name." }),
            { description: "The configuration's visible columns." },
          ),
          column_order: t.Array(
            t.String({ title: 'column_order', description: "The column's name." }),
            { description: 'The columns in the order they should be displayed.' },
          ),
          column_widths: t.Optional(
            t.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: t.Optional(t.Object({}, { description: 'The filters applied to the view.' })),
          sorting: t.Optional(
            t.Object(
              {
                id: t.String({ title: 'id', description: 'The ID of the sorting column.' }),
                desc: t.Boolean({
                  title: 'desc',
                  description: 'Whether the sorting is descending.',
                }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
          search: t.Optional(
            t.String({ title: 'search', description: "The configuration's search." }),
          ),
        },
        { description: "The view's configuration." },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the view configuration was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the view configuration was updated.',
    }),
  },
  { description: 'The details of a view configuration.' },
)

export const AdminViewConfigurationResponseSchema = t.Object(
  { view_configuration: AdminViewConfigurationSchema },
  { description: 'The details of a view configuration.' },
)

export const AdminViewsEntityColumnsResponseSchema = t.Object(
  { columns: t.Array(AdminColumnSchema, { description: "The view's columns." }) },
  { description: "The view's columns." },
)

export const WorkflowExecutionFnSchema = t.Object(
  {
    state: t.UnionEnum(
      [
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
      ],
      { description: "The invokation step's state.", default: undefined },
    ),
    status: t.UnionEnum(['idle', 'ok', 'waiting_response', 'temp_failure', 'permanent_failure'], {
      description: "The invokation step's state.",
      default: undefined,
    }),
  },
  { description: "The state of the step's invokation function." },
)

export const WorkflowExecutionDefinitionSchema = t.Object(
  {
    async: t.Optional(t.Boolean({ title: 'async', description: 'Whether the step is async.' })),
    compensateAsync: t.Optional(
      t.Boolean({
        title: 'compensateAsync',
        description: 'Whether the compensation function of the step is async.',
      }),
    ),
    noCompensation: t.Optional(
      t.Boolean({
        title: 'noCompensation',
        description: "Whether the step doesn't have a compensation function.",
      }),
    ),
    continueOnPermanentFailure: t.Optional(
      t.Boolean({
        title: 'continueOnPermanentFailure',
        description:
          'Whether the workflow should continue executing even if its status is changed to failed.',
      }),
    ),
    skipOnPermanentFailure: t.Optional(
      t.Union([
        t.String({
          title: 'skipOnPermanentFailure',
          description: 'The ID of the step to skip to in case of a permanent failure.',
        }),
        t.Boolean({
          title: 'skipOnPermanentFailure',
          description:
            'Whether the workflow should skip subsequent steps in case of a permanent failure.',
        }),
      ]),
    ),
    maxRetries: t.Optional(
      t.Number({
        title: 'maxRetries',
        description: 'The maximum number of times to retry the step.',
      }),
    ),
    noWait: t.Optional(
      t.Boolean({
        title: 'noWait',
        description:
          "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
        default: false,
      }),
    ),
    retryInterval: t.Optional(
      t.Number({
        title: 'retryInterval',
        description: 'The interval in seconds between retry attempts when the step fails.',
      }),
    ),
    retryIntervalAwaiting: t.Optional(
      t.Number({
        title: 'retryIntervalAwaiting',
        description:
          'The interval in seconds to retry a step even if its status is `waiting_response`.',
      }),
    ),
    saveResponse: t.Optional(
      t.Boolean({ title: 'saveResponse', description: "Whether the step's response is stored." }),
    ),
    timeout: t.Optional(
      t.Number({
        title: 'timeout',
        description:
          "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
      }),
    ),
    autoRetry: t.Optional(
      t.Boolean({
        title: 'autoRetry',
        description: 'Whether the step should be automatically retried if it fails.',
      }),
    ),
    maxAwaitingRetries: t.Optional(
      t.Number({
        title: 'maxAwaitingRetries',
        description:
          "The maximum number of times to retry the step while it's in the `waiting_response` state.",
      }),
    ),
  },
  { description: "The step's definition details." },
)

export const AdminWorkflowExecutionExecutionSchema = t.Object(
  {
    steps: t.Record(
      t.String(),
      t.Object({
        id: t.Optional(t.String({ title: 'id', description: "The step's ID." })),
        invoke: t.Optional(WorkflowExecutionFnSchema),
        definition: t.Optional(WorkflowExecutionDefinitionSchema),
        compensate: t.Optional(WorkflowExecutionFnSchema),
        depth: t.Optional(
          t.Number({
            title: 'depth',
            description: "The step's depth in the workflow's execution.",
          }),
        ),
        startedAt: t.Optional(
          t.Number({
            title: 'startedAt',
            description: 'The timestamp the step started executing.',
          }),
        ),
      }),
      {
        description:
          "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
      },
    ),
  },
  { description: "The workflow execution's steps details." },
)

export const WorkflowExecutionContextSchema = t.Object(
  {
    data: t.Optional(
      t.Object(
        {
          invoke: t.Record(
            t.String(),
            t.Object({
              output: t.Optional(
                t.Object(
                  { output: t.Unknown(), compensateInput: t.Unknown() },
                  { description: "The invokation's details." },
                ),
              ),
            }),
            { description: "The step's invokation details." },
          ),
          payload: t.Optional(t.Unknown()),
        },
        { description: "The context's data." },
      ),
    ),
    compensate: t.Object({}, { description: "The context's compensate." }),
    errors: t.Array(
      t.Object(
        {
          error: t.Object({}, { description: "The error's details." }),
          action: t.String({ title: 'action', description: "The error's action." }),
          handlerType: t.String({ title: 'handlerType', description: "The error's handler type." }),
        },
        { description: "The error's details." },
      ),
      { description: "The context's errors." },
    ),
  },
  { description: "The workflow execution's context." },
)

export const AdminWorkflowExecutionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The workflow execution's ID." }),
    workflow_id: t.String({ title: 'workflow_id', description: 'The ID of the workflow.' }),
    transaction_id: t.String({
      title: 'transaction_id',
      description: "The workflow execution's transaction ID.",
    }),
    execution: AdminWorkflowExecutionExecutionSchema,
    context: WorkflowExecutionContextSchema,
    state: t.UnionEnum(
      [
        'not_started',
        'invoking',
        'waiting_to_compensate',
        'compensating',
        'done',
        'reverted',
        'failed',
      ],
      { description: "The workflow execution's state.", default: undefined },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the workflow execution was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the workflow execution was updated.',
    }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the workflow execution was deleted.' }),
    ),
  },
  { description: "The workflows execution's details." },
)

export const AdminWorkflowExecutionResponseSchema = t.Object(
  { workflow_execution: AdminWorkflowExecutionSchema },
  { description: "The workflow execution's details." },
)

export const ApiKeyResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The API key's ID." }),
    token: t.String({ title: 'token', description: "The API key's token." }),
    redacted: t.String({
      title: 'redacted',
      description:
        "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
    }),
    title: t.String({ title: 'title', description: "The API key's title." }),
    type: t.UnionEnum(['secret', 'publishable'], {
      description:
        "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
      default: undefined,
    }),
    last_used_at: t.Date({
      title: 'last_used_at',
      description: 'The date the API key was last used.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the API key.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the API key was created.' }),
    revoked_by: t.String({
      title: 'revoked_by',
      description: 'The ID of the user that revoked the API key.',
    }),
    revoked_at: t.Date({ title: 'revoked_at', description: 'The date the API key was revoked.' }),
  },
  { description: "The API key's details." },
)

export const AuthAdminSessionResponseSchema = t.Object(
  { user: AdminUserSchema },
  { description: "The authenticated user's details." },
)

export const AuthCallbackResponseSchema = t.Object(
  {
    location: t.String({
      title: 'location',
      description:
        'The location to redirect the user to for further authentication with the third-party provider.',
    }),
  },
  { description: "The authentication's details." },
)

export const AuthProviderSchema = t.Object(
  {
    id: t.String({
      title: 'id',
      description:
        'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
    }),
    identifier: t.String({
      title: 'identifier',
      description: "The provider's static identifier (for example, `oidc` or `emailpass`).",
    }),
    display_name: t.String({
      title: 'display_name',
      description: 'The name to display for the provider in a frontend application.',
    }),
    flow: t.UnionEnum(['credentials', 'redirect'], {
      description:
        'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
      default: undefined,
    }),
  },
  {
    description:
      'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  },
)

export const AuthProvidersListResponseSchema = t.Object(
  { providers: t.Array(AuthProviderSchema, { description: 'The list of auth providers.' }) },
  { description: 'The response of listing the auth providers available.' },
)

export const AuthResponseSchema = t.Object(
  {
    token: t.String({
      title: 'token',
      description: 'The JWT token used for registration or authentication.',
    }),
  },
  { description: "The authentication's details." },
)

export const StoreCustomerAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    address_name: t.String({ title: 'address_name', description: "The address's name." }),
    is_default_shipping: t.Boolean({
      title: 'is_default_shipping',
      description: 'Whether the address is used for shipping by default.',
    }),
    is_default_billing: t.Boolean({
      title: 'is_default_billing',
      description: 'Whether the address is used for billing by default.',
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer the address belongs to.',
    }),
    company: t.String({ title: 'company', description: "The address's company." }),
    first_name: t.String({ title: 'first_name', description: "The address's first name." }),
    last_name: t.String({ title: 'last_name', description: "The address's last name." }),
    address_1: t.String({ title: 'address_1', description: "The address's first line." }),
    address_2: t.String({ title: 'address_2', description: "The address's second line." }),
    city: t.String({ title: 'city', description: "The address's city." }),
    country_code: t.String({
      example: 'usd',
      title: 'country_code',
      description: "The address's country code.",
    }),
    province: t.String({
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
      example: 'us-ca',
      title: 'province',
      description: "The address's lower-case ISO 3166-2 province code.",
    }),
    postal_code: t.String({ title: 'postal_code', description: "The address's postal code." }),
    phone: t.String({ title: 'phone', description: "The address's phone." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: "The customer address's details" },
)

export const StoreCustomerSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The customer's ID." }),
    email: t.String({ format: 'email', title: 'email', description: "The customer's email." }),
    default_billing_address_id: t.String({
      title: 'default_billing_address_id',
      description: 'The ID of the address used for billing by default.',
    }),
    default_shipping_address_id: t.String({
      title: 'default_shipping_address_id',
      description: 'The ID of the address used for shipping by default.',
    }),
    company_name: t.String({ title: 'company_name', description: "The customer's company name." }),
    first_name: t.String({ title: 'first_name', description: "The customer's first name." }),
    last_name: t.String({ title: 'last_name', description: "The customer's last name." }),
    addresses: t.Array(StoreCustomerAddressSchema, { description: "The customer's addresses." }),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the customer was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the customer was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the customer was deleted.' }),
    ),
  },
  { description: "The customer's details." },
)

export const AuthStoreSessionResponseSchema = t.Object(
  { user: StoreCustomerSchema },
  { description: "The authenticated customer's details." },
)

export const BaseRegionCountrySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The country's ID." }),
    iso_2: t.Optional(
      t.String({ example: 'us', title: 'iso_2', description: "The country's iso 2." }),
    ),
    iso_3: t.Optional(
      t.String({ example: 'usa', title: 'iso_3', description: "The country's iso 3." }),
    ),
    num_code: t.Optional(
      t.String({ example: 840, title: 'num_code', description: "The country's num code." }),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The country's name." })),
    display_name: t.Optional(
      t.String({ title: 'display_name', description: "The country's display name." }),
    ),
  },
  { description: "The country's details." },
)

export const BaseRegionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The region's ID." }),
    name: t.String({ title: 'name', description: "The region's name." }),
    currency_code: t.String({ title: 'currency_code', description: "The region's currency code." }),
    automatic_taxes: t.Optional(
      t.Boolean({ title: 'automatic_taxes', description: "The region's automatic taxes." }),
    ),
    countries: t.Optional(
      t.Array(BaseRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: t.Optional(
      t.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The region's metadata.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: "The region's created at." }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: "The region's updated at." }),
    ),
  },
  { description: "The region's details." },
)

export const BaseCartAddressSchema = t.Object({}, { description: "The cart's shipping address." })

export const BaseShippingMethodTaxLineSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method this tax line belongs to.',
    }),
    total: t.Number({
      title: 'total',
      description: "The method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The method's total excluding taxes, including promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The charged rate.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider used to calculate the tax line.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
  },
  { description: "The tax line's details" },
)

export const BaseShippingMethodAdjustmentSchema = t.Object(
  {
    shipping_method: t.Object({}),
    shipping_method_id: t.String({
      title: 'shipping_method_id',
      description: 'The ID of the shipping method this adjustment applies on.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    cart_id: t.String({ title: 'cart_id', description: 'The ID of the associated cart.' }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({ title: 'promotion_id', description: 'The ID of the applied promotion.' }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
  },
  { description: "The adjustment's details." },
)

export const BaseCartShippingMethodSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart this shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount is tax inclusive.",
    }),
    shipping_option_id: t.Optional(
      t.String({
        title: 'shipping_option_id',
        description: 'The ID of the shipping option this method was created from.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
          description:
            "The shipping method's data, useful for fulfillment handling by third-party services.",
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    tax_lines: t.Optional(
      t.Array(BaseShippingMethodTaxLineSchema, { description: "The shipping method's tax lines." }),
    ),
    adjustments: t.Optional(
      t.Array(BaseShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments, such as applied promotions.",
      }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
    original_total: t.Optional(
      t.Number({
        title: 'original_total',
        description: "The shipping method's original total before discounts, including taxes.",
      }),
    ),
    original_subtotal: t.Optional(
      t.Number({
        title: 'original_subtotal',
        description: "The shipping method's original subtotal before discounts, excluding taxes.",
      }),
    ),
    original_tax_total: t.Optional(
      t.Number({
        title: 'original_tax_total',
        description: "The shipping method's original tax total before discounts.",
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'total',
        description: "The shipping method's total after discounts, including taxes.",
      }),
    ),
    subtotal: t.Optional(
      t.Number({
        title: 'subtotal',
        description: "The shipping method's subtotal before discounts, excluding taxes.",
      }),
    ),
    tax_total: t.Optional(
      t.Number({
        title: 'tax_total',
        description: "The shipping method's tax total after discounts.",
      }),
    ),
    discount_total: t.Optional(
      t.Number({
        title: 'discount_total',
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
      }),
    ),
    discount_tax_total: t.Optional(
      t.Number({
        title: 'discount_tax_total',
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
      }),
    ),
  },
  { description: "A cart's shipping method." },
)

export const BaseCartSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The cart's ID." }),
    region: t.Optional(BaseRegionSchema),
    region_id: t.Optional(t.String({ title: 'region_id', description: "The cart's region id." })),
    customer_id: t.Optional(
      t.String({ title: 'customer_id', description: "The cart's customer id." }),
    ),
    sales_channel_id: t.Optional(
      t.String({ title: 'sales_channel_id', description: "The cart's sales channel id." }),
    ),
    email: t.Optional(
      t.String({ format: 'email', title: 'email', description: "The cart's email." }),
    ),
    currency_code: t.String({ title: 'currency_code', description: "The cart's currency code." }),
    shipping_address: t.Optional(BaseCartAddressSchema),
    billing_address: t.Optional(BaseCartAddressSchema),
    items: t.Optional(t.Array(t.Object({}), { description: "The cart's items." })),
    shipping_methods: t.Optional(
      t.Array(BaseCartShippingMethodSchema, { description: "The cart's shipping methods." }),
    ),
    payment_collection: t.Optional(BasePaymentCollectionSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The cart's metadata.",
        },
      ),
    ),
    created_at: t.Optional(t.Date({ title: 'created_at', description: "The cart's created at." })),
    updated_at: t.Optional(t.Date({ title: 'updated_at', description: "The cart's updated at." })),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description:
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description:
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: t.Number({
      title: 'total',
      description: "The cart's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description:
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description:
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description:
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The cart's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The cart's gift card tax total.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    completed_at: t.Optional(
      t.Date({ title: 'completed_at', description: 'The date the cart was completed.' }),
    ),
  },
  { description: "The item's cart." },
)

export const BaseLineItemAdjustmentSchema = t.Object(
  {
    item: t.Object({}),
    item_id: t.String({
      title: 'item_id',
      description: 'The ID of the item this adjustment applies on.',
    }),
    id: t.String({ title: 'id', description: "The adjustment's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The adjustment's code." })),
    amount: t.Number({ title: 'amount', description: "The adjustment's amount." }),
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart this adjustment belongs to.',
    }),
    description: t.Optional(
      t.String({ title: 'description', description: "The adjustment's description." }),
    ),
    promotion_id: t.Optional(
      t.String({
        title: 'promotion_id',
        description: 'The ID of the promotion applied by this adjustment.',
      }),
    ),
    provider_id: t.Optional(
      t.String({ title: 'provider_id', description: "The adjustment's provider ID." }),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the adjustment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the adjustment was updated.',
    }),
  },
  { description: "The adjustment's details." },
)

export const BaseCartLineItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The item's subtitle." })),
    thumbnail: t.Optional(t.String({ title: 'thumbnail', description: "The item's thumbnail." })),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    product: t.Optional(BaseProductSchema),
    product_id: t.Optional(
      t.String({ title: 'product_id', description: "The item's product id." }),
    ),
    product_title: t.Optional(
      t.String({ title: 'product_title', description: "The item's product title." }),
    ),
    product_description: t.Optional(
      t.String({ title: 'product_description', description: "The item's product description." }),
    ),
    product_subtitle: t.Optional(
      t.String({ title: 'product_subtitle', description: "The item's product subtitle." }),
    ),
    product_type: t.Optional(
      t.String({ title: 'product_type', description: "The item's product type." }),
    ),
    product_collection: t.Optional(
      t.String({ title: 'product_collection', description: "The item's product collection." }),
    ),
    product_handle: t.Optional(
      t.String({ title: 'product_handle', description: "The item's product handle." }),
    ),
    variant: t.Optional(BaseProductVariantSchema),
    variant_id: t.Optional(
      t.String({ title: 'variant_id', description: "The item's variant id." }),
    ),
    variant_sku: t.Optional(
      t.String({ title: 'variant_sku', description: "The item's variant sku." }),
    ),
    variant_barcode: t.Optional(
      t.String({ title: 'variant_barcode', description: "The item's variant barcode." }),
    ),
    variant_title: t.Optional(
      t.String({ title: 'variant_title', description: "The item's variant title." }),
    ),
    variant_option_values: t.Optional(
      t.Object({}, { description: "The item's variant option values." }),
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: "The item's requires shipping.",
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: "The item's is discountable.",
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "The item's is tax inclusive.",
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: "The item's compare at unit price.",
      }),
    ),
    unit_price: t.Number({ title: 'unit_price', description: "The item's unit price." }),
    tax_lines: t.Optional(t.Array(t.Object({}), { description: "The item's tax lines." })),
    adjustments: t.Optional(
      t.Array(BaseLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    cart: BaseCartSchema,
    cart_id: t.String({ title: 'cart_id', description: "The item's cart id." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata.",
        },
      ),
    ),
    created_at: t.Optional(t.Date({ title: 'created_at', description: "The item's created at." })),
    updated_at: t.Optional(t.Date({ title: 'updated_at', description: "The item's updated at." })),
    deleted_at: t.Optional(t.Date({ title: 'deleted_at', description: "The item's deleted at." })),
    original_total: t.Optional(
      t.Number({
        title: 'original_total',
        description: "The line item's original total before discounts, including taxes.",
      }),
    ),
    original_subtotal: t.Optional(
      t.Number({
        title: 'original_subtotal',
        description: "The line item's original subtotal before discounts, excluding taxes.",
      }),
    ),
    original_tax_total: t.Optional(
      t.Number({
        title: 'original_tax_total',
        description: "The line item's original tax total before discounts.",
      }),
    ),
    item_total: t.Optional(
      t.Number({
        title: 'item_total',
        description: "The line item's total after discounts, including taxes.",
      }),
    ),
    item_subtotal: t.Optional(
      t.Number({
        title: 'item_subtotal',
        description: "The line item's subtotal before discounts, excluding taxes.",
      }),
    ),
    item_tax_total: t.Optional(
      t.Number({
        title: 'item_tax_total',
        description: "The line item's tax total after discounts.",
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'total',
        description: "The line item's total after discounts, including taxes.",
      }),
    ),
    subtotal: t.Optional(
      t.Number({
        title: 'subtotal',
        description: "The line item's subtotal before discounts, excluding taxes.",
      }),
    ),
    tax_total: t.Optional(
      t.Number({ title: 'tax_total', description: "The line item's tax total after discounts." }),
    ),
    discount_total: t.Optional(
      t.Number({
        title: 'discount_total',
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts.',
      }),
    ),
    discount_tax_total: t.Optional(
      t.Number({
        title: 'discount_tax_total',
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
      }),
    ),
  },
  { description: "The tax line's item." },
)

export const BaseFulfillmentProviderSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The provider's ID." }),
    is_enabled: t.Boolean({ title: 'is_enabled', description: 'Whether the provider is enabled.' }),
  },
  { description: "The fulfillment provider's details." },
)

export const BaseLineItemTaxLineSchema = t.Object(
  {
    item: BaseCartLineItemSchema,
    item_id: t.String({
      title: 'item_id',
      description: 'The ID of the line item this tax line belongs to.',
    }),
    total: t.Number({
      title: 'total',
      description: "The item's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    id: t.String({ title: 'id', description: "The tax line's ID." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The tax line's description." }),
    ),
    tax_rate_id: t.Optional(
      t.String({ title: 'tax_rate_id', description: 'The ID of the applied tax rate.' }),
    ),
    code: t.String({ title: 'code', description: 'The code that the tax rate is identified by.' }),
    rate: t.Number({ title: 'rate', description: 'The charged rate.' }),
    provider_id: t.Optional(
      t.String({
        title: 'provider_id',
        description: 'The ID of the tax provider used to calculate the tax line.',
      }),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the tax line was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tax line was updated.' }),
  },
  { description: "The tax line's details." },
)

export const CampaignResponseSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The campaign's ID." }),
    name: t.String({ title: 'name', description: "The campaign's name." }),
    description: t.String({ title: 'description', description: "The campaign's description." }),
    currency: t.String({ title: 'currency', description: "The campaign's currency." }),
    campaign_identifier: t.String({
      title: 'campaign_identifier',
      description: "The campaign's campaign identifier.",
    }),
    starts_at: t.String({ title: 'starts_at', description: "The campaign's starts at." }),
    ends_at: t.String({ title: 'ends_at', description: "The campaign's ends at." }),
    budget: t.Object(
      {
        id: t.String({ title: 'id', description: "The budget's ID." }),
        type: t.UnionEnum(['spend', 'usage'], { default: undefined }),
        currency_code: t.String({
          title: 'currency_code',
          description: "The budget's currency code.",
        }),
        limit: t.Number({ title: 'limit', description: "The budget's limit." }),
        used: t.Number({ title: 'used', description: "The budget's used." }),
      },
      { description: "The campaign's budget." },
    ),
  },
  { description: "The campaign's details." },
)

export const CreateAddressSchema = t.Object(
  {
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer this address belongs to.',
      }),
    ),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The address's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The address to create.' },
)

export const CustomerGroupInCustomerFiltersSchema = t.Object(
  {
    id: t.Union([
      t.String({ title: 'id', description: "Filter by a group's ID." }),
      t.Array(t.String({ title: 'id', description: "A group's ID." }), {
        description: 'Filter by group IDs.',
      }),
    ]),
    name: t.Union([
      t.String({ title: 'name', description: "Filter by a group's name." }),
      t.Array(t.String({ title: 'name', description: "A group's name." }), {
        description: 'Filter by group names.',
      }),
    ]),
    created_at: t.Object(
      {
        $and: t.Optional(
          t.Array(t.Object({}), {
            title: '$and',
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: t.Optional(
          t.Array(t.Object({}), {
            title: '$or',
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: t.Optional(
          t.Union([
            t.String({ title: '$eq', description: 'Filter by an exact match.' }),
            t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: t.Optional(
          t.String({ title: '$ne', description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: t.Optional(
          t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: t.Optional(
          t.Array(t.String({ title: '$nin', description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: t.Optional(
          t.Union([
            t.String({
              title: '$not',
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            t.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            t.Array(
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: t.Optional(
          t.String({
            title: '$gt',
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: t.Optional(
          t.String({
            title: '$gte',
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: t.Optional(
          t.String({
            title: '$lt',
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: t.Optional(
          t.String({
            title: '$lte',
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: t.Optional(
          t.String({
            title: '$like',
            description: 'Apply a `like` filter. Useful for strings only.',
          }),
        ),
        $re: t.Optional(
          t.String({ title: '$re', description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: t.Optional(
          t.String({
            title: '$ilike',
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: t.Optional(
          t.String({ title: '$fulltext', description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: t.Optional(
          t.Array(
            t.String({
              title: '$overlap',
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: t.Optional(
          t.Array(
            t.String({
              title: '$contains',
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: t.Optional(
          t.Array(
            t.String({
              title: '$contained',
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: t.Optional(
          t.Boolean({
            title: '$exists',
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's creation date." },
    ),
    updated_at: t.Object(
      {
        $and: t.Optional(
          t.Array(t.Object({}), {
            title: '$and',
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: t.Optional(
          t.Array(t.Object({}), {
            title: '$or',
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: t.Optional(
          t.Union([
            t.String({ title: '$eq', description: 'Filter by an exact match.' }),
            t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: t.Optional(
          t.String({ title: '$ne', description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: t.Optional(
          t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: t.Optional(
          t.Array(t.String({ title: '$nin', description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: t.Optional(
          t.Union([
            t.String({
              title: '$not',
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            t.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            t.Array(
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: t.Optional(
          t.String({
            title: '$gt',
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: t.Optional(
          t.String({
            title: '$gte',
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: t.Optional(
          t.String({
            title: '$lt',
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: t.Optional(
          t.String({
            title: '$lte',
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: t.Optional(
          t.String({
            title: '$like',
            description: 'Apply a `like` filter. Useful for strings only.',
          }),
        ),
        $re: t.Optional(
          t.String({ title: '$re', description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: t.Optional(
          t.String({
            title: '$ilike',
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: t.Optional(
          t.String({ title: '$fulltext', description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: t.Optional(
          t.Array(
            t.String({
              title: '$overlap',
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: t.Optional(
          t.Array(
            t.String({
              title: '$contains',
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: t.Optional(
          t.Array(
            t.String({
              title: '$contained',
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: t.Optional(
          t.Boolean({
            title: '$exists',
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's update date." },
    ),
    deleted_at: t.Object(
      {
        $and: t.Optional(
          t.Array(t.Object({}), {
            title: '$and',
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: t.Optional(
          t.Array(t.Object({}), {
            title: '$or',
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: t.Optional(
          t.Union([
            t.String({ title: '$eq', description: 'Filter by an exact match.' }),
            t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: t.Optional(
          t.String({ title: '$ne', description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: t.Optional(
          t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: t.Optional(
          t.Array(t.String({ title: '$nin', description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: t.Optional(
          t.Union([
            t.String({
              title: '$not',
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            t.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            t.Array(
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: t.Optional(
          t.String({
            title: '$gt',
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: t.Optional(
          t.String({
            title: '$gte',
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: t.Optional(
          t.String({
            title: '$lt',
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: t.Optional(
          t.String({
            title: '$lte',
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: t.Optional(
          t.String({
            title: '$like',
            description: 'Apply a `like` filter. Useful for strings only.',
          }),
        ),
        $re: t.Optional(
          t.String({ title: '$re', description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: t.Optional(
          t.String({
            title: '$ilike',
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: t.Optional(
          t.String({ title: '$fulltext', description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: t.Optional(
          t.Array(
            t.String({
              title: '$overlap',
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: t.Optional(
          t.Array(
            t.String({
              title: '$contains',
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: t.Optional(
          t.Array(
            t.String({
              title: '$contained',
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: t.Optional(
          t.Boolean({
            title: '$exists',
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's deletion date." },
    ),
  },
  { description: 'Filter by customer groups to get their associated customers.' },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['invalid_state_error', 'invalid_request_error', 'api_error', 'unknown_error'], {
        description: 'A slug code to indicate the type of the error.',
        default: undefined,
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'first_name must be a string',
        description: 'Description of the error that occurred.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'A slug indicating the type of the error.', default: undefined },
      ),
    ),
  },
  { title: 'Response Error' },
)

export const InventoryLevelSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The inventory level's ID." }),
    inventory_item_id: t.String({
      title: 'inventory_item_id',
      description: 'The ID of the associated inventory item.',
    }),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the associated location.',
    }),
    stocked_quantity: t.Number({
      title: 'stocked_quantity',
      description: "The inventory level's stocked quantity.",
    }),
    reserved_quantity: t.Number({
      title: 'reserved_quantity',
      description: "The inventory level's reserved quantity.",
    }),
    available_quantity: t.Number({
      title: 'available_quantity',
      description: "The inventory level's available quantity.",
    }),
    incoming_quantity: t.Number({
      title: 'incoming_quantity',
      description: "The inventory level's incoming quantity.",
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The inventory level's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The inventory level's details" },
)

export const OrderReturnItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return item's ID." }),
    quantity: t.Number({ title: 'quantity', description: "The return item's quantity." }),
    received_quantity: t.Optional(
      t.Number({
        title: 'received_quantity',
        description:
          'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
      }),
    ),
    reason_id: t.Optional(
      t.String({
        title: 'reason_id',
        description: 'The ID of the return reason associated with the item.',
      }),
    ),
    item_id: t.String({ title: 'item_id', description: 'The ID of the associated order item.' }),
    return_id: t.String({
      title: 'return_id',
      description: 'The ID of the return this return item belongs to.',
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the return belongs to.',
    }),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    ),
    damaged_quantity: t.Optional(
      t.Number({ title: 'damaged_quantity', description: "The item's damaged quantity." }),
    ),
  },
  { description: "The item's items." },
)

export const OrderClaimSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The claim's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order associated with the claim.',
    }),
    claim_items: t.Array(BaseClaimItemSchema, {
      description: 'The order items targetted by the claim.',
    }),
    additional_items: t.Array(BaseClaimItemSchema, {
      description: 'The outbound or new items of the claim.',
    }),
    return: t.Optional(t.Object({})),
    return_id: t.Optional(
      t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether the customer should be notified about changes in the claim.',
      }),
    ),
    refund_amount: t.Optional(
      t.Number({ title: 'refund_amount', description: 'The amount to be refunded.' }),
    ),
    display_id: t.Number({ title: 'display_id', description: "The claim's display ID." }),
    shipping_methods: t.Optional(
      t.Array(OrderShippingMethodSchema, { description: "The claim's shipping methods." }),
    ),
    transactions: t.Optional(
      t.Array(OrderTransactionSchema, {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
        description: "The claim's transactions.",
      }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The claim's metadata, used to store custom key-value pairs.",
      },
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: "The claim's creation date." }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: "The claim's update date." }),
    ),
    type: t.UnionEnum(['replace', 'refund'], {
      description: "The claim's type.",
      default: undefined,
    }),
    order: t.Optional(OrderSchema),
    order_version: t.Number({ title: 'order_version', description: "The claim's order version." }),
    raw_refund_amount: t.Optional(
      t.Union([
        t.String({ title: 'raw_refund_amount', description: "The claim's raw refund amount." }),
        t.Number({ title: 'raw_refund_amount', description: "The claim's raw refund amount." }),
        t.String({ title: 'raw_refund_amount', description: "The claim's raw refund amount." }),
        t.Number({ title: 'raw_refund_amount', description: "The claim's raw refund amount." }),
      ]),
    ),
    created_by: t.Optional(
      t.String({ title: 'created_by', description: 'The ID of the user that created the claim.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the claim was deleted.' }),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the claim was canceled.' }),
    ),
  },
  { description: "The order change's claim." },
)

export const ReturnSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return's ID." }),
    status: t.UnionEnum(['canceled', 'requested', 'received', 'partially_received'], {
      description: "The return's status.",
      default: undefined,
    }),
    refund_amount: t.Optional(
      t.Number({ title: 'refund_amount', description: 'The amount refunded by this return.' }),
    ),
    order_id: t.String({ title: 'order_id', description: 'The ID of the associated order.' }),
    items: t.Array(OrderReturnItemSchema, { description: "The return's items." }),
    shipping_methods: t.Optional(
      t.Array(OrderShippingMethodSchema, { description: "The return's shipping methods." }),
    ),
    transactions: t.Optional(
      t.Array(OrderTransactionSchema, { description: "The return's transactions." }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The return's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the return was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the return was updated.' }),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the return was canceled.' }),
    ),
    raw_refund_amount: t.Optional(
      t.Union([
        t.String({
          title: 'raw_refund_amount',
          description: "The return order's raw refund amount.",
        }),
        t.Number({
          title: 'raw_refund_amount',
          description: "The return order's raw refund amount.",
        }),
        t.String({
          title: 'raw_refund_amount',
          description: "The return order's raw refund amount.",
        }),
        t.Number({
          title: 'raw_refund_amount',
          description: "The return order's raw refund amount.",
        }),
      ]),
    ),
    order: t.Optional(OrderSchema),
    exchange_id: t.Optional(
      t.String({
        title: 'exchange_id',
        description: 'The ID of the exchange this return belongs to, if any.',
      }),
    ),
    exchange: t.Optional(t.Object({})),
    claim_id: t.Optional(
      t.String({
        title: 'claim_id',
        description: 'The ID of the claim this return belongs to, if any.',
      }),
    ),
    claim: t.Optional(OrderClaimSchema),
    display_id: t.Number({ title: 'display_id', description: "The return order's display ID." }),
    location_id: t.Optional(
      t.String({
        title: 'location_id',
        description: 'The ID of the stock location the items are returned to.',
      }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to notify the customer about changes in the return.',
      }),
    ),
    created_by: t.Optional(
      t.String({ title: 'created_by', description: 'The ID of the user that created the return.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the return was deleted.' }),
    ),
    requested_at: t.Optional(
      t.Date({ title: 'requested_at', description: 'The date the return was requested.' }),
    ),
    received_at: t.Optional(
      t.Date({ title: 'received_at', description: 'The date the return was received.' }),
    ),
  },
  { description: "The return's details." },
)

export const OrderExchangeSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the exchange is created for.',
    }),
    additional_items: t.Array(BaseExchangeItemSchema, {
      description: 'The new items (outbound) sent by the exchange.',
    }),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description: 'Whether to send the customer notifications when the exchange is updated.',
      }),
    ),
    difference_due: t.Optional(
      t.Number({
        title: 'difference_due',
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      }),
    ),
    return: t.Optional(ReturnSchema),
    return_id: t.Optional(
      t.String({ title: 'return_id', description: 'The ID of the associated exchange.' }),
    ),
    id: t.String({ title: 'id', description: "The exchange's ID." }),
    display_id: t.Number({ title: 'display_id', description: "The exchange's display ID." }),
    shipping_methods: t.Optional(
      t.Array(OrderShippingMethodSchema, {
        description: 'The shipping methods used to send the new (outbound) items.',
      }),
    ),
    transactions: t.Optional(
      t.Array(OrderTransactionSchema, {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
        description: "The exchange's transactions.",
      }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The exchange's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date that the exchange was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date that the exchange was updated.' }),
    ),
    order: t.Optional(OrderSchema),
    order_version: t.Number({
      title: 'order_version',
      description: 'The version of the order when the exchange is applied.',
    }),
    raw_difference_due: t.Optional(
      t.Union([
        t.String({
          title: 'raw_difference_due',
          description: "The exchange's raw difference due.",
        }),
        t.Number({
          title: 'raw_difference_due',
          description: "The exchange's raw difference due.",
        }),
        t.String({
          title: 'raw_difference_due',
          description: "The exchange's raw difference due.",
        }),
        t.Number({
          title: 'raw_difference_due',
          description: "The exchange's raw difference due.",
        }),
      ]),
    ),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description:
          'Whether variants that are out of stock can be added to the exchange as outbound items.',
      }),
    ),
    created_by: t.Optional(
      t.String({
        title: 'created_by',
        description: 'The ID of the user that created the exchange.',
      }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the exchange was deleted.' }),
    ),
    canceled_at: t.Optional(
      t.Date({ title: 'canceled_at', description: 'The date the exchange was canceled.' }),
    ),
  },
  { description: "The order change's exchange." },
)

export const OrderChangeActionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The action's ID." }),
    order_change_id: t.String({
      title: 'order_change_id',
      description: 'The ID of the order change that the action belongs to.',
    }),
    order_change: t.Object({}),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the associated change is for.',
    }),
    return_id: t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    claim_id: t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    exchange_id: t.String({
      title: 'exchange_id',
      description: 'The ID of the associated exchange.',
    }),
    order: OrderSchema,
    reference: t.UnionEnum(['claim', 'exchange', 'return', 'order_shipping_method'], {
      title: 'reference',
      description: 'The name of the table this action applies on.',
      default: undefined,
    }),
    reference_id: t.String({
      title: 'reference_id',
      description: 'The ID of the record in the referenced table.',
    }),
    action: t.UnionEnum(
      [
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
      ],
      { description: 'The applied action.', default: undefined },
    ),
    details: t.Object(
      {},
      { example: { reference_id: 123, quantity: 1 }, description: "The action's details." },
    ),
    internal_note: t.String({
      title: 'internal_note',
      description: "A note that's viewed only by admin users.",
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the action was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the action was updated.' }),
    ordering: t.Number({
      title: 'ordering',
      description: "The action's ordering among other actions in the same order change.",
    }),
  },
  { description: "The order change action's details." },
)

export const OrderChangeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The order change's ID." }),
    version: t.Number({
      title: 'version',
      description:
        "The order change's version. This will be the order's version when the change is applied.",
    }),
    change_type: t.Optional(
      t.UnionEnum(['return', 'exchange', 'claim', 'edit'], {
        description: "The order change's type.",
        default: undefined,
      }),
    ),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this change applies on.',
    }),
    return_id: t.String({ title: 'return_id', description: 'The ID of the associated return.' }),
    exchange_id: t.String({
      title: 'exchange_id',
      description: 'The ID of the associated exchange.',
    }),
    claim_id: t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    order: t.Object({}),
    return_order: t.Object({}),
    exchange: OrderExchangeSchema,
    claim: OrderClaimSchema,
    actions: t.Array(OrderChangeActionSchema, { description: "The order change's actions." }),
    status: t.UnionEnum(['canceled', 'requested', 'pending', 'confirmed', 'declined'], {
      description: "The order change's status.",
      default: undefined,
    }),
    requested_by: t.String({
      title: 'requested_by',
      description: 'The ID of the user that requested the change.',
    }),
    requested_at: t.Date({
      title: 'requested_at',
      description: 'The date the order change was requested.',
    }),
    confirmed_by: t.String({
      title: 'confirmed_by',
      description: 'The ID of the user that confirmed the order change.',
    }),
    confirmed_at: t.Date({
      title: 'confirmed_at',
      description: 'The date the order change was confirmed.',
    }),
    declined_by: t.String({
      title: 'declined_by',
      description: 'The ID of the user that declined the order change.',
    }),
    declined_reason: t.String({
      title: 'declined_reason',
      description: 'The reason the order change was declined.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The order change's metadata, can hold custom key-value pairs.",
      },
    ),
    declined_at: t.Date({
      title: 'declined_at',
      description: 'The date the order change was declined.',
    }),
    canceled_by: t.String({
      title: 'canceled_by',
      description: 'The ID of the user that canceled the order change.',
    }),
    canceled_at: t.Date({
      title: 'canceled_at',
      description: 'The date the order change was canceled.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the order change was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the order change was updated.',
    }),
    carry_over_promotions: t.Optional(
      t.Boolean({
        title: 'carry_over_promotions',
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    no_notification: t.Optional(
      t.Boolean({
        title: 'no_notification',
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      }),
    ),
  },
  { description: "The order change's details." },
)

export const RefundReasonResponseSchema = t.Object(
  { refund_reason: AdminRefundReasonSchema },
  { description: "The refund reason's details." },
)

export const SearchHighlightOptionsSchema = t.Object(
  {
    fields: t.Array(t.String({ title: 'fields', description: "A field's dotted path." }), {
      description: 'The dotted paths of the fields to highlight.',
    }),
    pre_tag: t.Optional(
      t.String({
        title: 'pre_tag',
        description: 'The tag inserted before a matched term. Defaults to `<mark>`.',
      }),
    ),
    post_tag: t.Optional(
      t.String({
        title: 'post_tag',
        description: 'The tag inserted after a matched term. Defaults to `</mark>`.',
      }),
    ),
    snippet: t.Optional(
      t.Union([
        t.Boolean({
          title: 'snippet',
          description:
            "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
        }),
        t.Object(
          {
            length: t.Number({
              title: 'length',
              description: 'The length of the cropped fragment.',
            }),
          },
          {
            description:
              "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          },
        ),
      ]),
    ),
  },
  { description: "How the matched terms are highlighted in a search result's hits." },
)

export const SearchVectorOptionsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        title: 'field',
        description:
          "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
      }),
    ),
    value: t.Optional(
      t.Array(t.Number({ title: 'value', description: 'A component of the embedding.' }), {
        description:
          "A pre-computed embedding to search with. It's mutually exclusive with `query`.",
      }),
    ),
    query: t.Optional(
      t.String({
        title: 'query',
        description:
          "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
      }),
    ),
    semantic_ratio: t.Optional(
      t.Number({
        title: 'semantic_ratio',
        description:
          "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
      }),
    ),
  },
  { description: 'The options of a vector, or semantic, search.' },
)

export const SearchOptionsSchema = t.Object(
  {
    attributes_to_search_on: t.Optional(
      t.Array(
        t.String({ title: 'attributes_to_search_on', description: "A field's dotted path." }),
        {
          description:
            'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
        },
      ),
    ),
    match_strategy: t.Optional(
      t.UnionEnum(['any', 'all', 'last'], {
        description:
          'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
        default: undefined,
      }),
    ),
    typo_tolerance: t.Optional(
      t.Boolean({
        title: 'typo_tolerance',
        description:
          "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
      }),
    ),
    facets: t.Optional(
      t.Array(
        t.Union([
          t.String({ title: 'facets', description: 'A facet to compute alongside the hits.' }),
          t.Object(
            {
              field: t.String({
                title: 'field',
                description: 'The dotted path of the field to facet on.',
              }),
              type: t.Optional(
                t.Literal('value', {
                  description:
                    'Count the documents per distinct value of the field. This is the default\nfacet type.',
                }),
              ),
              limit: t.Optional(
                t.Number({
                  title: 'limit',
                  description: 'The maximum number of facet values to return.',
                }),
              ),
              sort: t.Optional(
                t.UnionEnum(['count', 'alpha'], {
                  description:
                    'Whether to order the returned values by their count or alphabetically.',
                  default: undefined,
                }),
              ),
              query: t.Optional(
                t.String({
                  title: 'query',
                  description: 'Restrict the returned facet values to those matching this string.',
                }),
              ),
            },
            { description: 'A facet to compute alongside the hits.' },
          ),
          t.Object(
            {
              field: t.String({
                title: 'field',
                description: 'The dotted path of the field to facet on.',
              }),
              type: t.String({
                title: 'type',
                description: 'Count the documents falling in each of the requested `ranges`.',
              }),
              ranges: t.Optional(
                t.Array(
                  t.Object(
                    {
                      key: t.Optional(
                        t.String({
                          title: 'key',
                          description: 'A key identifying the range in the result.',
                        }),
                      ),
                      from: t.Optional(
                        t.Union([
                          t.String({
                            title: 'from',
                            description: "The range's inclusive lower bound.",
                          }),
                          t.Number({
                            title: 'from',
                            description: "The range's inclusive lower bound.",
                          }),
                        ]),
                      ),
                      to: t.Optional(
                        t.Union([
                          t.String({
                            title: 'to',
                            description: "The range's exclusive upper bound.",
                          }),
                          t.Number({
                            title: 'to',
                            description: "The range's exclusive upper bound.",
                          }),
                        ]),
                      ),
                    },
                    { description: 'A range to count the documents of.' },
                  ),
                  { description: 'The ranges to count the documents of.' },
                ),
              ),
            },
            { description: 'A facet to compute alongside the hits.' },
          ),
          t.Object(
            {
              field: t.String({
                title: 'field',
                description: 'The dotted path of the field to facet on.',
              }),
              type: t.String({
                title: 'type',
                description:
                  "Aggregate the field's values, such as its minimum and maximum, over the\nmatching documents.",
              }),
            },
            { description: 'A facet to compute alongside the hits.' },
          ),
        ]),
        {
          description:
            'The facets to compute alongside the hits. A string is shorthand for a `value` facet on that field.',
        },
      ),
    ),
    disjunctive_facets: t.Optional(
      t.Boolean({
        title: 'disjunctive_facets',
        description:
          'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
      }),
    ),
    highlight: t.Optional(
      t.Union([
        t.Boolean({
          title: 'highlight',
          description:
            "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
        }),
        SearchHighlightOptionsSchema,
      ]),
    ),
    distinct: t.Optional(
      t.String({
        title: 'distinct',
        description: 'Return at most one hit per distinct value of this field.',
      }),
    ),
    min_score: t.Optional(
      t.Number({
        title: 'min_score',
        description: 'Discard the hits scoring below this threshold.',
      }),
    ),
    include_score: t.Optional(
      t.Boolean({
        title: 'include_score',
        description: "Whether to return each hit's relevance score.",
      }),
    ),
    locales: t.Optional(
      t.Array(t.String({ title: 'locales', description: 'A locale in BCP 47 format.' }), {
        description:
          'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
      }),
    ),
    vector: t.Optional(SearchVectorOptionsSchema),
    count: t.Optional(
      t.UnionEnum(['estimated', 'exact', 'none'], {
        description:
          'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
        default: undefined,
      }),
    ),
  },
  { description: 'The options changing how a search query is matched, scored, and aggregated.' },
)

export const SearchPaginationSchema = t.Object(
  {
    skip: t.Optional(
      t.Number({
        title: 'skip',
        description:
          "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
      }),
    ),
    take: t.Optional(
      t.Number({ title: 'take', description: 'The maximum number of hits to return.' }),
    ),
    order: t.Optional(
      t.Object(
        {},
        {
          description:
            "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
        },
      ),
    ),
    cursor: t.Optional(
      t.String({
        title: 'cursor',
        description:
          "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
      }),
    ),
  },
  { description: "How a search query's results are paginated and sorted." },
)

export const SearchResultMetadataSchema = t.Object(
  {
    skip: t.Number({
      title: 'skip',
      description: 'The number of documents skipped before the returned hits.',
    }),
    take: t.Number({ title: 'take', description: 'The maximum number of hits returned.' }),
    count: t.Number({
      title: 'count',
      description:
        "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
    }),
    next_cursor: t.Optional(
      t.String({
        title: 'next_cursor',
        description:
          "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
      }),
    ),
    query: t.Optional(
      t.String({
        title: 'query',
        description: 'The free-text query that the result was computed for.',
      }),
    ),
    processing_time_ms: t.Optional(
      t.Number({
        title: 'processing_time_ms',
        description: 'How long the search engine took to run the query, in milliseconds.',
      }),
    ),
  },
  { description: 'The pagination and timing details of a search result.' },
)

export const StoreAcceptOrderTransferSchema = t.Object(
  {
    token: t.String({
      title: 'token',
      description: "The order transfer's token issued when the transfer was requested.",
    }),
  },
  { description: 'The details of accepting the order transfer.' },
)

export const StoreAddCartShippingMethodsBaseSchema = t.Object(
  {
    option_id: t.String({
      title: 'option_id',
      description: 'The ID of the shipping option to add to the cart.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping#data-request-body-parameter',
            description: 'Learn more about the data parameter.',
          },
          description:
            'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
        },
      ),
    ),
  },
  { description: "The shipping method's details." },
)

export const StoreAddGiftCardToCartSchema = t.Object(
  { code: t.String({ title: 'code', description: "The gift card's code." }) },
  { description: 'The details to add a gift card to the cart.' },
)

export const StoreAddStoreCreditsToCartSchema = t.Object(
  {
    amount: t.Number({
      title: 'amount',
      description: 'The amount of store credits to add to the cart.',
    }),
  },
  { description: 'The details to add store credits to the cart.' },
)

export const StoreCalculatedPriceSchema = t.Object(
  {
    id: t.String({
      title: 'id',
      description: 'The ID of the price set from which the price was selected.',
    }),
    is_calculated_price_price_list: t.Optional(
      t.Boolean({
        title: 'is_calculated_price_price_list',
        description: 'Whether the calculated price belongs to a price list.',
      }),
    ),
    is_calculated_price_tax_inclusive: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
        title: 'is_calculated_price_tax_inclusive',
        description: 'Whether the calculated price is tax inclusive.',
      }),
    ),
    calculated_amount: t.Number({
      title: 'calculated_amount',
      description:
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
    }),
    calculated_amount_with_tax: t.Optional(
      t.Number({
        title: 'calculated_amount_with_tax',
        description: 'The `calculated_amount` with taxes applied.',
      }),
    ),
    calculated_amount_without_tax: t.Optional(
      t.Number({
        title: 'calculated_amount_without_tax',
        description: 'The `calculated_amount` without taxes applied.',
      }),
    ),
    is_original_price_price_list: t.Optional(
      t.Boolean({
        title: 'is_original_price_price_list',
        description: 'Whether the original price belongs to a price list.',
      }),
    ),
    is_original_price_tax_inclusive: t.Optional(
      t.Boolean({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
        title: 'is_original_price_tax_inclusive',
        description: 'Whether the original price is tax inclusive.',
      }),
    ),
    original_amount: t.Number({
      title: 'original_amount',
      description:
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
    }),
    currency_code: t.String({
      title: 'currency_code',
      description:
        "The currency code of the calculated price, or `null` if there isn't a calculated price.",
    }),
    calculated_price: t.Optional(
      t.Object(
        {
          id: t.String({ title: 'id', description: 'The ID of the price.' }),
          price_list_id: t.String({
            title: 'price_list_id',
            description: 'The ID of the associated price list.',
          }),
          price_list_type: t.String({
            title: 'price_list_type',
            description: "The price list's type. For example, `sale` or `override`.",
          }),
          min_quantity: t.Number({
            title: 'min_quantity',
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
          max_quantity: t.Number({
            title: 'max_quantity',
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
        },
        { description: "The calculated price's details." },
      ),
    ),
    original_price: t.Optional(
      t.Object(
        {
          id: t.String({ title: 'id', description: 'The ID of the price.' }),
          price_list_id: t.String({
            title: 'price_list_id',
            description: 'The ID of the associated price list.',
          }),
          price_list_type: t.String({
            title: 'price_list_type',
            description: "The price list's type. For example, `sale` or `override`.",
          }),
          min_quantity: t.Number({
            title: 'min_quantity',
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
          max_quantity: t.Number({
            title: 'max_quantity',
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
        },
        { description: "The origin price's details." },
      ),
    ),
    original_amount_with_tax: t.Number({
      title: 'original_amount_with_tax',
      description: 'The original amount with taxes applied.',
    }),
    original_amount_without_tax: t.Number({
      title: 'original_amount_without_tax',
      description: 'The original amount without taxes.',
    }),
  },
  { description: "The shipping option's calculated price." },
)

export const StoreRegionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The region's ID." }),
    name: t.String({ title: 'name', description: "The region's name." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The region's currency code.",
    }),
    automatic_taxes: t.Optional(
      t.Boolean({
        title: 'automatic_taxes',
        description:
          'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
      }),
    ),
    countries: t.Optional(
      t.Array(BaseRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: t.Optional(
      t.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The region's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the region was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the region was updated.' }),
    ),
  },
  { description: "The region's details." },
)

export const StoreCartAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer the address belongs to.',
      }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's lower-case ISO 3166-2 province code.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The address's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: "The address's details." },
)

export const StoreProductTypeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The product type's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product type's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the product type was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the product type was updated.',
    }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the product type was deleted.' }),
    ),
    value: t.String({ title: 'value', description: "The type's value." }),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The type's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The product type's details." },
)

export const StoreProductOptionValueSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The value's ID." }),
    value: t.String({ title: 'value', description: 'The value.' }),
    option: t.Optional(t.Object({})),
    option_id: t.Optional(
      t.String({ title: 'option_id', description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The value's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the value was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the value was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the value was deleted.' }),
    ),
    rank: t.Optional(
      t.Number({ title: 'rank', description: 'The rank of the value among other option values.' }),
    ),
  },
  { description: "The product option value's details." },
)

export const StoreProductOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The option's ID." }),
    title: t.String({ title: 'title', description: "The option's title." }),
    product: t.Optional(t.Object({})),
    values: t.Optional(
      t.Array(StoreProductOptionValueSchema, { description: "The option's values." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The option's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the product option was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the product option was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the product option was deleted.' }),
    ),
    products: t.Optional(
      t.Array(BaseProductSchema, { description: 'The products that use the option.' }),
    ),
    is_exclusive: t.Boolean({
      title: 'is_exclusive',
      description: 'Whether the option is exclusive to a product.',
    }),
  },
  { description: "The product option's details." },
)

export const StoreProductVariantSchema = t.Object(
  {
    options: t.Array(StoreProductOptionValueSchema, { description: "The variant's options." }),
    product: t.Optional(t.Object({})),
    length: t.Number({ title: 'length', description: "The variant's length." }),
    title: t.String({ title: 'title', description: "The variant's title." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The variant's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    id: t.String({ title: 'id', description: "The variant's ID." }),
    width: t.Number({ title: 'width', description: "The variant's width." }),
    weight: t.Number({ title: 'weight', description: "The variant's weight." }),
    height: t.Number({ title: 'height', description: "The variant's height." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The variant's origin country.",
    }),
    hs_code: t.String({ title: 'hs_code', description: "The variant's HS code." }),
    mid_code: t.String({ title: 'mid_code', description: "The variant's MID code." }),
    material: t.String({ title: 'material', description: "The variant's material." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the variant was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the variant was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the variant was deleted.' }),
    product_id: t.Optional(
      t.String({
        title: 'product_id',
        description: 'The ID of the product this variant belongs to.',
      }),
    ),
    sku: t.String({ title: 'sku', description: "The variant's SKU." }),
    barcode: t.String({ title: 'barcode', description: "The variant's barcode." }),
    ean: t.String({ title: 'ean', description: "The variant's EAN." }),
    upc: t.String({ title: 'upc', description: "The variant's UPC." }),
    allow_backorder: t.Boolean({
      title: 'allow_backorder',
      description: "Whether the variant can be ordered even if it's not in stock.",
    }),
    manage_inventory: t.Boolean({
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
        description: "Storefront guide: How to retrieve a product variant's inventory details.",
      },
      title: 'manage_inventory',
      description:
        "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
    }),
    inventory_quantity: t.Optional(
      t.Number({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
          description: "Storefront guide: How to retrieve a product variant's inventory details.",
        },
        title: 'inventory_quantity',
        description:
          "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
      }),
    ),
    variant_rank: t.Optional(
      t.Number({ title: 'variant_rank', description: "The variant's rank among its siblings." }),
    ),
    calculated_price: t.Optional(BaseCalculatedPriceSetSchema),
    thumbnail: t.String({ title: 'thumbnail', description: "The variant's thumbnail." }),
    images: t.Optional(t.Array(BaseProductImageSchema, { description: "The variant's images." })),
  },
  { description: "The variant's details." },
)

export const StoreCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The collection's ID." }),
    title: t.String({ title: 'title', description: "The collection's title." }),
    handle: t.String({ title: 'handle', description: "The collection's handle." }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the collection was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the collection was updated.',
    }),
    deleted_at: t.Date({
      title: 'deleted_at',
      description: 'The date the collection was deleted.',
    }),
    products: t.Optional(t.Array(t.Object({}), { description: "The collection's products." })),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The collection's metadata, can hold custom key-value pairs.",
      },
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The collection's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The collection's details." },
)

export const StoreProductTagSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The tag's ID." }),
    value: t.String({ title: 'value', description: "The tag's value." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the tag was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the tag was updated.' }),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the tag was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The tag's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        title: 'external_id',
        description: "The tag's external ID used to link it with external systems.",
      }),
    ),
  },
  { description: "The tag's details." },
)

export const StoreProductImageSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The image's ID." }),
    url: t.String({ title: 'url', description: "The image's URL." }),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the image was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the image was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the image was deleted.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The image's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    rank: t.Number({ title: 'rank', description: "The image's rank among its sibling images" }),
  },
  { description: "The image's details." },
)

export const StoreProductSchema = t.Object(
  {
    categories: t.Optional(t.Array(t.Object({}), { description: "The product's categories." })),
    type: t.Optional(StoreProductTypeSchema),
    length: t.Number({ title: 'length', description: "The product's length." }),
    title: t.String({ title: 'title', description: "The product's title." }),
    status: t.UnionEnum(['draft', 'proposed', 'published', 'rejected'], {
      description: "The product's status.",
      default: undefined,
    }),
    options: t.Array(StoreProductOptionSchema, { description: "The product's options." }),
    description: t.String({ title: 'description', description: "The product's description." }),
    id: t.String({ title: 'id', description: "The product's ID." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The product's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the product was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the product was updated.' }),
    variants: t.Array(StoreProductVariantSchema, { description: "The product's variants." }),
    handle: t.String({ title: 'handle', description: "The product's handle." }),
    subtitle: t.String({ title: 'subtitle', description: "The product's subtitle." }),
    is_giftcard: t.Boolean({
      title: 'is_giftcard',
      description: 'Whether the product is a gift card.',
    }),
    thumbnail: t.String({ title: 'thumbnail', description: "The product's thumbnail URL." }),
    width: t.Number({ title: 'width', description: "The product's width." }),
    weight: t.Number({ title: 'weight', description: "The product's weight." }),
    height: t.Number({ title: 'height', description: "The product's height." }),
    origin_country: t.String({
      title: 'origin_country',
      description: "The product's origin country.",
    }),
    hs_code: t.String({ title: 'hs_code', description: "The product's HS code." }),
    mid_code: t.String({ title: 'mid_code', description: "The product's MID code." }),
    material: t.String({ title: 'material', description: "The product's material." }),
    collection: t.Optional(StoreCollectionSchema),
    collection_id: t.String({
      title: 'collection_id',
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: t.String({ title: 'type_id', description: "The ID of the product's type." }),
    tags: t.Optional(t.Array(StoreProductTagSchema, { description: "The product's tags." })),
    images: t.Array(StoreProductImageSchema, { description: "The product's images." }),
    discountable: t.Boolean({
      title: 'discountable',
      description: 'Whether the product can be discounted.',
    }),
    external_id: t.String({
      title: 'external_id',
      description: 'The ID of the product in an external service or system.',
    }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the product was deleted.' }),
  },
  { description: "The product's details." },
)

export const StoreCartLineItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    title: t.String({ title: 'title', description: "The item's title." }),
    subtitle: t.Optional(t.String({ title: 'subtitle', description: "The item's subtitle." })),
    thumbnail: t.Optional(
      t.String({ title: 'thumbnail', description: "The item's thumbnail URL." }),
    ),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    product: t.Optional(StoreProductSchema),
    product_id: t.Optional(
      t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
    ),
    product_title: t.Optional(
      t.String({ title: 'product_title', description: "The item's product title." }),
    ),
    product_description: t.Optional(
      t.String({ title: 'product_description', description: "The item's product description." }),
    ),
    product_subtitle: t.Optional(
      t.String({ title: 'product_subtitle', description: "The item's product subtitle." }),
    ),
    product_type: t.Optional(
      t.String({ title: 'product_type', description: "The ID of the associated product's type." }),
    ),
    product_collection: t.Optional(
      t.String({
        title: 'product_collection',
        description: "The ID of the associated product's collection.",
      }),
    ),
    product_handle: t.Optional(
      t.String({ title: 'product_handle', description: "The item's product handle." }),
    ),
    variant: t.Optional(StoreProductVariantSchema),
    variant_id: t.Optional(
      t.String({ title: 'variant_id', description: 'The ID of the associated product variant.' }),
    ),
    variant_sku: t.Optional(
      t.String({ title: 'variant_sku', description: "The item's variant SKU." }),
    ),
    variant_barcode: t.Optional(
      t.String({ title: 'variant_barcode', description: "The item's variant barcode." }),
    ),
    variant_title: t.Optional(
      t.String({ title: 'variant_title', description: "The item's variant title." }),
    ),
    variant_option_values: t.Optional(
      t.Object(
        {},
        {
          example: { Color: 'Red' },
          description: "The associated variant's value for the product's options.",
        },
      ),
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the item requires shipping.',
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: 'Whether the item is discountable.',
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the item's price includes taxes.",
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'compare_at_unit_price',
        description: 'The original price of the item before a promotion or sale.',
      }),
    ),
    unit_price: t.Number({
      title: 'unit_price',
      description: 'The price of a single quantity of the item.',
    }),
    tax_lines: t.Optional(
      t.Array(
        t.Intersect(
          [
            BaseLineItemTaxLineSchema,
            t.Object(
              {
                item: t.Object(
                  {},
                  {
                    title: 'item',
                    description: 'The details of the item that the tax line belongs to.',
                  },
                ),
              },
              { description: "The tax line's details." },
            ),
          ],
          { description: "The tax line's details" },
        ),
        { description: "The item's tax lines." },
      ),
    ),
    adjustments: t.Optional(
      t.Array(
        t.Intersect(
          [
            BaseLineItemAdjustmentSchema,
            t.Object(
              {
                item: t.Object(
                  {},
                  {
                    title: 'item',
                    description: 'The details of the item that the adjustment belongs to.',
                  },
                ),
              },
              { description: "The adjustment's details." },
            ),
          ],
          { description: "The adjustment's details." },
        ),
        { description: "The item's adjustments." },
      ),
    ),
    cart: t.Object({}),
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart that the line item belongs to.',
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    ),
    deleted_at: t.Optional(
      t.Date({ title: 'deleted_at', description: 'The date the item was deleted.' }),
    ),
    original_total: t.Optional(
      t.Number({
        title: 'original_total',
        description:
          "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    original_subtotal: t.Optional(
      t.Number({
        title: 'original_subtotal',
        description:
          "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    original_tax_total: t.Optional(
      t.Number({
        title: 'original_tax_total',
        description:
          "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_total: t.Optional(
      t.Number({
        title: 'item_total',
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_subtotal: t.Optional(
      t.Number({
        title: 'item_subtotal',
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_tax_total: t.Optional(
      t.Number({
        title: 'item_tax_total',
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'total',
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    subtotal: t.Optional(
      t.Number({
        title: 'subtotal',
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    tax_total: t.Optional(
      t.Number({
        title: 'tax_total',
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    discount_total: t.Optional(
      t.Number({
        title: 'discount_total',
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
      }),
    ),
    discount_tax_total: t.Optional(
      t.Number({
        title: 'discount_tax_total',
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
  },
  { description: "The item's details." },
)

export const StoreCartShippingMethodSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart this shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount is tax inclusive.",
    }),
    shipping_option_id: t.Optional(
      t.String({
        title: 'shipping_option_id',
        description: 'The ID of the shipping option this method was created from.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
          description:
            "The shipping method's data, useful for fulfillment handling by third-party services.",
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The shipping method's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    tax_lines: t.Optional(
      t.Array(
        t.Intersect(
          [
            BaseShippingMethodTaxLineSchema,
            t.Object(
              {
                shipping_method: t.Object(
                  {},
                  {
                    title: 'shipping_method',
                    description: 'The details of the method that the tax line belongs to.',
                  },
                ),
              },
              { description: "The tax line's details." },
            ),
          ],
          { description: "The tax line's details." },
        ),
        { description: "The shipping method's tax lines." },
      ),
    ),
    adjustments: t.Optional(
      t.Array(
        t.Intersect(
          [
            BaseShippingMethodAdjustmentSchema,
            t.Object(
              {
                shipping_method: t.Object(
                  {},
                  {
                    title: 'shipping_method',
                    description: 'The details of the method that the adjustment belongs to.',
                  },
                ),
              },
              { description: "The adjustment's details." },
            ),
          ],
          { description: "The adjustment's details." },
        ),
        { description: "The shipping method's adjustments, such as applied promotions." },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
    original_total: t.Optional(
      t.Number({
        title: 'original_total',
        description:
          "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    original_subtotal: t.Optional(
      t.Number({
        title: 'original_subtotal',
        description:
          "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    original_tax_total: t.Optional(
      t.Number({
        title: 'original_tax_total',
        description:
          "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    total: t.Optional(
      t.Number({
        title: 'total',
        description:
          "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    subtotal: t.Optional(
      t.Number({
        title: 'subtotal',
        description:
          "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    tax_total: t.Optional(
      t.Number({
        title: 'tax_total',
        description:
          "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    discount_total: t.Optional(
      t.Number({
        title: 'discount_total',
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
      }),
    ),
    discount_tax_total: t.Optional(
      t.Number({
        title: 'discount_tax_total',
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
  },
  { description: "A cart's shipping method." },
)

export const StorePaymentProviderSchema = t.Object(
  { id: t.String({ title: 'id', description: "The payment provider's ID." }) },
  { description: "The payment provider's details" },
)

export const StorePaymentSessionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment session's ID." }),
    amount: t.Number({ title: 'amount', description: "The payment session's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The payment session's currency code.",
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the payment provider processing this session.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
      },
    ),
    context: t.Optional(
      t.Object(
        {},
        {
          example: { customer: { id: 'cus_123' } },
          description: "The context around the payment, such as the customer's details.",
        },
      ),
    ),
    status: t.UnionEnum(
      ['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error'],
      { description: "The payment session's status.", default: undefined },
    ),
    authorized_at: t.Optional(
      t.Date({
        title: 'authorized_at',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: t.Optional(t.Object({})),
    payment: t.Optional(BasePaymentSchema),
  },
  { description: "The payment session's details." },
)

export const StorePaymentCollectionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The payment collection's ID." }),
    currency_code: t.String({
      title: 'currency_code',
      description: "The payment collection's currency code.",
    }),
    amount: t.Number({ title: 'amount', description: 'The total amount to be paid.' }),
    authorized_amount: t.Optional(
      t.Number({
        title: 'authorized_amount',
        description: "The total authorized amount of the collection's payments.",
      }),
    ),
    captured_amount: t.Optional(
      t.Number({
        title: 'captured_amount',
        description: "The total captured amount of the collection's payments.",
      }),
    ),
    refunded_amount: t.Optional(
      t.Number({
        title: 'refunded_amount',
        description: "The total refunded amount of the collection's payments.",
      }),
    ),
    completed_at: t.Optional(
      t.Date({
        title: 'completed_at',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the payment collection was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the payment collection was updated.' }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The payment collection's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    status: t.UnionEnum(
      ['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized'],
      { description: "The payment collection's status.", default: undefined },
    ),
    payment_providers: t.Array(StorePaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: t.Optional(
      t.Array(StorePaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: t.Optional(
      t.Array(BasePaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { description: "The payment collection's details." },
)

export const StoreCartPromotionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The promotion's ID." }),
    code: t.Optional(t.String({ title: 'code', description: "The promotion's code." })),
    is_automatic: t.Optional(
      t.Boolean({ title: 'is_automatic', description: "The promotion's is automatic." }),
    ),
    application_method: t.Optional(
      t.Object(
        {
          value: t.String({ title: 'value', description: "The application method's value." }),
          type: t.UnionEnum(['fixed', 'percentage'], {
            description: "The application method's type.",
            default: undefined,
          }),
          currency_code: t.String({
            title: 'currency_code',
            description: "The application method's currency code.",
          }),
        },
        { description: "The promotion's application method." },
      ),
    ),
  },
  { description: "The promotion's promotions." },
)

export const StoreCartSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The cart's ID." }),
    region: t.Optional(StoreRegionSchema),
    region_id: t.Optional(
      t.String({ title: 'region_id', description: 'The ID of the region the cart belongs to.' }),
    ),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer the cart belongs to.',
      }),
    ),
    sales_channel_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
        title: 'sales_channel_id',
        description:
          "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        title: 'email',
        description: 'The email of the customer the cart belongs to.',
      }),
    ),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The cart's currency code.",
    }),
    shipping_address: t.Optional(StoreCartAddressSchema),
    billing_address: t.Optional(StoreCartAddressSchema),
    items: t.Optional(t.Array(StoreCartLineItemSchema, { description: "The cart's items." })),
    shipping_methods: t.Optional(
      t.Array(StoreCartShippingMethodSchema, { description: "The cart's shipping methods." }),
    ),
    payment_collection: t.Optional(StorePaymentCollectionSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The cart's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ title: 'created_at', description: 'The date the cart was created.' }),
    ),
    updated_at: t.Optional(
      t.Date({ title: 'updated_at', description: 'The date the cart was updated.' }),
    ),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description:
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description:
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: t.Number({
      title: 'total',
      description: "The cart's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description:
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description:
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description:
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: 'The total gift card amount applied on the cart.',
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: 'The total taxes applied on the gift card amount.',
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    promotions: t.Array(StoreCartPromotionSchema, { description: "The cart's promotions." }),
    completed_at: t.Optional(
      t.Date({ title: 'completed_at', description: 'The date the cart was completed.' }),
    ),
  },
  { description: "The cart's details." },
)

export const StoreCartAddPromotionSchema = t.Object(
  {
    promo_codes: t.Array(t.String({ title: 'promo_codes', description: 'A promotion code.' }), {
      description: 'Promotion codes to add to the cart.',
    }),
  },
  { description: "The promotion's details." },
)

export const StoreCartRemovePromotionSchema = t.Object(
  {
    promo_codes: t.Array(
      t.String({ title: 'promo_codes', description: 'A promotion code to remove from the cart.' }),
      { description: 'The promotion code to remove from the cart.' },
    ),
  },
  { description: 'The promotion code to remove from the cart.' },
)

export const StoreCartResponseSchema = t.Object(
  { cart: StoreCartSchema },
  { description: "The cart's details." },
)

export const StorePriceRuleSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price rule's ID." }),
    attribute: t.String({ title: 'attribute', description: "The price rule's attribute." }),
    operator: t.UnionEnum(['gt', 'lt', 'eq', 'lte', 'gte'], {
      description: "The price rule's operator.",
      default: undefined,
    }),
    value: t.String({ title: 'value', description: "The price rule's value." }),
  },
  { description: "The price rule's details." },
)

export const StorePriceSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The price's ID." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The price's ISO 2 currency code.",
    }),
    amount: t.Number({ title: 'amount', description: "The price's amount." }),
    min_quantity: t.Number({
      title: 'min_quantity',
      description: 'The minimum quantity required in the cart for the price to apply.',
    }),
    max_quantity: t.Number({
      title: 'max_quantity',
      description: 'The maximum quantity required in the cart for the price to apply.',
    }),
    price_rules: t.Optional(t.Array(StorePriceRuleSchema, { description: "The price's rules." })),
  },
  { description: "The price's details." },
)

export const StoreCartShippingOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option's ID." }),
    name: t.String({ title: 'name', description: "The shipping option's name." }),
    price_type: t.UnionEnum(['flat', 'calculated'], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      default: undefined,
    }),
    service_zone_id: t.String({
      title: 'service_zone_id',
      description: 'The ID of the service zone the shipping option belongs to.',
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider handling this option.',
    }),
    provider: t.Object(
      {
        id: t.String({ title: 'id', description: "The provider's ID." }),
        is_enabled: t.Boolean({
          title: 'is_enabled',
          description: 'Whether the provider is enabled.',
        }),
      },
      { description: "The fulfillment provider's details." },
    ),
    type: t.Object(
      {
        id: t.String({ title: 'id', description: "The type's ID." }),
        label: t.String({ title: 'label', description: "The type's label." }),
        description: t.String({ title: 'description', description: "The type's description." }),
        code: t.String({ title: 'code', description: "The type's code." }),
      },
      { description: "The shipping option type's details." },
    ),
    shipping_profile_id: t.String({
      title: 'shipping_profile_id',
      description: 'The ID of the associated shipping profile.',
    }),
    amount: t.Number({
      title: 'amount',
      description:
        "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description: "The shipping option's data, useful for the provider handling fulfillment.",
      },
    ),
    prices: t.Array(StorePriceSchema, { description: "The shipping option's prices." }),
    calculated_price: StoreCalculatedPriceSchema,
    insufficient_inventory: t.Boolean({
      title: 'insufficient_inventory',
      description:
        "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
    }),
  },
  { description: "The shipping option's details." },
)

export const StoreClaimStoreCreditAccountParamsSchema = t.Object(
  { code: t.String({ title: 'code', description: "The store credit account's code." }) },
  { description: 'The parameters required to claim a store credit account.' },
)

export const StoreStoreCreditAccountSchema = t.Object(
  {
    customer: StoreCustomerSchema,
    id: t.String({ title: 'id', description: "The store credit account's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The store credit account's currency code.",
    }),
    credits: t.Number({ title: 'credits', description: "The account's credits." }),
    debits: t.Number({ title: 'debits', description: "The account's debits." }),
    balance: t.Number({ title: 'balance', description: "The store credit account's balance." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The store credit account's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the store credit account was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the store credit account was updated.',
    }),
    code: t.Optional(t.String({ title: 'code', description: "The store credit account's code." })),
  },
  { description: "The store credit account's details." },
)

export const StoreClaimStoreCreditAccountResponseSchema = t.Object(
  { store_credit_account: StoreStoreCreditAccountSchema },
  { description: 'The details of the claimed store credit account.' },
)

export const StoreCollectionResponseSchema = t.Object(
  { collection: StoreCollectionSchema },
  { description: "The collection's details." },
)

export const StoreCreateCartSchema = t.Object(
  {
    region_id: t.Optional(
      t.String({
        title: 'region_id',
        description:
          "The ID of the cart's region. This affects the prices and currency of the cart.",
      }),
    ),
    shipping_address: t.Optional(StoreCartAddressSchema),
    billing_address: t.Optional(StoreCartAddressSchema),
    email: t.Optional(
      t.String({
        format: 'email',
        title: 'email',
        description: "The email of the cart's customer.",
      }),
    ),
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description:
          "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
      }),
    ),
    items: t.Optional(t.Array(StoreCartLineItemSchema, { description: "The cart's items." })),
    sales_channel_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
        title: 'sales_channel_id',
        description:
          "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The cart's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the cart to be created.' },
)

export const StoreCreateCustomerSchema = t.Object(
  {
    email: t.Optional(
      t.String({ format: 'email', title: 'email', description: "The customer's email." }),
    ),
    company_name: t.Optional(
      t.String({ title: 'company_name', description: "The customer's company name." }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The customer's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The customer's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details of the customer to create.' },
)

export const StoreCreateCustomerAddressSchema = t.Object(
  {
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The customer's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The customer's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({ title: 'country_code', description: "The address's country code." }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    address_name: t.Optional(
      t.String({ title: 'address_name', description: "The address's name." }),
    ),
    is_default_shipping: t.Optional(
      t.Boolean({
        title: 'is_default_shipping',
        description: 'Whether the address is used by default for shipping during checkout.',
      }),
    ),
    is_default_billing: t.Optional(
      t.Boolean({
        title: 'is_default_billing',
        description: 'Whether the address is used by default for billing during checkout.',
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Holds custom key-value pairs.' })),
  },
  { description: "The address's details." },
)

export const StoreCreatePaymentCollectionSchema = t.Object(
  {
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart this payment collection is for.',
    }),
  },
  { description: 'The details of the payment collection to create.' },
)

export const StoreCreateReturnItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: 'The ID of the associated return reason.' }),
    ),
    note: t.Optional(
      t.String({ title: 'note', description: 'A note with more details about the returned item.' }),
    ),
  },
  { description: 'The details of the line item to create.' },
)

export const StoreCreateReturnShippingSchema = t.Object(
  {
    option_id: t.String({
      title: 'option_id',
      description: 'The ID of the shipping option to use.',
    }),
    price: t.Optional(t.Number({ title: 'price', description: "The shipping's price." })),
  },
  { description: "The return's shipping details." },
)

export const StoreCreateReturnSchema = t.Object(
  {
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this return is created for.',
    }),
    items: t.Array(StoreCreateReturnItemSchema, { description: "The return's items." }),
    return_shipping: StoreCreateReturnShippingSchema,
    note: t.Optional(
      t.String({ title: 'note', description: 'A note with more details about the return.' }),
    ),
    receive_now: t.Optional(
      t.Boolean({ title: 'receive_now', description: 'Whether to mark the return as received.' }),
    ),
    location_id: t.Optional(
      t.String({
        title: 'location_id',
        description: 'The ID of the location that items are returned to.',
      }),
    ),
  },
  { description: 'The details of the return to create.' },
)

export const StoreCurrencySchema = t.Object(
  {
    code: t.String({ example: 'usd', title: 'code', description: "The currency's code." }),
    symbol: t.String({ title: 'symbol', description: "The currency's symbol." }),
    symbol_native: t.String({
      title: 'symbol_native',
      description: "The currency's symbol native.",
    }),
    name: t.String({ title: 'name', description: "The currency's name." }),
    decimal_digits: t.Number({
      title: 'decimal_digits',
      description: "The currency's decimal digits.",
    }),
    rounding: t.Number({ title: 'rounding', description: "The currency's rounding." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the currency was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the currency was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the currency was deleted.' }),
  },
  { description: "The currency's details." },
)

export const StoreCurrencyListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total count of items.' }),
    currencies: t.Array(StoreCurrencySchema, { description: 'The list of currencies.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of currencies.' },
)

export const StoreCurrencyResponseSchema = t.Object(
  { currency: StoreCurrencySchema },
  { description: "The currency's details." },
)

export const StoreCustomerAddressListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    addresses: t.Array(StoreCustomerAddressSchema, { description: 'The list of addresses.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of customer addresses.' },
)

export const StoreCustomerAddressResponseSchema = t.Object(
  { address: StoreCustomerAddressSchema },
  { description: "The address's details." },
)

export const StoreCustomerResponseSchema = t.Object(
  { customer: StoreCustomerSchema },
  { description: "The customer's details." },
)

export const StoreDeclineOrderTransferSchema = t.Object(
  {
    token: t.String({
      title: 'token',
      description: "The order transfer's token issued when the transfer was requested.",
    }),
  },
  { description: 'The details of declining the order transfer request.' },
)

export const StoreFulfillmentAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    company: t.String({ title: 'company', description: "The address's company." }),
    address_1: t.String({ title: 'address_1', description: 'The first line of the address.' }),
    address_2: t.String({ title: 'address_2', description: 'The second line of the address.' }),
    city: t.String({ title: 'city', description: "The address's city." }),
    country_code: t.String({
      example: 'us',
      title: 'country_code',
      description: "The address's country code.",
    }),
    province: t.String({ title: 'province', description: "The address's province." }),
    postal_code: t.String({ title: 'postal_code', description: "The address's postal code." }),
    phone: t.String({ title: 'phone', description: "The address's phone." }),
    metadata: t.Object(
      {},
      { description: "The address's metadata. Can hold custom key-value pairs." },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the address was deleted.' }),
  },
  { description: "The location's address details." },
)

export const StoreOrderLineItemSchema = t.Object(
  {
    variant: t.Optional(StoreProductVariantSchema),
    product: t.Optional(StoreProductSchema),
    tax_lines: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderLineItemTaxLineSchema,
          t.Object({ item: t.Object({}) }, { description: "The tax line's tax lines." }),
        ]),
        { description: "The item's tax lines." },
      ),
    ),
    adjustments: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderLineItemAdjustmentSchema,
          t.Object({ item: t.Object({}) }, { description: "The adjustment's adjustments." }),
        ]),
        { description: "The item's adjustments." },
      ),
    ),
    detail: t.Intersect([
      BaseOrderItemDetailSchema,
      t.Object({ item: t.Object({}) }, { description: "The item's detail." }),
    ]),
    title: t.String({ title: 'title', description: "The item's title." }),
    id: t.String({ title: 'id', description: "The item's ID." }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: 'Custom key-value pairs of the item.',
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the item was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the item was updated.' }),
    original_total: t.Number({
      title: 'original_total',
      description: "The item's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: 'The total taxes of the item, excluding promotions.',
    }),
    item_total: t.Number({
      title: 'item_total',
      description: 'The total taxes of the item, including promotions.',
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The item's total excluding taxes, including promotions.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: 'The total taxes of the item, including promotions.',
    }),
    total: t.Number({
      title: 'total',
      description: "The item's total, including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The item's subtotal excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: 'The tax total of the item including promotions.',
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discount amount of the item.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The total taxes applied on the discounted amount.',
    }),
    refundable_total: t.Number({
      title: 'refundable_total',
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: t.Number({
      title: 'refundable_total_per_unit',
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    subtitle: t.String({ title: 'subtitle', description: "The item's subtitle." }),
    thumbnail: t.String({ title: 'thumbnail', description: "The item's thumbnail." }),
    variant_id: t.String({ title: 'variant_id', description: 'The ID of the associated variant.' }),
    product_id: t.String({ title: 'product_id', description: 'The ID of the associated product.' }),
    product_title: t.String({
      title: 'product_title',
      description: 'The title of the associated product.',
    }),
    product_description: t.String({
      title: 'product_description',
      description: 'The description of the associated product.',
    }),
    product_subtitle: t.String({
      title: 'product_subtitle',
      description: 'The subtitle of the associated product.',
    }),
    product_type: t.String({
      title: 'product_type',
      description: 'The type of the associated product.',
    }),
    product_collection: t.String({
      title: 'product_collection',
      description: "The ID of the associated product's collection.",
    }),
    product_handle: t.String({
      title: 'product_handle',
      description: 'The handle of the associated product.',
    }),
    variant_sku: t.String({
      title: 'variant_sku',
      description: 'The SKU of the associated variant.',
    }),
    variant_barcode: t.String({
      title: 'variant_barcode',
      description: 'The barcode of the associated variant.',
    }),
    variant_title: t.String({
      title: 'variant_title',
      description: 'The title of the associated variant.',
    }),
    variant_option_values: t.Object(
      {},
      {
        description:
          'The option values of the associated variant, where the key is the option name and the value is the option value.',
      },
    ),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: 'Whether the associated variant requires shipping.',
    }),
    is_discountable: t.Boolean({
      title: 'is_discountable',
      description: 'Whether the associated variant is discountable.',
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the associated variant's price includes taxes.",
    }),
    compare_at_unit_price: t.Optional(
      t.Number({
        title: 'The original price of the item before a promotion or sale.',
        description: "The item's compare at unit price.",
      }),
    ),
    unit_price: t.Number({
      title: 'unit_price',
      description: 'The price of a single quantity of the item.',
    }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    product_type_id: t.String({
      title: 'product_type_id',
      description: "The ID of the associated product's type.",
    }),
  },
  { description: "The item's details." },
)

export const StoreGiftCardSchema = t.Object(
  {
    customer: StoreCustomerSchema,
    line_item: StoreOrderLineItemSchema,
    id: t.String({ title: 'id', description: "The gift card's ID." }),
    code: t.String({ title: 'code', description: "The gift card's code." }),
    status: t.UnionEnum(['pending', 'redeemed'], {
      description: "The gift card's status.",
      default: undefined,
    }),
    value: t.Number({ title: 'value', description: "The gift card's amount." }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The gift card's currency code.",
    }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that the gift card belongs to.',
    }),
    reference_id: t.String({ title: 'reference_id', description: "The gift card's reference ID." }),
    note: t.String({
      title: 'note',
      description: 'A note with more information about the gift card.',
    }),
    reference: t.String({ title: 'reference', description: "The gift card's reference." }),
    expires_at: t.Date({ title: 'expires_at', description: 'The date the gift card expires.' }),
    created_at: t.Date({ title: 'created_at', description: 'The date the gift card was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the gift card was updated.' }),
  },
  { description: "The gift card's details." },
)

export const StoreInitializePaymentSessionSchema = t.Object(
  {
    provider_id: t.String({
      example: 'pp_stripe_stripe',
      title: 'provider_id',
      description: 'The ID of the payment provider the customer chose.',
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
          description: 'Any data necessary for the payment provider to process the payment.',
        },
      ),
    ),
  },
  { description: "The payment session's details." },
)

export const StoreLocaleSchema = t.Object(
  {
    code: t.String({
      example: 'en-US',
      title: 'code',
      description:
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
    }),
    name: t.String({
      example: 'English (United States)',
      title: 'name',
      description: "The locale's display name.",
    }),
  },
  { description: "The store locale's details." },
)

export const StoreLocaleListResponseSchema = t.Object(
  {
    locales: t.Array(StoreLocaleSchema, {
      description: 'The list of supported locales in the store.',
    }),
  },
  { description: 'The list of supported locales in the store.' },
)

export const StoreRegionCountrySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The country's ID." }),
    iso_2: t.Optional(
      t.String({ example: 'us', title: 'iso_2', description: "The country's ISO 2." }),
    ),
    iso_3: t.Optional(
      t.String({ example: 'usa', title: 'iso_3', description: "The country's ISO 3." }),
    ),
    num_code: t.Optional(
      t.String({ example: 840, title: 'num_code', description: "The country's num code." }),
    ),
    name: t.Optional(t.String({ title: 'name', description: "The country's name." })),
    display_name: t.Optional(
      t.String({ title: 'display_name', description: "The country's display name." }),
    ),
  },
  { description: "The country's details." },
)

export const StoreOrderAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The address's ID." }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer this address belongs to.',
      }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'us',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    country: t.Optional(StoreRegionCountrySchema),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's lower-case ISO 3166-2 province code.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The address's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the address was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the address was updated.' }),
  },
  { description: 'An order address' },
)

export const StoreOrderShippingMethodSchema = t.Object(
  {
    tax_lines: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderShippingMethodTaxLineSchema,
          t.Object({ shipping_method: t.Object({}) }, { description: "The tax line's details." }),
        ]),
        { description: "The shipping method's tax lines." },
      ),
    ),
    adjustments: t.Optional(
      t.Array(
        t.Intersect([
          BaseOrderShippingMethodAdjustmentSchema,
          t.Object({ shipping_method: t.Object({}) }, { description: "The adjustment's details." }),
        ]),
        { description: "The shipping method's adjustments." },
      ),
    ),
    detail: t.Optional(
      t.Intersect([
        BaseOrderShippingDetailSchema,
        t.Object(
          { shipping_method: t.Object({}) },
          { description: "The shipping method's detail." },
        ),
      ]),
    ),
    id: t.String({ title: 'id', description: "The shipping method's ID." }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order the shipping method belongs to.',
    }),
    name: t.String({ title: 'name', description: "The shipping method's name." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The shipping method's description." }),
    ),
    amount: t.Number({ title: 'amount', description: "The shipping method's amount." }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping method's metadata, can hold custom key-value pairs.",
      },
    ),
    original_total: t.Number({
      title: 'original_total',
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: t.Number({
      title: 'total',
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description: 'The taxes applied on the discount amount.',
    }),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the shipping method was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the shipping method was updated.',
    }),
  },
  { description: "The shipping method's details." },
)

export const StoreOrderFulfillmentSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The fulfillment's ID." }),
    location_id: t.String({
      title: 'location_id',
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: t.Date({ title: 'packed_at', description: 'The date the items were packed.' }),
    shipped_at: t.Date({ title: 'shipped_at', description: 'The date the items were shipped.' }),
    delivered_at: t.Date({
      title: 'delivered_at',
      description: 'The date the items were delivered.',
    }),
    canceled_at: t.Date({ title: 'canceled_at', description: 'The date the items were canceled.' }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
      },
    ),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
      },
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: t.Boolean({
      title: 'requires_shipping',
      description: "The fulfillment's requires shipping.",
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the fulfillment.',
    }),
    marked_shipped_by: t.String({
      title: 'marked_shipped_by',
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { description: "The fulfillment's details." },
)

export const StoreOrderSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The order's ID." }),
    region_id: t.String({ title: 'region_id', description: 'The ID of the associated region.' }),
    customer_id: t.String({
      title: 'customer_id',
      description: 'The ID of the customer that placed the order.',
    }),
    sales_channel_id: t.String({
      title: 'sales_channel_id',
      description: 'The ID of the sales channel the order was placed in.',
    }),
    email: t.String({
      format: 'email',
      title: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: t.String({
      example: 'usd',
      title: 'currency_code',
      description: "The order's currency code.",
    }),
    display_id: t.Optional(
      t.Number({ title: 'display_id', description: "The order's display ID." }),
    ),
    shipping_address: t.Optional(StoreOrderAddressSchema),
    billing_address: t.Optional(StoreOrderAddressSchema),
    items: t.Array(StoreOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: t.Array(StoreOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_collections: t.Optional(
      t.Array(StorePaymentCollectionSchema, { description: "The order's payment collections." }),
    ),
    payment_status: t.UnionEnum(
      [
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
      ],
      { description: "The order's payment status.", default: undefined },
    ),
    fulfillments: t.Optional(
      t.Array(StoreOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: t.UnionEnum(
      [
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ],
      { description: "The order's fulfillment status.", default: undefined },
    ),
    summary: BaseOrderSummarySchema,
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The order's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the order was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the order was updated.' }),
    original_item_total: t.Number({
      title: 'original_item_total',
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: t.Number({
      title: 'original_item_subtotal',
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: t.Number({
      title: 'original_item_tax_total',
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: t.Number({
      title: 'item_total',
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: t.Number({
      title: 'item_subtotal',
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: t.Number({
      title: 'item_tax_total',
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: t.Number({
      title: 'original_total',
      description:
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: t.Number({
      title: 'original_subtotal',
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: t.Number({
      title: 'original_tax_total',
      description:
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: t.Number({
      title: 'total',
      description: "The order's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: t.Number({
      title: 'subtotal',
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: t.Number({
      title: 'tax_total',
      description:
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: t.Number({
      title: 'discount_total',
      description:
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
    }),
    discount_tax_total: t.Number({
      title: 'discount_tax_total',
      description:
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: t.Number({
      title: 'gift_card_total',
      description: "The order's gift card total.",
    }),
    gift_card_tax_total: t.Number({
      title: 'gift_card_tax_total',
      description: "The total taxes applied on the gift card's amount.",
    }),
    shipping_total: t.Number({
      title: 'shipping_total',
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: t.Number({
      title: 'shipping_subtotal',
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: t.Number({
      title: 'shipping_tax_total',
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: t.Number({
      title: 'original_shipping_total',
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: t.Number({
      title: 'original_shipping_subtotal',
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: t.Number({
      title: 'original_shipping_tax_total',
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    customer: t.Optional(StoreCustomerSchema),
    transactions: t.Optional(
      t.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    status: t.String({ title: 'status', description: "The order's status." }),
    credit_line_total: t.Number({
      title: 'credit_line_total',
      description:
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
    }),
    item_discount_total: t.Number({
      title: 'item_discount_total',
      description:
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
    }),
    shipping_discount_total: t.Number({
      title: 'shipping_discount_total',
      description:
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
    }),
    custom_display_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
        title: 'custom_display_id',
        description: 'The custom display ID of the order.',
      }),
    ),
  },
  { description: "The order's details." },
)

export const StoreOrderResponseSchema = t.Object(
  { order: StoreOrderSchema },
  { description: "The order's details." },
)

export const StorePaymentCollectionResponseSchema = t.Object(
  { payment_collection: StorePaymentCollectionSchema },
  { description: "The payment collection's details." },
)

export const StoreProductCategorySchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The category's ID." }),
    name: t.String({ title: 'name', description: "The category's name." }),
    description: t.String({ title: 'description', description: "The category's description." }),
    handle: t.String({ title: 'handle', description: "The category's handle." }),
    rank: t.Number({ title: 'rank', description: "The category's rank." }),
    parent_category_id: t.String({
      title: 'parent_category_id',
      description: "The ID of the category's parent.",
    }),
    parent_category: t.Object({}),
    category_children: t.Array(t.Object({}), { description: "The category's children." }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The category's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({ title: 'created_at', description: 'The date the category was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the category was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the category was deleted.' }),
    products: t.Optional(t.Array(StoreProductSchema, { description: "The category's products." })),
  },
  { description: "The category's details." },
)

export const StoreProductCategoryListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items.' }),
    product_categories: t.Array(StoreProductCategorySchema, {
      description: 'The list of product categories.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product categories.' },
)

export const StoreProductCategoryResponseSchema = t.Object(
  { product_category: StoreProductCategorySchema },
  { description: "The product category's details." },
)

export const StoreProductListResponseSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total count of items.' }),
        estimate_count: t.Optional(
          t.Number({
            title: 'estimate_count',
            description:
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          }),
        ),
      },
      { description: 'Pagination details' },
    ),
    t.Object(
      { products: t.Array(StoreProductSchema, { description: 'The list of products.' }) },
      { description: 'The list of products.' },
    ),
  ],
  { description: 'The paginated list of products.' },
)

export const StoreProductOptionResponseSchema = t.Object(
  { product_option: StoreProductOptionSchema },
  { description: "The product option's details." },
)

export const StoreProductResponseSchema = t.Object(
  { product: StoreProductSchema },
  { description: "The product's details." },
)

export const StoreProductTagListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items available.' }),
    product_tags: t.Array(StoreProductTagSchema, { description: 'The list of product tags.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product tags.' },
)

export const StoreProductTagResponseSchema = t.Object(
  { product_tag: StoreProductTagSchema },
  { description: "The product tag's details." },
)

export const StoreProductTypeListResponseSchema = t.Object(
  {
    limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: t.Number({ title: 'count', description: 'The total number of items available.' }),
    product_types: t.Array(StoreProductTypeSchema, { description: 'The list of product types.' }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of product types.' },
)

export const StoreProductTypeResponseSchema = t.Object(
  { product_type: StoreProductTypeSchema },
  { description: "The product type's details." },
)

export const StoreRemoveGiftCardFromCartSchema = t.Object(
  { code: t.String({ title: 'code', description: 'The gift card code to remove from the cart.' }) },
  { description: 'The details to remove a gift card from the cart.' },
)

export const StoreRequestOrderTransferSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        title: 'description',
        description:
          "The transfer's description, which can be shown to the other customer receiving the request.",
      }),
    ),
    update_order_email: t.Optional(
      t.Boolean({
        title: 'update_order_email',
        description:
          "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
        default: false,
      }),
    ),
  },
  { description: 'The details of requesting the order transfer.' },
)

export const StoreReturnItemSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The item's ID." }),
    quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
    received_quantity: t.Number({
      title: 'received_quantity',
      description: "The item's received quantity.",
    }),
    damaged_quantity: t.Number({
      title: 'damaged_quantity',
      description: "The item's damaged quantity.",
    }),
    reason_id: t.Optional(
      t.String({ title: 'reason_id', description: "The ID of the item's reason." }),
    ),
    note: t.Optional(
      t.String({
        title: 'note',
        description: 'A note with more details on why the item is returned.',
      }),
    ),
    item_id: t.String({ title: 'item_id', description: 'The ID of the item in the order.' }),
    return_id: t.String({
      title: 'return_id',
      description: 'The ID of the return this item belongs to.',
    }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The item's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: "The return item's details." },
)

export const StoreReturnSchema = t.Object(
  {
    items: t.Array(StoreReturnItemSchema, { description: "The return's items." }),
    status: t.Optional(
      t.UnionEnum(['received', 'canceled', 'requested', 'open', 'partially_received'], {
        description: "The return's status.",
        default: undefined,
      }),
    ),
    id: t.String({ title: 'id', description: "The return's ID." }),
    display_id: t.Number({ title: 'display_id', description: "The return's display ID." }),
    created_at: t.Date({ title: 'created_at', description: 'The date the return was created.' }),
    order_id: t.String({
      title: 'order_id',
      description: 'The ID of the order this return belongs to.',
    }),
    location_id: t.Optional(
      t.String({
        title: 'location_id',
        description: 'The ID of the location the return items are being returned to.',
      }),
    ),
    canceled_at: t.String({
      title: 'canceled_at',
      description: 'The date the return was canceled.',
    }),
    exchange_id: t.Optional(
      t.String({ title: 'exchange_id', description: 'The ID of the associated exchange.' }),
    ),
    claim_id: t.Optional(
      t.String({ title: 'claim_id', description: 'The ID of the associated claim.' }),
    ),
    refund_amount: t.Optional(
      t.Number({ title: 'refund_amount', description: 'The amount to be refunded.' }),
    ),
    received_at: t.String({
      title: 'received_at',
      description: 'The date the return items were received.',
    }),
    created_by: t.String({
      title: 'created_by',
      description: 'The ID of the user that created the return.',
    }),
    requested_at: t.String({
      title: 'requested_at',
      description: 'The date the return was requested.',
    }),
  },
  { description: "The return's details." },
)

export const StoreReturnReasonSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The return reason's ID." }),
    value: t.String({ title: 'value', description: "The return reason's value." }),
    label: t.String({ title: 'label', description: "The return reason's label." }),
    description: t.Optional(
      t.String({ title: 'description', description: "The return reason's description." }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The return reason's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
    created_at: t.Date({
      title: 'created_at',
      description: 'The date the return reason was created.',
    }),
    updated_at: t.Date({
      title: 'updated_at',
      description: 'The date the return reason was updated.',
    }),
  },
  { description: "The return reason's details." },
)

export const StoreReturnReasonResponseSchema = t.Object(
  { return_reason: StoreReturnReasonSchema },
  { description: "The return reason's details." },
)

export const StoreReturnResponseSchema = t.Object(
  { return: StoreReturnSchema },
  { description: "The return's details." },
)

export const StoreShippingOptionTypeSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The type's ID." }),
    label: t.String({ title: 'label', description: "The type's label." }),
    description: t.String({ title: 'description', description: "The type's description." }),
    code: t.String({ title: 'code', description: "The type's code." }),
    shipping_option_id: t.String({
      title: 'shipping_option_id',
      description: 'The ID of the associated shipping option.',
    }),
    created_at: t.Date({ title: 'created_at', description: 'The date the type was created.' }),
    updated_at: t.Date({ title: 'updated_at', description: 'The date the type was updated.' }),
    deleted_at: t.Date({ title: 'deleted_at', description: 'The date the type was deleted.' }),
  },
  { description: "The shipping option type's details." },
)

export const StoreShippingOptionSchema = t.Object(
  {
    id: t.String({ title: 'id', description: "The shipping option's ID." }),
    name: t.String({ title: 'name', description: "The shipping option's name." }),
    price_type: t.UnionEnum(['flat', 'calculated'], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      default: undefined,
    }),
    service_zone_id: t.String({
      title: 'service_zone_id',
      description: 'The ID of the service zone the shipping option belongs to.',
    }),
    provider_id: t.String({
      title: 'provider_id',
      description: 'The ID of the fulfillment provider handling this option.',
    }),
    provider: BaseFulfillmentProviderSchema,
    shipping_option_type_id: t.String({
      title: 'shipping_option_type_id',
      description: "The ID of the shipping option's type.",
    }),
    type: StoreShippingOptionTypeSchema,
    shipping_profile_id: t.String({
      title: 'shipping_profile_id',
      description: 'The ID of the associated shipping profile.',
    }),
    amount: t.Number({
      title: 'amount',
      description:
        "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
    }),
    is_tax_inclusive: t.Boolean({
      title: 'is_tax_inclusive',
      description: 'Whether the amount includes taxes.',
    }),
    data: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
        description: "The shipping option's data, useful for the provider handling fulfillment.",
      },
    ),
    metadata: t.Object(
      {},
      {
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
        description: "The shipping option's metadata, can hold custom key-value pairs.",
      },
    ),
  },
  { description: "The shipping option's details." },
)

export const StoreShippingOptionListResponseSchema = t.Object(
  {
    shipping_options: t.Array(
      t.Intersect(
        [
          StoreCartShippingOptionSchema,
          t.Object(
            {
              service_zone: t.Object(
                {
                  id: t.String({ title: 'id', description: "The service zone's ID." }),
                  fulfillment_set_id: t.String({
                    title: 'fulfillment_set_id',
                    description: "The ID of the service zone's fulfillment set.",
                  }),
                  fulfillment_set: t.Object(
                    {
                      id: t.String({ title: 'id', description: "The fulfillment set's ID." }),
                      type: t.String({ title: 'type', description: "The fulfillment set's type." }),
                      location: t.Object(
                        {
                          id: t.String({ title: 'id', description: "The location's ID." }),
                          address: StoreFulfillmentAddressSchema,
                        },
                        { description: "The fulfillment set's location details." },
                      ),
                    },
                    { description: "The service zone's fulfillment set." },
                  ),
                },
                { description: "The shipping option's service zone." },
              ),
            },
            { description: "The shipping option's details." },
          ),
        ],
        { description: "The shipping option's details." },
      ),
      { description: 'The list of shipping options.' },
    ),
  },
  { description: 'The list of shipping options.' },
)

export const StoreShippingOptionResponseSchema = t.Object(
  { shipping_option: StoreCartShippingOptionSchema },
  { description: "The shipping option's details." },
)

export const StoreStoreCreditAccountResponseSchema = t.Object(
  { store_credit_account: StoreStoreCreditAccountSchema },
  { description: "The store credit account's details." },
)

export const StoreStoreCreditAccountsResponseSchema = t.Object(
  {
    limit: t.Number({
      title: 'limit',
      description: 'The maximum number of store credit accounts to return.',
    }),
    offset: t.Number({
      title: 'offset',
      description: 'The number of store credit accounts to skip before retrieving the results.',
    }),
    count: t.Number({
      title: 'count',
      description: 'The total number of store credit accounts available.',
    }),
    store_credit_accounts: t.Array(StoreStoreCreditAccountSchema, {
      description: 'The list of store credit accounts.',
    }),
    estimate_count: t.Optional(
      t.Number({
        title: 'estimate_count',
        description: "The store credit account's estimate count.",
        deprecated: true,
      }),
    ),
  },
  { description: 'The paginated list of store credit accounts.' },
)

export const StoreUpdateCustomerSchema = t.Object(
  {
    company_name: t.Optional(
      t.String({ title: 'company_name', description: "The customer's company name." }),
    ),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The customer's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The customer's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The customer's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the customer.' },
)

export const StoreUpdateCustomerAddressSchema = t.Object(
  {
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The customer's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The customer's last name." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The customer's phone." })),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({ title: 'country_code', description: "The address's country code." }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    address_name: t.Optional(
      t.String({ title: 'address_name', description: "The address's name." }),
    ),
    is_default_shipping: t.Optional(
      t.Boolean({
        title: 'is_default_shipping',
        description: 'Whether the address is used by default for shipping during checkout.',
      }),
    ),
    is_default_billing: t.Optional(
      t.Boolean({
        title: 'is_default_billing',
        description: 'Whether the address is used by default for billing during checkout.',
      }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Holds custom key-value pairs.' })),
  },
  { description: 'The properties to update in the address.' },
)

export const StoreUpdatePaymentSessionSchema = t.Object(
  {
    client_data: t.Object(
      {},
      {
        description:
          "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
      },
    ),
  },
  { description: 'The client data to merge into the payment session.' },
)

export const UpdateAddressSchema = t.Object(
  {
    id: t.String({ title: 'id', description: 'The ID of an existing address to update.' }),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that this address belongs to.',
      }),
    ),
    company: t.Optional(t.String({ title: 'company', description: "The address's company." })),
    first_name: t.Optional(
      t.String({ title: 'first_name', description: "The address's first name." }),
    ),
    last_name: t.Optional(
      t.String({ title: 'last_name', description: "The address's last name." }),
    ),
    address_1: t.Optional(
      t.String({ title: 'address_1', description: "The address's first line." }),
    ),
    address_2: t.Optional(
      t.String({ title: 'address_2', description: "The address's second line." }),
    ),
    city: t.Optional(t.String({ title: 'city', description: "The address's city." })),
    country_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'country_code',
        description: "The address's country code.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
      }),
    ),
    postal_code: t.Optional(
      t.String({ title: 'postal_code', description: "The address's postal code." }),
    ),
    phone: t.Optional(t.String({ title: 'phone', description: "The address's phone." })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The address's metadata, can hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in the address.' },
)

export const UpdateCartDataSchema = t.Object(
  {
    region_id: t.Optional(
      t.String({
        title: 'region_id',
        description:
          'The ID of the associated region. This can affect the prices and currency code of the cart.',
      }),
    ),
    customer_id: t.Optional(
      t.String({
        title: 'customer_id',
        description: 'The ID of the customer that the cart belongs to.',
      }),
    ),
    sales_channel_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
        title: 'sales_channel_id',
        description:
          "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        title: 'email',
        description: 'The email of the customer that the cart belongs to.',
      }),
    ),
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description: "The cart's currency code.",
      }),
    ),
    shipping_address_id: t.Optional(
      t.String({
        title: 'shipping_address_id',
        description: "The ID of the cart's shipping address.",
      }),
    ),
    billing_address_id: t.Optional(
      t.String({
        title: 'billing_address_id',
        description: "The ID of the cart's billing address.",
      }),
    ),
    billing_address: t.Optional(t.Union([CreateAddressSchema, UpdateAddressSchema])),
    shipping_address: t.Optional(t.Union([CreateAddressSchema, UpdateAddressSchema])),
    metadata: t.Optional(
      t.Object(
        {},
        {
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
          description: "The cart's metadata, ca hold custom key-value pairs.",
        },
      ),
    ),
  },
  { description: 'The details to update in a cart.' },
)
