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

export const AdminAddClaimItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: "The ID of the order's item." }),
            quantity: Type.Number({
              description: "The quantity of the order's item to add to the claim.",
            }),
            reason: Type.Optional(
              Type.Union(
                [
                  Type.Literal('missing_item'),
                  Type.Literal('wrong_item'),
                  Type.Literal('production_failure'),
                  Type.Literal('other'),
                ],
                { description: 'The reason the item is claimed.' },
              ),
            ),
            description: Type.Optional(Type.String({ description: "The item's description." })),
            internal_note: Type.Optional(
              Type.String({ description: "A note that's only viewed by admin users." }),
            ),
            metadata: Type.Optional(
              Type.Object({}, { description: 'Key-value pairs of custom data.' }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: "The item's details." },
      ),
    ),
  },
  { ref: 'AdminAddClaimItems', description: 'The details of the order items to add to the claim.' },
)

export type AdminAddClaimItems = Static<typeof AdminAddClaimItemsSchema>

export const AdminAddClaimOutboundItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            quantity: Type.Number({ description: 'The quantity to send to the customer.' }),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
            metadata: Type.Optional(
              Type.Object({}, { description: 'Key-value pairs of custom data.' }),
            ),
            variant_id: Type.String({
              description: 'The ID of the product variant to send to the customer.',
            }),
            unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
          },
          { description: "An item's details." },
        ),
        { description: "The outbound item's details." },
      ),
    ),
  },
  {
    ref: 'AdminAddClaimOutboundItems',
    description: 'The details of the outbound items to add to the claim.',
  },
)

export type AdminAddClaimOutboundItems = Static<typeof AdminAddClaimOutboundItemsSchema>

export const AdminAddDraftOrderItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            quantity: Type.Number({ description: "The item's quantity." }),
            variant_id: Type.Optional(
              Type.String({ description: 'The ID of the variant to add to the draft order.' }),
            ),
            title: Type.Optional(Type.String({ description: "The item's title." })),
            unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
            compare_at_unit_price: Type.Optional(
              Type.Number({
                description: 'The original price of the item before a promotion or sale.',
              }),
            ),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users about the item.' }),
            ),
            allow_backorder: Type.Optional(
              Type.Boolean({
                description: "Whether the item can be purchased if it's out of stock.",
              }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description: "The item's metadata, can hold custom key-value pairs.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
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
  {
    ref: 'AdminAddDraftOrderItems',
    description: 'The details of the items to add to a draft order.',
  },
)

export type AdminAddDraftOrderItems = Static<typeof AdminAddDraftOrderItemsSchema>

export const AdminAddDraftOrderPromotionsSchema = Type.Object(
  {
    promo_codes: Type.Array(Type.String({ description: "A promotion's code." }), {
      description: 'The list promotion codes to add to the draft order.',
    }),
  },
  {
    ref: 'AdminAddDraftOrderPromotions',
    description: 'The details of the promotions to add to a draft order.',
  },
)

export type AdminAddDraftOrderPromotions = Static<typeof AdminAddDraftOrderPromotionsSchema>

export const AdminAddDraftOrderShippingMethodSchema = Type.Object(
  {
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option that this method is created from.',
    }),
    custom_amount: Type.Optional(
      Type.Number({
        description:
          "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users about the shipping method.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminAddDraftOrderShippingMethod',
    description: 'The details of the shipping method to add to a draft order.',
  },
)

export type AdminAddDraftOrderShippingMethod = Static<typeof AdminAddDraftOrderShippingMethodSchema>

export const AdminAddExchangeInboundItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: "The ID of the order's item." }),
            quantity: Type.Number({ description: "The item's quantity." }),
            description: Type.Optional(Type.String({ description: "The item's description." })),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
            reason_id: Type.Optional(
              Type.String({
                description: 'The ID of the return reason to associate with the item.',
              }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description: "The item's metadata, can hold custom key-value pairs.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The details of the inbound (return) items.' },
      ),
    ),
    location_id: Type.Optional(
      Type.String({ description: 'The ID of the location to which outbound items are sent from.' }),
    ),
  },
  {
    ref: 'AdminAddExchangeInboundItems',
    description: 'The details of the inbound (return) items.',
  },
)

export type AdminAddExchangeInboundItems = Static<typeof AdminAddExchangeInboundItemsSchema>

export const AdminAddExchangeOutboundItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            variant_id: Type.String({ description: 'The ID of the associated product variant.' }),
            quantity: Type.Number({ description: "The item's quantity." }),
            unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
            allow_backorder: Type.Optional(
              Type.Boolean({
                description: "Whether the item can be added even if it's not in stock.",
              }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description: "The item's metadata, can hold custom key-value pairs.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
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
  { ref: 'AdminAddExchangeOutboundItems', description: 'The details of outbound items.' },
)

export type AdminAddExchangeOutboundItems = Static<typeof AdminAddExchangeOutboundItemsSchema>

export const AdminAddReturnItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    description: Type.Optional(Type.String({ description: "The item's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminAddReturnItem', description: "An item's details." },
)

export type AdminAddReturnItem = Static<typeof AdminAddReturnItemSchema>

export const AdminAddReturnItemsSchema = Type.Object(
  { items: Type.Array(AdminAddReturnItemSchema, { description: "The items' details." }) },
  { ref: 'AdminAddReturnItems', description: "The items' details." },
)

export type AdminAddReturnItems = Static<typeof AdminAddReturnItemsSchema>

export const AdminAddReturnShippingSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set the price of the shipping method.' }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminAddReturnShipping', description: "The shipping method's details." },
)

export type AdminAddReturnShipping = Static<typeof AdminAddReturnShippingSchema>

export const AdminApiKeySchema = Type.Object(
  {
    id: Type.String({ description: "The api key's ID." }),
    token: Type.String({ description: "The api key's token." }),
    redacted: Type.String({
      description:
        "The redacted form of the API key's token. This is useful when showing portion of the token.",
      examples: ['sk_...123'],
    }),
    title: Type.String({ description: "The api key's title." }),
    type: Type.Union([Type.Literal('secret'), Type.Literal('publishable')], {
      description:
        "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
    }),
    last_used_at: Type.String({
      format: 'date-time',
      description: 'The date and time the API key was last used.',
    }),
    created_by: Type.String({
      description: 'The ID of the user that created the API key, if available.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the API key was created.',
    }),
    revoked_by: Type.String({
      description: 'The ID of the user that revoked the API key, if available.',
    }),
    revoked_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the API key was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the API key was deleted.',
    }),
  },
  { ref: 'AdminApiKey', description: "The API key's details." },
)

export type AdminApiKey = Static<typeof AdminApiKeySchema>

export const AdminApiKeyResponseSchema = Type.Object(
  { api_key: AdminApiKeySchema },
  { ref: 'AdminApiKeyResponse', description: "The API key's details." },
)

export type AdminApiKeyResponse = Static<typeof AdminApiKeyResponseSchema>

export const BasePromotionRuleValueSchema = Type.Object(
  {
    id: Type.String({ description: "The value's ID." }),
    value: Type.Optional(Type.String({ description: 'The value.' })),
  },
  { ref: 'BasePromotionRuleValue', description: "The rule value's details." },
)

export type BasePromotionRuleValue = Static<typeof BasePromotionRuleValueSchema>

export const AdminPromotionRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The promotion rule's ID." }),
    description: Type.Optional(Type.String({ description: "The promotion rule's description." })),
    attribute: Type.Optional(
      Type.String({
        description: "The promotion rule's attribute.",
        examples: ['customer_group_id'],
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('gt'),
          Type.Literal('lt'),
          Type.Literal('eq'),
          Type.Literal('ne'),
          Type.Literal('in'),
          Type.Literal('lte'),
          Type.Literal('gte'),
        ],
        { description: "The rule's operator." },
      ),
    ),
    values: Type.Array(BasePromotionRuleValueSchema, {
      description: "The rule's values.",
      examples: [['cusgroup_123']],
    }),
  },
  { ref: 'AdminPromotionRule', description: "The promotion rule's details." },
)

export type AdminPromotionRule = Static<typeof AdminPromotionRuleSchema>

export const AdminApplicationMethodSchema = Type.Object(
  {
    promotion: Type.Optional(Type.Object({})),
    target_rules: Type.Optional(
      Type.Array(AdminPromotionRuleSchema, {
        description: "The application method's target rules.",
      }),
    ),
    buy_rules: Type.Optional(
      Type.Array(AdminPromotionRuleSchema, { description: "The application method's buy rules." }),
    ),
    id: Type.String({ description: "The application method's ID." }),
    type: Type.Optional(
      Type.Union([Type.Literal('fixed'), Type.Literal('percentage')], {
        description:
          "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
      }),
    ),
    target_type: Type.Optional(
      Type.Union([Type.Literal('items'), Type.Literal('shipping_methods'), Type.Literal('order')], {
        description:
          "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
      }),
    ),
    allocation: Type.Optional(
      Type.Union([Type.Literal('each'), Type.Literal('across')], {
        description:
          'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
      }),
    ),
    value: Type.Optional(Type.Number({ description: 'The amount to be discounted.' })),
    currency_code: Type.Optional(
      Type.String({ description: "The application method's currency code.", examples: ['usd'] }),
    ),
    max_quantity: Type.Optional(
      Type.Number({
        description:
          'The max quantity allowed in the cart for the associated promotion to be applied.',
      }),
    ),
    buy_rules_min_quantity: Type.Optional(
      Type.Number({
        description:
          'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
      }),
    ),
    apply_to_quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
      }),
    ),
    target_selection_strategy: Type.Optional(
      Type.Union([Type.Literal('most_expensive_first'), Type.Literal('cheapest_first')], {
        description: "The application method's target selection strategy.",
      }),
    ),
  },
  { ref: 'AdminApplicationMethod', description: "The application method's details." },
)

export type AdminApplicationMethod = Static<typeof AdminApplicationMethodSchema>

export const AdminAssignUserRolesSchema = Type.Object(
  {
    assignments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            role_id: Type.String({ description: 'The ID of the role to assign to the user.' }),
            scope: Type.Optional(
              Type.String({
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              }),
            ),
            scope_id: Type.Optional(
              Type.String({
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
  { ref: 'AdminAssignUserRoles', description: 'The RBAC roles to assign to a user.' },
)

export type AdminAssignUserRoles = Static<typeof AdminAssignUserRolesSchema>

export const AdminAuditLogRequestSchema = Type.Object(
  {
    method: Type.String({ description: 'The HTTP method, such as `POST`.' }),
    route: Type.String({ description: 'The route pattern, such as `/admin/orders/:id/cancel`.' }),
    path: Type.String({ description: 'The request path without the query string.' }),
    status_code: Type.Number({ description: 'The response status code.' }),
    request_id: Type.String({
      description: 'The request ID, the same one that appears in the application logs.',
    }),
    ip_address: Type.String({ description: 'The client IP address.' }),
    user_agent: Type.String({ description: 'The client user agent.' }),
  },
  {
    ref: 'AdminAuditLogRequest',
    description: 'The HTTP details of an audit log written for an API request.',
  },
)

export type AdminAuditLogRequest = Static<typeof AdminAuditLogRequestSchema>

export const AdminAuditLogSchema = Type.Object(
  {
    id: Type.String({ description: "The audit log's ID." }),
    started_at: Type.String({
      description: 'When the action started, such as when the request arrived.',
    }),
    ended_at: Type.String({
      description: 'When the action ended, such as when the response was sent.',
    }),
    actor_type: Type.String({ description: 'The type of actor that performed the action.' }),
    actor_id: Type.String({
      description: 'The ID of the user, API key, or customer that performed the action.',
    }),
    impersonator_id: Type.String({
      description:
        'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
    }),
    action: Type.String({
      description:
        'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
    }),
    resource_type: Type.String({ description: 'The type of resource acted on, such as `order`.' }),
    resource_id: Type.String({
      description:
        "The ID of the resource acted on. It's `null` when the action acts on several resources.",
    }),
    outcome: Type.Union(
      [Type.Literal('succeeded'), Type.Literal('denied'), Type.Literal('failed')],
      {
        description:
          'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
      },
    ),
    request: AdminAuditLogRequestSchema,
    request_data: Type.Object(
      {},
      { description: 'The request fields that the route chose to keep.' },
    ),
    response_data: Type.Object(
      {},
      { description: 'The response fields that the route chose to keep.' },
    ),
    metadata: Type.Object({}, { description: 'Any other data attached to the audit log.' }),
  },
  {
    ref: 'AdminAuditLog',
    description: 'An audit log: one action, who performed it, on which resource, and how it ended.',
  },
)

export type AdminAuditLog = Static<typeof AdminAuditLogSchema>

export const AdminAuditLogDateRangeSchema = Type.Object(
  {
    $gt: Type.Optional(
      Type.String({
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $gte: Type.Optional(
      Type.String({
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lt: Type.Optional(
      Type.String({
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lte: Type.Optional(
      Type.String({
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
  },
  {
    ref: 'AdminAuditLogDateRange',
    description: 'A date range filter, with dates as ISO 8601 strings.',
  },
)

export type AdminAuditLogDateRange = Static<typeof AdminAuditLogDateRangeSchema>

export const AdminAuditLogResponseSchema = Type.Object(
  { audit_log: AdminAuditLogSchema },
  { ref: 'AdminAuditLogResponse', description: "The audit log's details." },
)

export type AdminAuditLogResponse = Static<typeof AdminAuditLogResponseSchema>

export const AdminAuthorizeOrderPaymentSessionSchema = Type.Object(
  { payment_session_id: Type.String({ description: "The payment session's ID." }) },
  {
    ref: 'AdminAuthorizeOrderPaymentSession',
    description: 'The details for authorizing a payment session for an order.',
  },
)

export type AdminAuthorizeOrderPaymentSession = Static<
  typeof AdminAuthorizeOrderPaymentSessionSchema
>

export const AdminPaymentProviderSchema = Type.Object(
  {
    id: Type.String({ description: "The payment provider's ID." }),
    is_enabled: Type.Boolean({ description: 'Whether the payment provider is enabled.' }),
  },
  { ref: 'AdminPaymentProvider', description: "The payment provider's details." },
)

export type AdminPaymentProvider = Static<typeof AdminPaymentProviderSchema>

export const BaseCaptureSchema = Type.Object(
  {
    id: Type.String({ description: "The payment capture's ID." }),
    amount: Type.Number({ description: 'The captured amount.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the capture was created.',
    }),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that captured the payment.' }),
    ),
    payment: Type.Object({}),
  },
  { ref: 'BaseCapture', description: 'The details of a captured payment.' },
)

export type BaseCapture = Static<typeof BaseCaptureSchema>

export const BaseRefundReasonSchema = Type.Object(
  {
    id: Type.String({ description: "The refund reason's ID." }),
    label: Type.String({ description: "The refund reason's label." }),
    description: Type.Optional(Type.String({ description: "The refund reason's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The refund reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the refund reason was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the refund reason was updated.',
    }),
    code: Type.String({ description: "The refund reason's code." }),
  },
  { ref: 'BaseRefundReason', description: "The refund reason's details." },
)

export type BaseRefundReason = Static<typeof BaseRefundReasonSchema>

export const BaseRefundSchema = Type.Object(
  {
    id: Type.String({ description: "The refund's ID." }),
    amount: Type.Number({ description: "The refund's amount." }),
    refund_reason_id: Type.Optional(Type.String({ description: 'The ID of the refund reason.' })),
    note: Type.Optional(Type.String({ description: 'More details about the refund.' })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the refund was created.',
    }),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the refund.' }),
    ),
    payment: Type.Object({}),
    refund_reason: Type.Optional(BaseRefundReasonSchema),
    idempotency_key: Type.Optional(Type.String({ description: "The refund's idempotency key." })),
  },
  { ref: 'BaseRefund', description: "The refund's details." },
)

export type BaseRefund = Static<typeof BaseRefundSchema>

export const BasePaymentSchema = Type.Object(
  {
    id: Type.String({ description: "The payment's ID." }),
    amount: Type.Number({ description: "The payment's amount." }),
    authorized_amount: Type.Optional(
      Type.Number({ description: 'The amount authorized of the payment.' }),
    ),
    currency_code: Type.String({ description: "The payment's currency code." }),
    provider_id: Type.String({
      description: 'The ID of the payment provider used to process this payment.',
    }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: "The payment's data, useful for processing by the payment provider.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was updated.' }),
    ),
    captured_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was captured.' }),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was canceled.' }),
    ),
    captured_amount: Type.Optional(
      Type.Number({ description: 'The captured amount of the payment.' }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: 'The refunded amount of the payment.' }),
    ),
    captures: Type.Optional(
      Type.Array(BaseCaptureSchema, { description: 'The details of payment captures.' }),
    ),
    refunds: Type.Optional(
      Type.Array(BaseRefundSchema, { description: 'The details of payment refunds.' }),
    ),
    payment_collection: Type.Optional(Type.Object({})),
    payment_session: Type.Optional(Type.Object({})),
  },
  { ref: 'BasePayment', description: "The payment's details." },
)

export type BasePayment = Static<typeof BasePaymentSchema>

export const AdminPaymentSessionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment session's ID." }),
    amount: Type.Number({ description: "The payment session's amount." }),
    currency_code: Type.String({
      description: "The payment session's currency code.",
      examples: ['usd'],
    }),
    provider_id: Type.String({
      description: 'The ID of the payment provider processing this session.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      },
    ),
    context: Type.Optional(
      Type.Object(
        {},
        {
          description: "The context around the payment, such as the customer's details.",
          examples: [{ customer: { id: 'cus_123' } }],
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('authorized'),
        Type.Literal('captured'),
        Type.Literal('canceled'),
        Type.Literal('pending'),
        Type.Literal('requires_more'),
        Type.Literal('error'),
      ],
      { description: "The payment session's status." },
    ),
    authorized_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: Type.Optional(Type.Object({})),
    payment: Type.Optional(BasePaymentSchema),
  },
  { ref: 'AdminPaymentSession', description: "The payment session's details." },
)

export type AdminPaymentSession = Static<typeof AdminPaymentSessionSchema>

export const AdminRefundSchema = Type.Object(
  {
    id: Type.String({ description: "The refund's ID." }),
    amount: Type.Number({ description: "The refund's amount." }),
    refund_reason_id: Type.Optional(Type.String({ description: 'The ID of the refund reason.' })),
    note: Type.Optional(Type.String({ description: 'More details about the refund.' })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the refund was created.',
    }),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the refund.' }),
    ),
    payment: BasePaymentSchema,
    refund_reason: Type.Optional(BaseRefundReasonSchema),
    idempotency_key: Type.Optional(Type.String({ description: "The refund's idempotency key." })),
  },
  { ref: 'AdminRefund', description: "The refund's details." },
)

export type AdminRefund = Static<typeof AdminRefundSchema>

export const AdminPaymentSchema = Type.Object(
  {
    id: Type.String({ description: "The payment's ID." }),
    amount: Type.Number({ description: "The payment's amount." }),
    authorized_amount: Type.Optional(
      Type.Number({ description: 'The amount authorized of the payment.' }),
    ),
    currency_code: Type.String({ description: "The payment's currency code." }),
    provider_id: Type.String({
      description: 'The ID of the payment provider used to process this payment.',
    }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: "The payment's data, useful for processing by the payment provider.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was updated.' }),
    ),
    captured_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was captured.' }),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the payment was canceled.' }),
    ),
    captured_amount: Type.Optional(
      Type.Number({ description: 'The captured amount of the payment.' }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: 'The refunded amount of the payment.' }),
    ),
    captures: Type.Optional(
      Type.Array(BaseCaptureSchema, { description: 'The details of payment captures.' }),
    ),
    refunds: Type.Optional(
      Type.Array(AdminRefundSchema, { description: 'The details of payment refunds.' }),
    ),
    payment_collection: Type.Optional(Type.Object({})),
    payment_session: Type.Optional(AdminPaymentSessionSchema),
  },
  { ref: 'AdminPayment', description: "The payment's details." },
)

export type AdminPayment = Static<typeof AdminPaymentSchema>

export const AdminPaymentCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment collection's ID." }),
    currency_code: Type.String({ description: "The payment collection's currency code." }),
    amount: Type.Number({ description: 'The total amount to be paid.' }),
    authorized_amount: Type.Optional(
      Type.Number({ description: "The total authorized amount of the collection's payments." }),
    ),
    captured_amount: Type.Optional(
      Type.Number({ description: "The total captured amount of the collection's payments." }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: "The total refunded amount of the collection's payments." }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was created.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was updated.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The payment collection's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
      ],
      { description: "The payment collection's status." },
    ),
    payment_providers: Type.Array(AdminPaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: Type.Optional(
      Type.Array(AdminPaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: Type.Optional(
      Type.Array(AdminPaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { ref: 'AdminPaymentCollection', description: "The payment collection's details." },
)

export type AdminPaymentCollection = Static<typeof AdminPaymentCollectionSchema>

export const AdminOrderFulfillmentSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment's ID." }),
    location_id: Type.String({
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: Type.String({ format: 'date-time', description: 'The date the items were packed.' }),
    shipped_at: Type.String({
      format: 'date-time',
      description: 'The date the items were shipped.',
    }),
    delivered_at: Type.String({
      format: 'date-time',
      description: 'The date the items were delivered.',
    }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the items were canceled.',
    }),
    data: Type.Object(
      {},
      {
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    metadata: Type.Object(
      {},
      {
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: Type.Boolean({ description: 'Whether the fulfillment requires shipping.' }),
    created_by: Type.String({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: Type.String({
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { ref: 'AdminOrderFulfillment', description: "The fulfillment's details." },
)

export type AdminOrderFulfillment = Static<typeof AdminOrderFulfillmentSchema>

export const AdminSalesChannelSchema = Type.Object(
  {
    id: Type.String({ description: "The sales channel's ID." }),
    name: Type.String({ description: "The sales channel's name." }),
    description: Type.String({ description: "The sales channel's description." }),
    is_disabled: Type.Boolean({ description: 'Whether the sales channel is disabled.' }),
    metadata: Type.Object(
      {},
      {
        description: "The sales channel's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the sales channel was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the sales channel was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the sales channel was deleted.',
    }),
  },
  { ref: 'AdminSalesChannel', description: "The sales channel's details." },
)

export type AdminSalesChannel = Static<typeof AdminSalesChannelSchema>

export const AdminCustomerGroupSchema = Type.Object(
  {
    id: Type.String({ description: "The customer group's ID." }),
    name: Type.String({ description: "The customer group's name." }),
    customers: Type.Array(Type.Object({}), { description: "The customer group's customers." }),
    metadata: Type.Object(
      {},
      {
        description: "The customer group's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: "The customer group's creation date.",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: "The customer group's update date.",
    }),
  },
  { ref: 'AdminCustomerGroup', description: "The customer group's details." },
)

export type AdminCustomerGroup = Static<typeof AdminCustomerGroupSchema>

export const AdminCustomerAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    address_name: Type.String({ description: "The address's name." }),
    is_default_shipping: Type.Boolean({
      description: 'Whether the address is the default shipping address.',
    }),
    is_default_billing: Type.Boolean({
      description: 'Whether the address is the default billing address.',
    }),
    customer_id: Type.String({
      description: 'The ID of the customer that this address belongs to.',
    }),
    company: Type.String({ description: "The customer's company." }),
    first_name: Type.String({ description: "The customer's first name." }),
    last_name: Type.String({ description: "The customer's last name." }),
    address_1: Type.String({ description: "The address's first line." }),
    address_2: Type.String({ description: "The address's second line." }),
    city: Type.String({ description: "The address's city." }),
    country_code: Type.String({ description: "The address's country code.", examples: ['us'] }),
    province: Type.String({
      description: "The address's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    postal_code: Type.String({ description: "The address's postal code." }),
    phone: Type.String({ description: "The address's phone." }),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({ format: 'date-time', description: "The address's creation date." }),
    updated_at: Type.String({ format: 'date-time', description: "The address's update date." }),
  },
  { ref: 'AdminCustomerAddress', description: "The customer's address." },
)

export type AdminCustomerAddress = Static<typeof AdminCustomerAddressSchema>

export const AdminCustomerSchema = Type.Object(
  {
    id: Type.String({ description: "The customer's ID." }),
    has_account: Type.Boolean({ description: 'Whether the customer is registered.' }),
    groups: Type.Optional(
      Type.Array(AdminCustomerGroupSchema, { description: "The customer's groups." }),
    ),
    email: Type.String({ format: 'email', description: "The customer's email." }),
    default_billing_address_id: Type.String({
      description: 'The ID of the address used as the default billing address.',
    }),
    default_shipping_address_id: Type.String({
      description: 'The ID of the address used as the default shipping address.',
    }),
    company_name: Type.String({ description: "The customer's company name." }),
    first_name: Type.String({ description: "The customer's first name." }),
    last_name: Type.String({ description: "The customer's last name." }),
    addresses: Type.Array(AdminCustomerAddressSchema, { description: "The customer's addresses." }),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created this customer, if available.' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The customer's creation date." }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The customer's update date." }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The customer's deletion date." }),
    ),
  },
  { ref: 'AdminCustomer', description: "The customer's details." },
)

export type AdminCustomer = Static<typeof AdminCustomerSchema>

export const AdminRegionCountrySchema = Type.Object(
  {
    id: Type.String({ description: "The country's ID." }),
    iso_2: Type.Optional(Type.String({ description: "The country's iso 2.", examples: ['us'] })),
    iso_3: Type.Optional(Type.String({ description: "The country's iso 3.", examples: ['usa'] })),
    num_code: Type.Optional(
      Type.String({ description: "The country's num code.", examples: [840] }),
    ),
    name: Type.Optional(Type.String({ description: "The country's name." })),
    display_name: Type.Optional(Type.String({ description: "The country's display name." })),
  },
  { ref: 'AdminRegionCountry', description: "The country's details." },
)

export type AdminRegionCountry = Static<typeof AdminRegionCountrySchema>

export const AdminOrderAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer this address belongs to.' }),
    ),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    country: Type.Optional(AdminRegionCountrySchema),
    province: Type.Optional(
      Type.String({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'AdminOrderAddress', description: 'An order address.' },
)

export type AdminOrderAddress = Static<typeof AdminOrderAddressSchema>

export const AdminPriceSchema = Type.Object(
  {
    id: Type.String({ description: "The price's ID." }),
    title: Type.String({ description: "The price's title." }),
    currency_code: Type.String({ description: "The price's currency code.", examples: ['usd'] }),
    amount: Type.Number({ description: "The price's amount." }),
    raw_amount: Type.Object({}, { description: "The price's raw amount." }),
    min_quantity: Type.Number({
      description:
        'The minimum quantity that must be available in the cart for the price to be applied.',
    }),
    max_quantity: Type.Number({
      description:
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
    }),
    price_set_id: Type.String({ description: 'The ID of the associated price set.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price was deleted.',
    }),
  },
  { ref: 'AdminPrice', description: "The price's details." },
)

export type AdminPrice = Static<typeof AdminPriceSchema>

export const AdminProductOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The product option's ID." }),
    title: Type.String({ description: "The product option's title." }),
    values: Type.Optional(
      Type.Array(Type.Object({}), { description: "The product option's values." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product option's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was deleted.' }),
    ),
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The products that use the option.' }),
    ),
    is_exclusive: Type.Boolean({ description: 'Whether the option is exclusive to a product.' }),
  },
  { ref: 'AdminProductOption', description: "The product option's details." },
)

export type AdminProductOption = Static<typeof AdminProductOptionSchema>

export const AdminProductOptionValueSchema = Type.Object(
  {
    id: Type.String({ description: "The value's ID." }),
    value: Type.String({ description: 'The value.' }),
    option: Type.Optional(AdminProductOptionSchema),
    option_id: Type.Optional(
      Type.String({ description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The value's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was deleted.' }),
    ),
    rank: Type.Optional(
      Type.Number({ description: 'The rank of the value among other option values.' }),
    ),
  },
  { ref: 'AdminProductOptionValue', description: "The product option value's details." },
)

export type AdminProductOptionValue = Static<typeof AdminProductOptionValueSchema>

export const BaseCalculatedPriceSetSchema = Type.Object(
  {
    id: Type.String({ description: "The calculated price's ID." }),
    is_calculated_price_price_list: Type.Optional(
      Type.Boolean({ description: 'Whether the calculated price belongs to a price list.' }),
    ),
    is_calculated_price_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether the calculated price is tax inclusive.' }),
    ),
    calculated_amount: Type.Number({
      description:
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
    }),
    calculated_amount_with_tax: Type.Optional(
      Type.Number({ description: "The calculated price's amount with taxes applied." }),
    ),
    calculated_amount_without_tax: Type.Optional(
      Type.Number({ description: "The calculated price's amount without taxes applied." }),
    ),
    is_original_price_price_list: Type.Optional(
      Type.Boolean({ description: 'Whether the original price belongs to a price list.' }),
    ),
    is_original_price_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether the original price is tax inclusive.' }),
    ),
    original_amount: Type.Number({
      description:
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
    }),
    currency_code: Type.String({
      description: "The calculated price's currency code.",
      examples: ['usd'],
    }),
    calculated_price: Type.Optional(
      Type.Object({}, { description: "The calculated price's details." }),
    ),
    original_price: Type.Optional(
      Type.Object({}, { description: "The original price's details." }),
    ),
    original_amount_with_tax: Type.Number({
      description: 'The amount of the original price with taxes applied.',
    }),
    original_amount_without_tax: Type.Number({
      description: 'The amount of the original price without taxes.',
    }),
  },
  { ref: 'BaseCalculatedPriceSet', description: "The calculated price's details." },
)

export type BaseCalculatedPriceSet = Static<typeof BaseCalculatedPriceSetSchema>

export const AdminInventoryLevelSchema = Type.Object(
  {
    id: Type.String({ description: "The location level's ID." }),
    created_at: Type.String({
      format: 'date-time',
      description: "The location level's created at.",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: "The location level's updated at.",
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: "The location level's deleted at.",
    }),
    inventory_item_id: Type.String({ description: "The location level's inventory item id." }),
    location_id: Type.String({ description: "The location level's location id." }),
    stocked_quantity: Type.Number({ description: "The location level's stocked quantity." }),
    reserved_quantity: Type.Number({ description: "The location level's reserved quantity." }),
    incoming_quantity: Type.Number({ description: "The location level's incoming quantity." }),
    metadata: Type.Object(
      {},
      {
        description: "The location level's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    inventory_item: Type.Optional(Type.Object({})),
    available_quantity: Type.Number({ description: "The location level's available quantity." }),
  },
  { ref: 'AdminInventoryLevel', description: "The location level's location levels." },
)

export type AdminInventoryLevel = Static<typeof AdminInventoryLevelSchema>

export const AdminInventoryItemSchema = Type.Object(
  {
    id: Type.String({ description: "The inventory item's ID." }),
    sku: Type.Optional(Type.String({ description: "The inventory item's sku." })),
    origin_country: Type.Optional(
      Type.String({ description: "The inventory item's origin country." }),
    ),
    hs_code: Type.Optional(Type.String({ description: "The inventory item's HS code." })),
    requires_shipping: Type.Boolean({
      description: 'Whether the inventory item requires shipping.',
    }),
    mid_code: Type.Optional(Type.String({ description: "The inventory item's MID code." })),
    material: Type.Optional(Type.String({ description: "The inventory item's material." })),
    weight: Type.Optional(Type.Number({ description: "The inventory item's weight." })),
    length: Type.Optional(Type.Number({ description: "The inventory item's length." })),
    height: Type.Optional(Type.Number({ description: "The inventory item's height." })),
    width: Type.Optional(Type.Number({ description: "The inventory item's width." })),
    title: Type.Optional(Type.String({ description: "The inventory item's title." })),
    description: Type.Optional(Type.String({ description: "The inventory item's description." })),
    thumbnail: Type.Optional(
      Type.String({ description: 'The thumbnail URL of the inventory item.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Custom key-value pairs, used to store additional information about the inventory item.',
        },
      ),
    ),
    location_levels: Type.Optional(
      Type.Array(AdminInventoryLevelSchema, {
        description: "The inventory item's location levels.",
      }),
    ),
    stocked_quantity: Type.Number({ description: "The inventory item's stocked quantity." }),
    reserved_quantity: Type.Number({ description: "The inventory item's reserved quantity." }),
    unit_of_measure: Type.Optional(
      Type.String({ description: "The inventory's unit of measure.", examples: ['kg'] }),
    ),
  },
  { ref: 'AdminInventoryItem', description: "The inventory item's details." },
)

export type AdminInventoryItem = Static<typeof AdminInventoryItemSchema>

export const AdminProductVariantInventoryItemLinkSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the association.' }),
    variant_id: Type.String({ description: "The associated product variant's ID." }),
    variant: Type.Optional(Type.Object({})),
    inventory_item_id: Type.String({ description: "The associated inventory item's ID." }),
    inventory: Type.Optional(AdminInventoryItemSchema),
    required_quantity: Type.Optional(
      Type.Number({ description: "The inventory item's required quantity." }),
    ),
  },
  {
    ref: 'AdminProductVariantInventoryItemLink',
    description: 'An association between a product variant and an inventory item.',
  },
)

export type AdminProductVariantInventoryItemLink = Static<
  typeof AdminProductVariantInventoryItemLinkSchema
>

export const BaseProductImageSchema = Type.Object(
  {
    id: Type.String({ description: "The image's ID." }),
    url: Type.String({ description: "The image's URL." }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The image's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    rank: Type.Number({ description: "The image's rank among its sibling images." }),
  },
  { ref: 'BaseProductImage', description: "The image's details." },
)

export type BaseProductImage = Static<typeof BaseProductImageSchema>

export const AdminTranslationSchema = Type.Object(
  {
    id: Type.String({ description: "The translation's ID." }),
    reference_id: Type.String({
      description:
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      examples: ['prod_123'],
    }),
    reference: Type.String({
      description: 'The resource that the translation belongs to.',
      examples: ['product'],
    }),
    locale_code: Type.String({
      description: "The translation's locale code in BCP 47 format.",
      examples: ['fr-FR'],
    }),
    translations: Type.Object(
      {},
      {
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date that the translation was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date that the translation was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date that the translation was deleted.',
    }),
  },
  { ref: 'AdminTranslation', description: "The translation's details." },
)

export type AdminTranslation = Static<typeof AdminTranslationSchema>

export const AdminProductVariantSchema = Type.Object(
  {
    prices: Type.Array(AdminPriceSchema, { description: "The variant's prices." }),
    id: Type.String({ description: "The variant's ID." }),
    title: Type.String({ description: "The variant's title." }),
    sku: Type.String({ description: "The variant's SKU." }),
    barcode: Type.String({ description: "The variant's barcode." }),
    ean: Type.String({ description: "The variant's EAN code." }),
    upc: Type.String({ description: "The variant's UPC." }),
    allow_backorder: Type.Boolean({
      description: "Whether the variant can be ordered even if it's out of stock.",
    }),
    manage_inventory: Type.Boolean({
      description:
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
    }),
    inventory_quantity: Type.Optional(
      Type.Number({
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      }),
    ),
    hs_code: Type.String({ description: "The variant's HS code." }),
    origin_country: Type.String({ description: "The variant's origin country." }),
    mid_code: Type.String({ description: "The variant's MID code." }),
    material: Type.String({ description: "The variant's material." }),
    weight: Type.Number({ description: "The variant's weight." }),
    length: Type.Number({ description: "The variant's length." }),
    height: Type.Number({ description: "The variant's height." }),
    width: Type.Number({ description: "The variant's width." }),
    variant_rank: Type.Optional(
      Type.Number({ description: "The variant's rank among its sibling variants." }),
    ),
    options: Type.Array(AdminProductOptionValueSchema, {
      description: "The variant's option values.",
    }),
    product: Type.Optional(Type.Object({})),
    product_id: Type.Optional(
      Type.String({ description: 'The ID of the product that the variant belongs to.' }),
    ),
    calculated_price: Type.Optional(BaseCalculatedPriceSetSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was deleted.',
    }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The variant's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    inventory_items: Type.Optional(
      Type.Array(AdminProductVariantInventoryItemLinkSchema, {
        description: "The variant's inventory items.",
      }),
    ),
    images: Type.Optional(
      Type.Array(BaseProductImageSchema, { description: "The variant's images." }),
    ),
    thumbnail: Type.String({ description: "The variant's thumbnail." }),
    translations: Type.Optional(
      Type.Array(AdminTranslationSchema, { description: "The variant's translations." }),
    ),
  },
  { ref: 'AdminProductVariant', description: "The product variant's details." },
)

export type AdminProductVariant = Static<typeof AdminProductVariantSchema>

export const BaseCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The collection's ID." }),
    title: Type.String({ description: "The collection's title." }),
    handle: Type.String({ description: "The collection's handle." }),
    created_at: Type.String({
      format: 'date-time',
      description: "The collection's creation date.",
    }),
    updated_at: Type.String({ format: 'date-time', description: "The collection's update date." }),
    deleted_at: Type.String({
      format: 'date-time',
      description: "The collection's deletion date.",
    }),
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: "The collection's products." }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The collection's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The collection's external ID used to link it with external systems.",
      }),
    ),
  },
  { ref: 'BaseCollection', description: "The product collection's details." },
)

export type BaseCollection = Static<typeof BaseCollectionSchema>

export const AdminProductCategorySchema = Type.Object(
  {
    category_children: Type.Array(Type.Object({}), { description: "The category's children." }),
    parent_category: Type.Object({}),
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: "The category's products." }),
    ),
    name: Type.String({ description: "The category's name." }),
    description: Type.String({ description: "The category's description." }),
    id: Type.String({ description: "The category's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The category's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the category was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the category was updated.',
    }),
    handle: Type.String({ description: "The category's unique handle." }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the category was deleted.',
    }),
    is_active: Type.Boolean({
      description:
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
    }),
    is_internal: Type.Boolean({
      description:
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
    }),
    rank: Type.Number({ description: "The category's rank among sibling categories." }),
    parent_category_id: Type.String({ description: "The ID of the category's parent." }),
  },
  { ref: 'AdminProductCategory', description: "The product category's details." },
)

export type AdminProductCategory = Static<typeof AdminProductCategorySchema>

export const BaseProductCategorySchema = Type.Object(
  {
    category_children: Type.Array(AdminProductCategorySchema, {
      description: "The category's children.",
    }),
    parent_category: AdminProductCategorySchema,
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: "The category's products." }),
    ),
    name: Type.String({ description: "The category's name." }),
    description: Type.String({ description: "The category's description." }),
    id: Type.String({ description: "The category's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The category's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the category was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the category was updated.',
    }),
    handle: Type.String({ description: "The category's unique handle." }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the category was deleted.',
    }),
    is_active: Type.Boolean({
      description:
        "Whether the category is active. If disabled, the category isn't shown in the storefront.",
    }),
    is_internal: Type.Boolean({
      description:
        'Whether the category is internal. If enabled, the category is only seen by admin users.',
    }),
    rank: Type.Number({ description: "The category's rank among sibling categories." }),
    parent_category_id: Type.String({ description: "The ID of the category's parent." }),
  },
  { ref: 'BaseProductCategory', description: "The product category's details." },
)

export type BaseProductCategory = Static<typeof BaseProductCategorySchema>

export const BaseProductTypeSchema = Type.Object(
  {
    id: Type.String({ description: "The type's ID." }),
    value: Type.String({ description: "The type's value." }),
    created_at: Type.String({ format: 'date-time', description: 'The date the type was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the type was updated.' }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the type was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The type's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: "The type's external ID used to link it with external systems." }),
    ),
  },
  { ref: 'BaseProductType', description: "The product type's details." },
)

export type BaseProductType = Static<typeof BaseProductTypeSchema>

export const BaseProductTagSchema = Type.Object(
  {
    id: Type.String({ description: "The tag's ID." }),
    value: Type.String({ description: "The tag's value." }),
    created_at: Type.String({ format: 'date-time', description: 'The date the tag was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the tag was updated.' }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the tag was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tag's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: "The tag's external ID used to link it with external systems." }),
    ),
  },
  { ref: 'BaseProductTag', description: "The product tag's details." },
)

export type BaseProductTag = Static<typeof BaseProductTagSchema>

export const BaseProductOptionValueSchema = Type.Object(
  {
    id: Type.String({ description: "The value's ID." }),
    value: Type.String({ description: 'The value.' }),
    option: Type.Optional(Type.Object({})),
    option_id: Type.Optional(
      Type.String({ description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The value's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was deleted.' }),
    ),
    rank: Type.Optional(
      Type.Number({ description: 'The rank of the value among other option values.' }),
    ),
  },
  { ref: 'BaseProductOptionValue', description: "The product option value's details." },
)

export type BaseProductOptionValue = Static<typeof BaseProductOptionValueSchema>

export const BaseProductOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The product option's ID." }),
    title: Type.String({ description: "The product option's title." }),
    values: Type.Optional(
      Type.Array(BaseProductOptionValueSchema, { description: "The product option's values." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product option's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was deleted.' }),
    ),
    is_exclusive: Type.Boolean({ description: 'Whether the option is exclusive to a product.' }),
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The products that use the option.' }),
    ),
  },
  { ref: 'BaseProductOption', description: "The product option's details." },
)

export type BaseProductOption = Static<typeof BaseProductOptionSchema>

export const BaseProductSchema = Type.Object(
  {
    collection: Type.Optional(BaseCollectionSchema),
    categories: Type.Optional(
      Type.Array(BaseProductCategorySchema, { description: "The product's categories." }),
    ),
    variants: Type.Array(Type.Object({}), { description: "The product's variants." }),
    type: Type.Optional(BaseProductTypeSchema),
    tags: Type.Optional(Type.Array(BaseProductTagSchema, { description: "The product's tags." })),
    length: Type.Number({ description: "The product's length." }),
    title: Type.String({ description: "The product's title." }),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('proposed'),
        Type.Literal('published'),
        Type.Literal('rejected'),
      ],
      { description: "The product's status." },
    ),
    options: Type.Array(BaseProductOptionSchema, { description: "The product's options." }),
    description: Type.String({ description: "The product's description." }),
    id: Type.String({ description: "The product's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the product was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the product was updated.',
    }),
    handle: Type.String({ description: "The product's unique handle." }),
    subtitle: Type.String({ description: "The product's subtitle." }),
    is_giftcard: Type.Boolean({ description: 'Whether the product is a gift card.' }),
    thumbnail: Type.String({ description: "The product's thumbnail." }),
    width: Type.Number({ description: "The product's width." }),
    weight: Type.Number({ description: "The product's weight." }),
    height: Type.Number({ description: "The product's height." }),
    origin_country: Type.String({ description: "The product's origin country." }),
    hs_code: Type.String({ description: "The product's HS code." }),
    mid_code: Type.String({ description: "The product's MID code." }),
    material: Type.String({ description: "The product's material." }),
    collection_id: Type.String({
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: Type.String({ description: "The ID of the product's type." }),
    images: Type.Array(BaseProductImageSchema, { description: "The product's images." }),
    discountable: Type.Boolean({ description: 'Whether discounts can be applied on the product.' }),
    external_id: Type.String({
      description: 'The ID of a product in an external system, such as an ERP or CMS.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the product was deleted.',
    }),
  },
  { ref: 'BaseProduct', description: "The product's details." },
)

export type BaseProduct = Static<typeof BaseProductSchema>

export const AdminCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The collection's ID." }),
    title: Type.String({ description: "The collection's title." }),
    handle: Type.String({ description: "The collection's handle." }),
    created_at: Type.String({
      format: 'date-time',
      description: "The collection's creation date.",
    }),
    updated_at: Type.String({ format: 'date-time', description: "The collection's update date." }),
    deleted_at: Type.String({
      format: 'date-time',
      description: "The collection's deletion date.",
    }),
    products: Type.Optional(
      Type.Array(BaseProductSchema, { description: "The collection's products." }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The collection's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    translations: Type.Optional(
      Type.Array(AdminTranslationSchema, { description: "The collection's translations." }),
    ),
    external_id: Type.Optional(
      Type.String({
        description:
          "The collection's external ID, which can be used to link the collection to an external system or database.",
      }),
    ),
  },
  { ref: 'AdminCollection', description: "The product collection's details." },
)

export type AdminCollection = Static<typeof AdminCollectionSchema>

export const AdminProductTypeSchema = Type.Object(
  {
    id: Type.String({ description: "The type's ID." }),
    value: Type.String({ description: "The type's value." }),
    created_at: Type.String({ format: 'date-time', description: 'The date the type was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the type was updated.' }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the type was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The type's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    translations: Type.Optional(
      Type.Array(AdminTranslationSchema, { description: "The type's translations." }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The type's external ID used for integration with third-party systems.",
      }),
    ),
  },
  { ref: 'AdminProductType', description: "The product type's details." },
)

export type AdminProductType = Static<typeof AdminProductTypeSchema>

export const AdminProductTagSchema = Type.Object(
  {
    id: Type.String({ description: "The tag's ID." }),
    value: Type.String({ description: "The tag's value." }),
    created_at: Type.String({ format: 'date-time', description: 'The date the tag was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the tag was updated.' }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the tag was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tag's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    translations: Type.Optional(
      Type.Array(AdminTranslationSchema, { description: "The tag's translations." }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The tag's external ID used for integration with third-party systems.",
      }),
    ),
  },
  { ref: 'AdminProductTag', description: "The product tag's details." },
)

export type AdminProductTag = Static<typeof AdminProductTagSchema>

export const AdminProductImageSchema = Type.Object(
  {
    id: Type.String({ description: "The image's ID." }),
    url: Type.String({ description: "The image's URL." }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The image's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    rank: Type.Number({ description: "The image's rank among sibling images." }),
    product: Type.Optional(Type.Object({})),
    variants: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The variants associated with the image.' }),
    ),
  },
  { ref: 'AdminProductImage', description: "The image's details." },
)

export type AdminProductImage = Static<typeof AdminProductImageSchema>

export const AdminShippingProfileSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping profile's ID." }),
    name: Type.String({ description: "The shipping profile's name." }),
    type: Type.String({ description: "The shipping profile's type." }),
    metadata: Type.Object(
      {},
      {
        description: "The shipping profile's metadata, holds custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping profile was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping profile was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping profile was deleted.',
    }),
  },
  { ref: 'AdminShippingProfile', description: "The shipping profile's details.." },
)

export type AdminShippingProfile = Static<typeof AdminShippingProfileSchema>

export const AdminProductSchema = Type.Object(
  {
    collection: Type.Optional(AdminCollectionSchema),
    categories: Type.Optional(
      Type.Array(AdminProductCategorySchema, { description: "The product's categories." }),
    ),
    sales_channels: Type.Optional(
      Type.Array(AdminSalesChannelSchema, {
        description: 'The sales channels that the product is available in.',
      }),
    ),
    variants: Type.Array(AdminProductVariantSchema, { description: "The product's variants." }),
    type: AdminProductTypeSchema,
    tags: Type.Optional(Type.Array(AdminProductTagSchema, { description: "The product's tags." })),
    length: Type.Number({ description: "The product's length." }),
    title: Type.String({ description: "The product's title." }),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('proposed'),
        Type.Literal('published'),
        Type.Literal('rejected'),
      ],
      { description: "The product's status." },
    ),
    options: Type.Array(AdminProductOptionSchema, { description: "The product's options." }),
    description: Type.String({ description: "The product's description." }),
    id: Type.String({ description: "The product's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the product was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the product was updated.',
    }),
    handle: Type.String({ description: "The product's unique handle." }),
    subtitle: Type.String({ description: "The product's subtitle." }),
    is_giftcard: Type.Boolean({ description: 'Whether the product is a gift card.' }),
    thumbnail: Type.String({ description: "The product's thumbnail." }),
    width: Type.Number({ description: "The product's width." }),
    weight: Type.Number({ description: "The product's weight." }),
    height: Type.Number({ description: "The product's height." }),
    origin_country: Type.String({ description: "The product's origin country." }),
    hs_code: Type.String({ description: "The product's HS code." }),
    mid_code: Type.String({ description: "The product's MID code." }),
    material: Type.String({ description: "The product's material." }),
    collection_id: Type.String({
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: Type.String({ description: "The ID of the product's type." }),
    images: Type.Array(AdminProductImageSchema, { description: "The product's images." }),
    discountable: Type.Boolean({ description: 'Whether discounts can be applied on the product.' }),
    external_id: Type.String({
      description: 'The ID of a product in an external system, such as an ERP or CMS.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the product was deleted.',
    }),
    shipping_profile: Type.Optional(AdminShippingProfileSchema),
    translations: Type.Optional(
      Type.Array(AdminTranslationSchema, { description: "The product's translations." }),
    ),
  },
  { ref: 'AdminProduct', description: "The product's details." },
)

export type AdminProduct = Static<typeof AdminProductSchema>

export const BaseOrderLineItemTaxLineSchema = Type.Object(
  {
    item: Type.Object({}),
    item_id: Type.String({ description: 'The ID of the associated line item.' }),
    total: Type.Number({ description: "The tax line's total including promotions." }),
    subtotal: Type.Number({ description: "The tax line's subtotal excluding promotions." }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The rate to charge.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider used to calculate the tax line.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
  },
  { ref: 'BaseOrderLineItemTaxLine', description: "The tax line's tax lines." },
)

export type BaseOrderLineItemTaxLine = Static<typeof BaseOrderLineItemTaxLineSchema>

export const BaseOrderLineItemAdjustmentSchema = Type.Object(
  {
    item: Type.Object({}),
    item_id: Type.String({ description: 'The ID of the item this adjustment applies to.' }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(
      Type.String({
        description: "The ID of the promotion that this applies on the order's item.",
      }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
  },
  { ref: 'BaseOrderLineItemAdjustment', description: "The adjustment's details." },
)

export type BaseOrderLineItemAdjustment = Static<typeof BaseOrderLineItemAdjustmentSchema>

export const AdminOrderLineItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    subtitle: Type.String({ description: "The item's subtitle." }),
    thumbnail: Type.String({ description: "The URL of the item's thumbnail." }),
    variant: Type.Optional(AdminProductVariantSchema),
    variant_id: Type.String({ description: 'The ID of the associated variant.' }),
    product: Type.Optional(AdminProductSchema),
    product_id: Type.String({ description: 'The ID of the associated product.' }),
    product_title: Type.String({ description: "The item's product title." }),
    product_description: Type.String({ description: "The item's product description." }),
    product_subtitle: Type.String({ description: "The item's product subtitle." }),
    product_type: Type.String({ description: "The item's product type." }),
    product_collection: Type.String({
      description: "The ID of the collection the item's product belongs to.",
    }),
    product_handle: Type.String({ description: "The item's product handle." }),
    variant_sku: Type.String({ description: "The item's variant SKU." }),
    variant_barcode: Type.String({ description: "The item's variant barcode." }),
    variant_title: Type.String({ description: "The item's variant title." }),
    variant_option_values: Type.Object(
      {},
      { description: "The values of the item variant's options.", examples: [{ Color: 'Blue' }] },
    ),
    requires_shipping: Type.Boolean({ description: 'Whether the item requires shipping.' }),
    is_discountable: Type.Boolean({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: Type.Boolean({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    unit_price: Type.Number({ description: "The item's unit price." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    tax_lines: Type.Optional(
      Type.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: Type.Object({}),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    metadata: Type.Object(
      {},
      {
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    original_total: Type.Number({
      description: "The item's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The total taxes of the item, excluding promotions.',
    }),
    item_total: Type.Number({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: 'The total taxes of the item, including promotions.',
    }),
    total: Type.Number({ description: "The item's total, including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's subtotal excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: 'The tax total of the item including promotions.' }),
    discount_total: Type.Number({ description: 'The total discount amount of the item.' }),
    discount_tax_total: Type.Number({
      description: 'The total taxes applied on the discounted amount.',
    }),
    refundable_total: Type.Number({
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: Type.Number({
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    product_type_id: Type.String({ description: "The ID of the associated product's type." }),
  },
  { ref: 'AdminOrderLineItem', description: "The item's details." },
)

export type AdminOrderLineItem = Static<typeof AdminOrderLineItemSchema>

export const BaseOrderShippingMethodTaxLineSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method this tax line belongs to.',
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The rate to charge.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider handling the tax calculation.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
  },
  { ref: 'BaseOrderShippingMethodTaxLine', description: "The tax line's details." },
)

export type BaseOrderShippingMethodTaxLine = Static<typeof BaseOrderShippingMethodTaxLineSchema>

export const BaseOrderShippingMethodAdjustmentSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method this adjustment applies on.',
    }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(
      Type.String({ description: 'The ID of the promotion applied by this adjustment.' }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
  },
  { ref: 'BaseOrderShippingMethodAdjustment', description: "The adjustment's adjustments." },
)

export type BaseOrderShippingMethodAdjustment = Static<
  typeof BaseOrderShippingMethodAdjustmentSchema
>

export const BaseOrderShippingDetailSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the new changes to the shipping method.' }),
    shipping_method_id: Type.String({ description: 'The ID of the shipping method.' }),
    shipping_method: Type.Object({}),
    claim_id: Type.Optional(Type.String({ description: 'The ID of the associated claim.' })),
    exchange_id: Type.Optional(Type.String({ description: 'The ID of the associated exchange.' })),
    return_id: Type.Optional(Type.String({ description: 'The ID of the associated return.' })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method change was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method change was updated.',
    }),
  },
  { ref: 'BaseOrderShippingDetail', description: 'Details of changes to a shipping method.' },
)

export type BaseOrderShippingDetail = Static<typeof BaseOrderShippingDetailSchema>

export const AdminOrderShippingMethodSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping method's ID." }),
    order_id: Type.String({ description: 'The ID of the order the shipping method belongs to.' }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    tax_lines: Type.Optional(
      Type.Array(BaseOrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseOrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    original_total: Type.Number({
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: Type.Number({
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: Type.Number({ description: 'The taxes applied on the discount amount.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
    detail: Type.Optional(BaseOrderShippingDetailSchema),
  },
  { ref: 'AdminOrderShippingMethod', description: "The shipping method's details." },
)

export type AdminOrderShippingMethod = Static<typeof AdminOrderShippingMethodSchema>

export const BaseOrderTransactionSchema = Type.Object(
  {
    id: Type.String({ description: "The transaction's ID." }),
    order_id: Type.String({ description: 'The ID of the order this transaction belongs to.' }),
    amount: Type.Number({ description: "The transaction's amount." }),
    currency_code: Type.String({
      description: "The transaction's currency code.",
      examples: ['usd'],
    }),
    reference: Type.Union([Type.Literal('capture'), Type.Literal('refund')], {
      description:
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
    }),
    reference_id: Type.String({
      description: 'The ID of the referenced record in the referenced table.',
    }),
    metadata: Type.Object(
      {},
      {
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date that the transaction was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date that the transaction was updated.',
    }),
  },
  { ref: 'BaseOrderTransaction', description: "An order transaction's details." },
)

export type BaseOrderTransaction = Static<typeof BaseOrderTransactionSchema>

export const BaseOrderSummarySchema = Type.Object(
  {
    paid_total: Type.Number({ description: 'The total amount paid.' }),
    refunded_total: Type.Number({ description: 'The total amount refunded.' }),
    pending_difference: Type.Number({
      description:
        'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
    }),
    current_order_total: Type.Number({
      description: "The order's current total, could be the total after a change in the order.",
    }),
    original_order_total: Type.Number({ description: "The order's original total." }),
    transaction_total: Type.Number({
      description: 'The total of the transactions made on the order.',
    }),
    accounting_total: Type.Number({
      description: "The order's total without the credit-line total.",
    }),
  },
  { ref: 'BaseOrderSummary', description: "The order's summary details." },
)

export type BaseOrderSummary = Static<typeof BaseOrderSummarySchema>

export const AdminRegionSchema = Type.Object(
  {
    id: Type.String({ description: "The region's ID." }),
    name: Type.String({ description: "The region's name." }),
    currency_code: Type.String({ description: "The region's currency code.", examples: ['usd'] }),
    automatic_taxes: Type.Optional(
      Type.Boolean({ description: 'Whether taxes are applied automatically during checkout.' }),
    ),
    countries: Type.Optional(
      Type.Array(AdminRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: Type.Optional(
      Type.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The region's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the region was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the region was updated.' }),
    ),
  },
  { ref: 'AdminRegion', description: "The region's details." },
)

export type AdminRegion = Static<typeof AdminRegionSchema>

export const OrderCreditLineSchema = Type.Object(
  {
    id: Type.String({ description: "The credit line's ID." }),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    order: Type.Object({}),
    reference: Type.String({
      description: 'The table that this credit line references. For example, `payment_collection`.',
    }),
    reference_id: Type.String({
      description: 'The ID of the record in the referenced table. For example, `paycol_123`.',
    }),
    metadata: Type.Object(
      {},
      {
        description: "The credit line's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the credit line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the credit line was updated.',
    }),
    amount: Type.Number({ description: "The credit line's amount." }),
  },
  { ref: 'OrderCreditLine', description: "The credit line's details." },
)

export type OrderCreditLine = Static<typeof OrderCreditLineSchema>

export const AdminOrderSchema = Type.Object(
  {
    payment_collections: Type.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    fulfillments: Type.Optional(
      Type.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    sales_channel: Type.Optional(AdminSalesChannelSchema),
    customer: Type.Optional(AdminCustomerSchema),
    shipping_address: Type.Optional(AdminOrderAddressSchema),
    billing_address: Type.Optional(AdminOrderAddressSchema),
    id: Type.String({ description: "The order's ID." }),
    version: Type.Number({ description: "The order's version." }),
    region_id: Type.String({ description: 'The ID of the region associated with the order.' }),
    customer_id: Type.String({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel the order is placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: Type.String({ description: "The order's currency code." }),
    display_id: Type.Optional(Type.Number({ description: "The order's display ID." })),
    items: Type.Array(AdminOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: Type.Array(AdminOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The order's payment status." },
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The order's fulfillment status." },
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: Type.Number({
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: Type.Number({
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: Type.Number({
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The order's tax total, excluding promotions.",
    }),
    total: Type.Number({ description: "The order's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: "The order's tax total including promotions." }),
    discount_total: Type.Number({ description: "The order's discount or promotions total." }),
    discount_tax_total: Type.Number({
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The tax total of the order's gift card." }),
    shipping_total: Type.Number({
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: Type.Number({ description: "The tax total of the order's shipping." }),
    original_shipping_total: Type.Number({
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    status: Type.String({ description: "The order's status." }),
    region: Type.Optional(AdminRegionSchema),
    credit_lines: Type.Optional(
      Type.Array(OrderCreditLineSchema, { description: "The order's credit lines." }),
    ),
    credit_line_total: Type.Number({ description: "The order's credit line total." }),
    item_discount_total: Type.Number({
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: Type.Number({
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  { ref: 'AdminOrder', description: "The order's details." },
)

export type AdminOrder = Static<typeof AdminOrderSchema>

export const AdminAuthorizeOrderPaymentSessionResponseSchema = Type.Object(
  {
    order: AdminOrderSchema,
    is_authorized: Type.Boolean({
      description: 'Whether the payment session was successfully authorized.',
    }),
  },
  {
    ref: 'AdminAuthorizeOrderPaymentSessionResponse',
    description: 'The details of the response after authorizing a payment session for an order.',
  },
)

export type AdminAuthorizeOrderPaymentSessionResponse = Static<
  typeof AdminAuthorizeOrderPaymentSessionResponseSchema
>

export const AdminBatchCreateInventoryItemLocationLevelsSchema = Type.Object(
  {
    location_id: Type.String({ description: 'The ID of the associated location.' }),
    stocked_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's stocked quantity." }),
    ),
    incoming_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's incoming quantity." }),
    ),
  },
  {
    ref: 'AdminBatchCreateInventoryItemLocationLevels',
    description: "The inventory level's details.",
  },
)

export type AdminBatchCreateInventoryItemLocationLevels = Static<
  typeof AdminBatchCreateInventoryItemLocationLevelsSchema
>

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = Type.Object(
  {
    location_id: Type.String({ description: 'The ID of the associated stock location.' }),
    inventory_item_id: Type.String({ description: 'The ID of the associated inventory item.' }),
    stocked_quantity: Type.Optional(Type.Number({ description: 'The stocked quantity.' })),
    incoming_quantity: Type.Optional(
      Type.Number({ description: 'The incoming quantity to be added to stock.' }),
    ),
  },
  {
    ref: 'AdminBatchCreateInventoryItemsLocationLevels',
    description: 'The details of an inventory level to create.',
  },
)

export type AdminBatchCreateInventoryItemsLocationLevels = Static<
  typeof AdminBatchCreateInventoryItemsLocationLevelsSchema
>

export const AdminBatchCreateVariantInventoryItemSchema = Type.Object(
  {
    required_quantity: Type.Number({
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
    inventory_item_id: Type.String({
      description: 'The ID of the inventory item to associate the variant with.',
    }),
    variant_id: Type.String({ description: 'The ID of the variant.' }),
  },
  {
    ref: 'AdminBatchCreateVariantInventoryItem',
    description: 'The associations to create between a product variant and an inventory item.',
  },
)

export type AdminBatchCreateVariantInventoryItem = Static<
  typeof AdminBatchCreateVariantInventoryItemSchema
>

export const AdminBatchDeleteVariantInventoryItemSchema = Type.Object(
  {
    inventory_item_id: Type.String({
      description: 'The ID of the inventory item associated with the variant.',
    }),
    variant_id: Type.String({ description: 'The ID of the variant.' }),
  },
  {
    ref: 'AdminBatchDeleteVariantInventoryItem',
    description: "Delete a product variant's association with an inventory item.",
  },
)

export type AdminBatchDeleteVariantInventoryItem = Static<
  typeof AdminBatchDeleteVariantInventoryItemSchema
>

export const AdminBatchImageVariantRequestSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the variant to add.' }), {
        description: 'The IDs of product variants to add the image to.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the variant to remove.' }), {
        description: 'The IDs of product variants to remove the image from.',
      }),
    ),
  },
  {
    ref: 'AdminBatchImageVariantRequest',
    description: 'Details of the associations between variants and a product image to manage.',
  },
)

export type AdminBatchImageVariantRequest = Static<typeof AdminBatchImageVariantRequestSchema>

export const AdminBatchImageVariantResponseSchema = Type.Object(
  {
    added: Type.Array(Type.String({ description: 'The ID of the variant added.' }), {
      description: 'The IDs of product variants added the image to.',
    }),
    removed: Type.Array(Type.String({ description: 'The ID of the variant removed.' }), {
      description: 'The IDs of product variants removed the image from.',
    }),
  },
  {
    ref: 'AdminBatchImageVariantResponse',
    description: 'Result of managing the associations between variants and a product image.',
  },
)

export type AdminBatchImageVariantResponse = Static<typeof AdminBatchImageVariantResponseSchema>

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = Type.Object(
  {
    stocked_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's stocked quantity." }),
    ),
    incoming_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's incoming quantity." }),
    ),
    location_id: Type.String({ description: "The associated stock location's ID." }),
    id: Type.Optional(Type.String({ description: 'The ID of the location level.' })),
  },
  {
    ref: 'AdminBatchUpdateInventoryItemLocationLevels',
    description: "The inventory level's details.",
  },
)

export type AdminBatchUpdateInventoryItemLocationLevels = Static<
  typeof AdminBatchUpdateInventoryItemLocationLevelsSchema
>

export const AdminBatchInventoryItemLocationLevelsSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminBatchCreateInventoryItemLocationLevelsSchema, {
        description: 'The inventory levels to create.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminBatchUpdateInventoryItemLocationLevelsSchema, {
        description: 'The inventory levels to update.',
      }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the inventory level to delete.' }), {
        description: 'The inventory levels to delete.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      }),
    ),
  },
  {
    ref: 'AdminBatchInventoryItemLocationLevels',
    description: 'The inventory levels to create, update, or delete.',
  },
)

export type AdminBatchInventoryItemLocationLevels = Static<
  typeof AdminBatchInventoryItemLocationLevelsSchema
>

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = Type.Object(
  {
    location_id: Type.String({ description: 'The ID of the associated stock location.' }),
    inventory_item_id: Type.String({ description: 'The ID of the associated inventory item.' }),
    stocked_quantity: Type.Optional(Type.Number({ description: 'The stocked quantity.' })),
    incoming_quantity: Type.Optional(
      Type.Number({ description: 'The incoming quantity to be added to stock.' }),
    ),
    id: Type.Optional(Type.String({ description: "The update's ID." })),
  },
  {
    ref: 'AdminBatchUpdateInventoryItemsLocationLevels',
    description: 'The details of an inventory level to update.',
  },
)

export type AdminBatchUpdateInventoryItemsLocationLevels = Static<
  typeof AdminBatchUpdateInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminBatchCreateInventoryItemsLocationLevelsSchema, {
        description: 'The inventory levels to create.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminBatchUpdateInventoryItemsLocationLevelsSchema, {
        description: 'The inventory levels to update.',
      }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the inventory level to delete.' }), {
        description: 'The IDs of the inventory levels to delete.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      }),
    ),
  },
  { ref: 'AdminBatchInventoryItemsLocationLevels', description: 'The inventory levels to manage.' },
)

export type AdminBatchInventoryItemsLocationLevels = Static<
  typeof AdminBatchInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Array(AdminInventoryLevelSchema, { description: 'The created inventory levels.' }),
    ),
    updated: Type.Optional(
      Type.Array(AdminInventoryLevelSchema, { description: 'The updated inventory levels.' }),
    ),
    deleted: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of a deleted inventory level.' }), {
        description: 'The IDs of deleted inventory levels.',
      }),
    ),
  },
  {
    ref: 'AdminBatchInventoryItemsLocationLevelsResponse',
    description: 'The result of managing inventory levels.',
  },
)

export type AdminBatchInventoryItemsLocationLevelsResponse = Static<
  typeof AdminBatchInventoryItemsLocationLevelsResponseSchema
>

export const AdminBatchLinkSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String({ description: "The entity's ID." }), {
        description: 'The IDs of an entity to add to the other.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(Type.String({ description: "The entity's ID." }), {
        description: 'The IDs of an entity to remove from the other.',
      }),
    ),
  },
  {
    ref: 'AdminBatchLink',
    description: 'A batch operation to manage the associations between two entities.',
  },
)

export type AdminBatchLink = Static<typeof AdminBatchLinkSchema>

export const AdminCreateProductOptionSchema = Type.Object(
  {
    title: Type.String({ description: "The product option's title." }),
    values: Type.Array(Type.String({ description: 'An option value.', examples: ['Red'] }), {
      description: "The product option's values.",
    }),
    ranks: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
          examples: [{ Small: 1, Medium: 2, Large: 3 }],
        },
      ),
    ),
    is_exclusive: Type.Optional(
      Type.Boolean({ description: 'Whether the option is exclusive to the product.' }),
    ),
  },
  { ref: 'AdminCreateProductOption', description: "The product option's details." },
)

export type AdminCreateProductOption = Static<typeof AdminCreateProductOptionSchema>

export const AdminCreateProductVariantPriceSchema = Type.Object(
  {
    currency_code: Type.String({ description: "The price's currency code." }),
    amount: Type.Number({ description: "The price's amount." }),
    min_quantity: Type.Optional(
      Type.Number({
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      }),
    ),
    max_quantity: Type.Optional(
      Type.Number({
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      }),
    ),
    rules: Type.Optional(
      Type.Object({}, { description: "The price's rules.", examples: [{ region_id: 'reg_123' }] }),
    ),
  },
  { ref: 'AdminCreateProductVariantPrice', description: "The details of a variant's price." },
)

export type AdminCreateProductVariantPrice = Static<typeof AdminCreateProductVariantPriceSchema>

export const AdminCreateProductVariantInventoryKitSchema = Type.Object(
  {
    inventory_item_id: Type.String({ description: "The inventory item's ID." }),
    required_quantity: Type.Number({
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
  },
  {
    ref: 'AdminCreateProductVariantInventoryKit',
    description: "The details of a variant's inventory item.",
  },
)

export type AdminCreateProductVariantInventoryKit = Static<
  typeof AdminCreateProductVariantInventoryKitSchema
>

export const AdminCreateProductVariantSchema = Type.Object(
  {
    title: Type.String({ description: "The variant's title." }),
    sku: Type.Optional(Type.String({ description: "The variant's SKU." })),
    ean: Type.Optional(Type.String({ description: "The variant's EAN." })),
    upc: Type.Optional(Type.String({ description: "The variant's UPC." })),
    barcode: Type.Optional(Type.String({ description: "The variant's barcode." })),
    hs_code: Type.Optional(Type.String({ description: "The variant's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The variant's MID code." })),
    allow_backorder: Type.Optional(
      Type.Boolean({
        description: "Whether it's allowed to order this variant when it's out of stock.",
      }),
    ),
    manage_inventory: Type.Optional(
      Type.Boolean({
        description:
          "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: Type.Optional(
      Type.Number({
        description: 'The sorting order of the variant among other variants in the product.',
      }),
    ),
    weight: Type.Optional(Type.Number({ description: "The variant's weight." })),
    length: Type.Optional(Type.Number({ description: "The variant's length." })),
    height: Type.Optional(Type.Number({ description: "The variant's height." })),
    width: Type.Optional(Type.Number({ description: "The variant's width." })),
    origin_country: Type.Optional(Type.String({ description: "The variant's origin country." })),
    material: Type.Optional(Type.String({ description: "The variant's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The variant's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    prices: Type.Array(AdminCreateProductVariantPriceSchema, {
      description: "The variant's prices.",
    }),
    options: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The variant's options, where the key is an option's name, and the value is the option's value.",
          examples: [{ Color: 'Black' }],
        },
      ),
    ),
    inventory_items: Type.Optional(
      Type.Array(AdminCreateProductVariantInventoryKitSchema, {
        description: "The variant's inventory items to create.",
      }),
    ),
  },
  { ref: 'AdminCreateProductVariant', description: "The product variant's details." },
)

export type AdminCreateProductVariant = Static<typeof AdminCreateProductVariantSchema>

export const AdminCreateProductSchema = Type.Object(
  {
    title: Type.String({ description: "The product's title." }),
    subtitle: Type.Optional(Type.String({ description: "The product's subtitle." })),
    description: Type.Optional(Type.String({ description: "The product's description." })),
    is_giftcard: Type.Optional(
      Type.Boolean({ description: 'Whether the product is a gift card.' }),
    ),
    discountable: Type.Optional(
      Type.Boolean({ description: 'Whether the product is discountable.' }),
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object(
          { url: Type.String({ description: "The image's URL." }) },
          { description: "A product's image details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: Type.Optional(Type.String({ description: "The URL of the product's thumbnail." })),
    handle: Type.Optional(Type.String({ description: "The product's handle." })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('proposed'),
          Type.Literal('published'),
          Type.Literal('rejected'),
        ],
        { description: "The product's status." },
      ),
    ),
    type_id: Type.Optional(
      Type.String({ description: 'The ID of the type the product belongs to.' }),
    ),
    collection_id: Type.Optional(
      Type.String({ description: 'The ID of the collection the product belongs to.' }),
    ),
    categories: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The category's ID." }) },
          { description: "A category's details." },
        ),
        { description: 'The categories the product belongs to.' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The tag's ID." }) },
          { description: "A tag's details." },
        ),
        { description: "The product's tags." },
      ),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Union(
          [
            AdminCreateProductOptionSchema,
            Type.Object(
              {
                id: Type.String({ description: "The option's ID." }),
                value_ids: Type.Optional(
                  Type.Array(Type.String({ description: "The value's ID." }), {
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
    variants: Type.Optional(
      Type.Array(AdminCreateProductVariantSchema, { description: "The product's variants." }),
    ),
    sales_channels: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The sales channel's ID." }) },
          { description: "A sales channel's details." },
        ),
        { description: 'The sales channels the product is available in.' },
      ),
    ),
    weight: Type.Optional(Type.Number({ description: "The product's weight." })),
    length: Type.Optional(Type.Number({ description: "The product's length." })),
    height: Type.Optional(Type.Number({ description: "The product's height." })),
    width: Type.Optional(Type.Number({ description: "The product's width." })),
    hs_code: Type.Optional(Type.String({ description: "The product's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The product's MID code." })),
    origin_country: Type.Optional(Type.String({ description: "The product's origin country." })),
    material: Type.Optional(Type.String({ description: "The product's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: 'The ID of the product in an external or third-party system.' }),
    ),
    shipping_profile_id: Type.Optional(
      Type.String({ description: "The ID of the product's shipping profile." }),
    ),
  },
  { ref: 'AdminCreateProduct', description: "The product's details." },
)

export type AdminCreateProduct = Static<typeof AdminCreateProductSchema>

export const AdminUpdateProductVariantSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The product variant's title." })),
    sku: Type.Optional(Type.String({ description: "The product variant's SKU." })),
    ean: Type.Optional(Type.String({ description: "The product variant's EAN." })),
    upc: Type.Optional(Type.String({ description: "The product variant's UPC." })),
    barcode: Type.Optional(Type.String({ description: "The product variant's barcode." })),
    hs_code: Type.Optional(Type.String({ description: "The product variant's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The product variant's MID code." })),
    allow_backorder: Type.Optional(
      Type.Boolean({
        description: "Whether customers can order the variant even if it's not in stock.",
      }),
    ),
    manage_inventory: Type.Optional(
      Type.Boolean({
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: Type.Optional(
      Type.Number({ description: "The product variant's rank among its siblings." }),
    ),
    weight: Type.Optional(Type.Number({ description: "The product variant's weight." })),
    length: Type.Optional(Type.Number({ description: "The product variant's length." })),
    height: Type.Optional(Type.Number({ description: "The product variant's height." })),
    width: Type.Optional(Type.Number({ description: "The product variant's width." })),
    origin_country: Type.Optional(
      Type.String({ description: "The product variant's origin country." }),
    ),
    material: Type.Optional(Type.String({ description: "The product variant's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product variant's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    prices: Type.Optional(
      Type.Array(AdminCreateProductVariantPriceSchema, {
        description: "The product variant's prices.",
      }),
    ),
    options: Type.Optional(Type.Object({}, { description: "The product variant's options." })),
  },
  {
    ref: 'AdminUpdateProductVariant',
    description: 'The properties to update of a product variant.',
  },
)

export type AdminUpdateProductVariant = Static<typeof AdminUpdateProductVariantSchema>

export const AdminBatchUpdateProductSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The product's title." })),
    subtitle: Type.Optional(Type.String({ description: "The product's subtitle." })),
    description: Type.Optional(Type.String({ description: "The product's description." })),
    is_giftcard: Type.Optional(
      Type.Boolean({ description: 'Whether the product is a gift card.' }),
    ),
    discountable: Type.Optional(
      Type.Boolean({ description: 'Whether discounts can be applied on the product.' }),
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object(
          {
            url: Type.String({ description: "The image's URL." }),
            id: Type.Optional(Type.String({ description: "The image's ID." })),
          },
          { description: "The image's details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: Type.Optional(Type.String({ description: "The product's thumbnail URL." })),
    handle: Type.Optional(Type.String({ description: "The product's unique handle." })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('proposed'),
          Type.Literal('published'),
          Type.Literal('rejected'),
        ],
        { description: "The product's status." },
      ),
    ),
    type_id: Type.Optional(Type.String({ description: "The ID of the product's type." })),
    collection_id: Type.Optional(
      Type.String({ description: "The ID of the product's collection." }),
    ),
    categories: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The category's ID." }) },
          { description: "The product's category." },
        ),
        { description: "The product's categories." },
      ),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The tag's ID." }) },
          { description: "The product's tag." },
        ),
        { description: "The product's tags." },
      ),
    ),
    variants: Type.Optional(
      Type.Array(Type.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]), {
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      }),
    ),
    sales_channels: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The sales channel's ID." }) },
          { description: "The sales channel's details." },
        ),
        { description: 'The sales channels that the product is available in.' },
      ),
    ),
    weight: Type.Optional(Type.Number({ description: "The product's weight." })),
    length: Type.Optional(Type.Number({ description: "The product's length." })),
    height: Type.Optional(Type.Number({ description: "The product's height." })),
    width: Type.Optional(Type.Number({ description: "The product's width." })),
    hs_code: Type.Optional(Type.String({ description: "The product's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The product's MID code." })),
    origin_country: Type.Optional(Type.String({ description: "The product's origin country." })),
    material: Type.Optional(Type.String({ description: "The product's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: 'The ID of the product in an external or third-party system.' }),
    ),
    id: Type.String({ description: "The product's ID." }),
    shipping_profile_id: Type.Optional(
      Type.String({ description: "The ID of the product's shipping profile." }),
    ),
    option_ids: Type.Optional(
      Type.Array(Type.String({ description: "The product option's ID." }), {
        description: "The ID of the product's options.",
      }),
    ),
  },
  { ref: 'AdminBatchUpdateProduct', description: "The product's details." },
)

export type AdminBatchUpdateProduct = Static<typeof AdminBatchUpdateProductSchema>

export const AdminBatchProductRequestSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminCreateProductSchema, { description: 'The products to create.' }),
    ),
    update: Type.Optional(
      Type.Array(AdminBatchUpdateProductSchema, { description: 'The products to update.' }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: "A product's ID." }), {
        description: 'The products to delete.',
      }),
    ),
  },
  { ref: 'AdminBatchProductRequest', description: 'The products to create, update, or delete.' },
)

export type AdminBatchProductRequest = Static<typeof AdminBatchProductRequestSchema>

export const AdminBatchProductResponseSchema = Type.Object(
  {
    created: Type.Array(AdminProductSchema, { description: 'The created products' }),
    updated: Type.Array(AdminProductSchema, { description: 'The updated products.' }),
    deleted: Type.Object(
      {
        ids: Type.Array(Type.String({ description: 'The ID of a deleted product.' }), {
          description: 'The IDs of deleted products.',
        }),
        object: Type.Optional(
          Type.String({ description: 'The name of the deleted objects.', default: 'product' }),
        ),
        deleted: Type.Boolean({ description: 'Whether the products were deleted.' }),
      },
      { description: "The deleted products' details." },
    ),
  },
  {
    ref: 'AdminBatchProductResponse',
    description: 'The details of the products created, updated, or deleted.',
  },
)

export type AdminBatchProductResponse = Static<typeof AdminBatchProductResponseSchema>

export const AdminUpdateProductVariantPriceSchema = Type.Object(
  {
    currency_code: Type.Optional(Type.String({ description: "The price's currency code." })),
    amount: Type.Optional(Type.Number({ description: "The price's amount." })),
    min_quantity: Type.Optional(
      Type.Number({
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      }),
    ),
    max_quantity: Type.Optional(
      Type.Number({
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      }),
    ),
    rules: Type.Optional(
      Type.Object({}, { description: "The price's rules.", examples: [{ region_id: 'reg_123' }] }),
    ),
    id: Type.Optional(Type.String({ description: "The price's ID." })),
  },
  { ref: 'AdminUpdateProductVariantPrice', description: "The details of a variant's price." },
)

export type AdminUpdateProductVariantPrice = Static<typeof AdminUpdateProductVariantPriceSchema>

export const AdminBatchUpdateProductVariantSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The product variant's title." })),
    sku: Type.Optional(Type.String({ description: "The product variant's SKU." })),
    ean: Type.Optional(Type.String({ description: "The product variant's EAN." })),
    upc: Type.Optional(Type.String({ description: "The product variant's UPC." })),
    barcode: Type.Optional(Type.String({ description: "The product variant's barcode." })),
    hs_code: Type.Optional(Type.String({ description: "The product variant's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The product variant's MID code." })),
    allow_backorder: Type.Optional(
      Type.Boolean({
        description: "Whether customers can order the variant even if it's not in stock.",
      }),
    ),
    manage_inventory: Type.Optional(
      Type.Boolean({
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      }),
    ),
    variant_rank: Type.Optional(
      Type.Number({ description: "The product variant's rank among its siblings." }),
    ),
    weight: Type.Optional(Type.Number({ description: "The product variant's weight." })),
    length: Type.Optional(Type.Number({ description: "The product variant's length." })),
    height: Type.Optional(Type.Number({ description: "The product variant's height." })),
    width: Type.Optional(Type.Number({ description: "The product variant's width." })),
    origin_country: Type.Optional(
      Type.String({ description: "The product variant's origin country." }),
    ),
    material: Type.Optional(Type.String({ description: "The product variant's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product variant's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    prices: Type.Optional(
      Type.Array(AdminUpdateProductVariantPriceSchema, {
        description: "The product variant's prices.",
      }),
    ),
    options: Type.Optional(Type.Object({}, { description: "The product variant's options." })),
    id: Type.String({ description: "The update's ID." }),
    thumbnail: Type.Optional(Type.String({ description: "The variant's thumbnail." })),
  },
  {
    ref: 'AdminBatchUpdateProductVariant',
    description: 'The properties to update of a product variant.',
  },
)

export type AdminBatchUpdateProductVariant = Static<typeof AdminBatchUpdateProductVariantSchema>

export const AdminBatchProductVariantRequestSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminCreateProductVariantSchema, {
        description: 'The product variants to create.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminBatchUpdateProductVariantSchema, {
        description: 'The product variants to update.',
      }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: "A product variant's ID." }), {
        description: 'The product variants to delete.',
      }),
    ),
  },
  {
    ref: 'AdminBatchProductVariantRequest',
    description: 'The product variants to create, update, or delete.',
  },
)

export type AdminBatchProductVariantRequest = Static<typeof AdminBatchProductVariantRequestSchema>

export const AdminBatchProductVariantResponseSchema = Type.Object(
  {
    created: Type.Array(AdminProductVariantSchema, {
      description: 'The created product variants.',
    }),
    updated: Type.Array(AdminProductVariantSchema, {
      description: 'The updated product variants.',
    }),
    deleted: Type.Object(
      {
        ids: Type.Array(Type.String({ description: 'The ID of a deleted variant.' }), {
          description: 'The IDs of the deleted product variants.',
        }),
        object: Type.Optional(
          Type.String({ description: 'The name of the deleted objects.', default: 'variant' }),
        ),
        deleted: Type.Boolean({ description: 'Whether the product variants were deleted.' }),
      },
      { description: 'The details of the deleted product variants.' },
    ),
  },
  {
    ref: 'AdminBatchProductVariantResponse',
    description: 'The details of the product variants created, updated, or deleted.',
  },
)

export type AdminBatchProductVariantResponse = Static<typeof AdminBatchProductVariantResponseSchema>

export const AdminPropertyLabelSchema = Type.Object(
  {
    id: Type.String({ description: "The property label's ID." }),
    entity: Type.String({ description: 'The entity the property label belongs to.' }),
    property: Type.String({ description: 'The property the label is associated with.' }),
    label: Type.String({ description: 'The label for the property.' }),
    description: Type.Optional(Type.String({ description: "The property label's description." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the property label was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the property label was last updated.',
    }),
  },
  { ref: 'AdminPropertyLabel', description: "The property label's details." },
)

export type AdminPropertyLabel = Static<typeof AdminPropertyLabelSchema>

export const AdminBatchPropertyLabelResponseSchema = Type.Object(
  {
    created: Type.Array(AdminPropertyLabelSchema, { description: 'The created property labels.' }),
    updated: Type.Array(AdminPropertyLabelSchema, { description: 'The updated property labels.' }),
    deleted: Type.Array(
      Type.Object(
        {
          id: Type.String({ description: 'The ID of the deleted property label.' }),
          object: Type.String({ description: 'The type of the deleted object.' }),
          deleted: Type.Boolean({ description: 'Indicates if the property label was deleted.' }),
        },
        { description: 'Details of a deleted property label.' },
      ),
      { description: 'The deleted property labels.' },
    ),
  },
  {
    ref: 'AdminBatchPropertyLabelResponse',
    description: 'The response of managing property labels.',
  },
)

export type AdminBatchPropertyLabelResponse = Static<typeof AdminBatchPropertyLabelResponseSchema>

export const AdminBatchPropertyLabelsSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(
        Type.Object(
          {
            entity: Type.String({
              description: 'The name of the entity the property label belongs to.',
            }),
            property: Type.String({ description: 'The property the label is for.' }),
            label: Type.String({ description: 'The label to use for the property.' }),
            description: Type.Optional(
              Type.String({ description: 'The description of the property label.' }),
            ),
          },
          { description: 'The details of a property label to create.' },
        ),
        { description: 'The property labels to create.' },
      ),
    ),
    update: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'The ID of the property label to update.' }),
            label: Type.Optional(
              Type.String({ description: 'The updated label of the property label.' }),
            ),
            description: Type.Optional(
              Type.String({ description: 'The updated description of the property label.' }),
            ),
          },
          { description: 'The details of a property label to update.' },
        ),
        { description: 'The property labels to update.' },
      ),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the property label to delete.' }), {
        description: 'The property labels to delete.',
      }),
    ),
  },
  { ref: 'AdminBatchPropertyLabels', description: 'The property labels to manage.' },
)

export type AdminBatchPropertyLabels = Static<typeof AdminBatchPropertyLabelsSchema>

export const AdminCreateTranslationSettingsSchema = Type.Object(
  {
    entity_type: Type.String({
      description: 'The entity type to create the translation settings for.',
      examples: ['product'],
    }),
    fields: Type.Array(
      Type.String({ description: 'A field to support translations for.', examples: ['title'] }),
      { description: 'The fields to support translations for.' },
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Whether translations are active for the given entity type.' }),
    ),
  },
  { ref: 'AdminCreateTranslationSettings', description: 'The translation settings to create.' },
)

export type AdminCreateTranslationSettings = Static<typeof AdminCreateTranslationSettingsSchema>

export const AdminUpdateTranslationSettingsSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the translation settings to update.' }),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type to update the translation settings for.' }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String({ description: 'A field to update translations for.' }), {
        description: 'The fields to update translations for.',
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Whether translations are active for the given entity type.' }),
    ),
  },
  { ref: 'AdminUpdateTranslationSettings', description: 'The translation settings to update.' },
)

export type AdminUpdateTranslationSettings = Static<typeof AdminUpdateTranslationSettingsSchema>

export const AdminBatchTranslationSettingsSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminCreateTranslationSettingsSchema, {
        description: 'The translation settings to create.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminUpdateTranslationSettingsSchema, {
        description: 'The translation settings to update.',
      }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String({ description: 'The IDs of the translation settings to delete.' }), {
        description: 'The translation settings to delete.',
      }),
    ),
  },
  {
    ref: 'AdminBatchTranslationSettings',
    description: 'The translation settings to create, update, or delete in batch.',
  },
)

export type AdminBatchTranslationSettings = Static<typeof AdminBatchTranslationSettingsSchema>

export const AdminTranslationSettingsSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the translation settings.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the translation settings was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the translation settings was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the translation settings was deleted.',
    }),
    entity_type: Type.String({
      description: 'The entity type the translation settings are for.',
      examples: ['product'],
    }),
    fields: Type.Array(Type.String({ description: 'A field supported for translations.' }), {
      description: 'The fields supported for translations.',
    }),
    is_active: Type.Boolean({
      description: 'Whether translations are active for the given entity type.',
    }),
  },
  { ref: 'AdminTranslationSettings', description: 'The translation settings details.' },
)

export type AdminTranslationSettings = Static<typeof AdminTranslationSettingsSchema>

export const AdminBatchTranslationSettingsResponseSchema = Type.Object(
  {
    created: Type.Array(AdminTranslationSettingsSchema, {
      description: 'The created translation settings.',
    }),
    updated: Type.Array(AdminTranslationSettingsSchema, {
      description: 'The updated translation settings.',
    }),
    deleted: Type.Object(
      {
        ids: Type.Array(Type.String({ description: 'The ID of a deleted translation settings.' }), {
          description: 'The IDs of the deleted translation settings.',
        }),
        object: Type.String({ description: 'The type of object deleted.' }),
        deleted: Type.Boolean({ description: 'Whether the deletion was successful.' }),
      },
      { description: 'The deletion result.' },
    ),
  },
  {
    ref: 'AdminBatchTranslationSettingsResponse',
    description: 'The result of managing the translation settings in batch.',
  },
)

export type AdminBatchTranslationSettingsResponse = Static<
  typeof AdminBatchTranslationSettingsResponseSchema
>

export const AdminBatchUpdateVariantInventoryItemSchema = Type.Object(
  {
    required_quantity: Type.Number({
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
    inventory_item_id: Type.String({
      description: 'The ID of the inventory item the variant is associated with.',
    }),
    variant_id: Type.String({ description: 'The ID of the variant.' }),
  },
  {
    ref: 'AdminBatchUpdateVariantInventoryItem',
    description: "Update a product variant's association with an inventory item.",
  },
)

export type AdminBatchUpdateVariantInventoryItem = Static<
  typeof AdminBatchUpdateVariantInventoryItemSchema
>

export const AdminBatchVariantImagesRequestSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the image to add.' }), {
        description: 'The IDs of product images to add to the variant.',
      }),
    ),
    remove: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the image to remove.' }), {
        description: 'The IDs of product images to remove from the variant.',
      }),
    ),
  },
  {
    ref: 'AdminBatchVariantImagesRequest',
    description: 'Details of the associations between images and a product variant to manage.',
  },
)

export type AdminBatchVariantImagesRequest = Static<typeof AdminBatchVariantImagesRequestSchema>

export const AdminBatchVariantImagesResponseSchema = Type.Object(
  {
    added: Type.Array(Type.String({ description: 'The ID of the image added.' }), {
      description: 'The IDs of product images added to the variant.',
    }),
    removed: Type.Array(Type.String({ description: 'The ID of the image removed.' }), {
      description: 'The IDs of product images removed from the variant.',
    }),
  },
  {
    ref: 'AdminBatchVariantImagesResponse',
    description: 'Result of managing the associations between images and a product variant.',
  },
)

export type AdminBatchVariantImagesResponse = Static<typeof AdminBatchVariantImagesResponseSchema>

export const AdminBatchVariantInventoryItemsSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Array(AdminBatchCreateVariantInventoryItemSchema, {
        description: 'The associations to create between product variants and inventory items.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminBatchUpdateVariantInventoryItemSchema, {
        description: 'The product variants to update their association with inventory items.',
      }),
    ),
    delete: Type.Optional(
      Type.Array(AdminBatchDeleteVariantInventoryItemSchema, {
        description: 'The product variants to delete their association with inventory items.',
      }),
    ),
  },
  {
    ref: 'AdminBatchVariantInventoryItems',
    description: 'The product variant inventories to manage.',
  },
)

export type AdminBatchVariantInventoryItems = Static<typeof AdminBatchVariantInventoryItemsSchema>

export const AdminCampaignSchema = Type.Object(
  {
    id: Type.String({ description: "The campaign's ID." }),
    name: Type.String({ description: "The campaign's name." }),
    description: Type.String({ description: "The campaign's description." }),
    currency: Type.String({ description: "The campaign's currency." }),
    campaign_identifier: Type.String({ description: "The campaign's identifier." }),
    starts_at: Type.String({ description: 'The date and time that the campaign starts.' }),
    ends_at: Type.String({ description: 'The date and time that the campaign ends.' }),
    budget: Type.Object(
      {
        id: Type.String({ description: "The budget's ID." }),
        type: Type.Union([Type.Literal('spend'), Type.Literal('usage')], {
          description:
            "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
        }),
        currency_code: Type.String({ description: "The budget's currency code." }),
        limit: Type.Number({ description: "The budget's limit." }),
        used: Type.Number({
          description:
            "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
        }),
        attribute: Type.String({
          description: 'The cart attribute to limit the budget by.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/promotion/campaign#attribute-based-budgets',
          },
        }),
      },
      { description: "The campaign's budget." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the campaign was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the campaign was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the campaign was deleted.',
    }),
  },
  { ref: 'AdminCampaign', description: "The campaign's details." },
)

export type AdminCampaign = Static<typeof AdminCampaignSchema>

export const AdminCampaignResponseSchema = Type.Object(
  { campaign: AdminCampaignSchema },
  { ref: 'AdminCampaignResponse', description: "The campaign's details." },
)

export type AdminCampaignResponse = Static<typeof AdminCampaignResponseSchema>

export const AdminCapturePaymentSchema = Type.Object(
  { amount: Type.Optional(Type.Number({ description: 'The amount to capture.' })) },
  { ref: 'AdminCapturePayment', description: "The payment's details." },
)

export type AdminCapturePayment = Static<typeof AdminCapturePaymentSchema>

export const BaseClaimItemSchema = Type.Object(
  {
    id: Type.String({ description: "The claim item's ID." }),
    claim_id: Type.String({ description: 'The ID of the claim this item belongs to.' }),
    order_id: Type.String({ description: 'The ID of the order this item belongs to.' }),
    item_id: Type.String({ description: 'The ID of the item in the order.' }),
    quantity: Type.Number({ description: 'The quantity claimed.' }),
    reason: Type.Union(
      [
        Type.Literal('missing_item'),
        Type.Literal('wrong_item'),
        Type.Literal('production_failure'),
        Type.Literal('other'),
      ],
      { description: "The claim's reason." },
    ),
    raw_quantity: Type.Object(
      {
        value: Type.Union([
          Type.String({ description: "The raw quantity's value." }),
          Type.Number({ description: "The raw quantity's value." }),
        ]),
      },
      { description: 'The quantity claimed.' },
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the claim was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the claim was updated.' }),
    ),
    item: Type.Optional(AdminOrderLineItemSchema),
  },
  { ref: 'BaseClaimItem', description: "The claim item's details." },
)

export type BaseClaimItem = Static<typeof BaseClaimItemSchema>

export const AdminReturnItemSchema = Type.Object(
  {
    id: Type.String({ description: "The return item's ID." }),
    quantity: Type.Number({ description: "The return item's quantity." }),
    received_quantity: Type.Number({
      description:
        'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
    }),
    damaged_quantity: Type.Number({
      description:
        "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
    }),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the return reason associated with the item.' }),
    ),
    note: Type.Optional(Type.String({ description: 'A note about why the item was returned.' })),
    item_id: Type.String({ description: 'The ID of the associated order item.' }),
    return_id: Type.String({ description: 'The ID of the return this return item belongs to.' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminReturnItem', description: "The return item's details." },
)

export type AdminReturnItem = Static<typeof AdminReturnItemSchema>

export const AdminReturnSchema = Type.Object(
  {
    id: Type.String({ description: "The return's ID." }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('requested'),
          Type.Literal('received'),
          Type.Literal('partially_received'),
        ],
        { description: "The return's status." },
      ),
    ),
    refund_amount: Type.Optional(
      Type.Number({ description: 'The amount refunded by this return.' }),
    ),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    items: Type.Array(AdminReturnItemSchema, { description: "The return's items." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the return was created.',
    }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the return was canceled.',
    }),
    exchange_id: Type.Optional(Type.String({ description: "The return's exchange id." })),
    location_id: Type.Optional(Type.String({ description: "The return's location id." })),
    claim_id: Type.Optional(Type.String({ description: "The return's claim id." })),
    order_version: Type.Number({ description: "The return's order version." }),
    display_id: Type.Number({ description: "The return's display id." }),
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          "Whether the customer should receive notifications about the return's updates.",
      }),
    ),
    received_at: Type.String({ description: 'The date the return was received.' }),
    created_by: Type.String({ description: 'The ID of the user that created the return.' }),
    requested_at: Type.String({ description: 'The date the return was requested.' }),
  },
  { ref: 'AdminReturn', description: "The return's details." },
)

export type AdminReturn = Static<typeof AdminReturnSchema>

export const AdminClaimSchema = Type.Object(
  {
    id: Type.String({ description: "The claim's ID." }),
    order_id: Type.String({ description: 'The ID of the order associated with the claim.' }),
    claim_items: Type.Array(BaseClaimItemSchema, {
      description: 'The order items targetted by the claim.',
    }),
    additional_items: Type.Array(BaseClaimItemSchema, {
      description: 'The outbound or new items of the claim.',
    }),
    return: AdminReturnSchema,
    return_id: Type.Optional(Type.String({ description: 'The ID of the associated return.' })),
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether the customer should be notified about changes in the claim.',
      }),
    ),
    refund_amount: Type.Optional(Type.Number({ description: 'The amount to be refunded.' })),
    display_id: Type.Number({ description: "The claim's display ID." }),
    shipping_methods: Type.Optional(
      Type.Array(AdminOrderShippingMethodSchema, { description: "The claim's shipping methods." }),
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, {
        description: "The claim's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({ format: 'date-time', description: "The claim's creation date." }),
    updated_at: Type.String({ format: 'date-time', description: "The claim's update date." }),
    order: AdminOrderSchema,
    type: Type.Union([Type.Literal('replace'), Type.Literal('refund')], {
      description: "The claim's type.",
    }),
    order_version: Type.String({
      description: 'The version of the order when the claim is applied.',
    }),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the claim.' }),
    ),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the claim was canceled.',
    }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the claim was deleted.' }),
    ),
  },
  { ref: 'AdminClaim', description: "The claim's details." },
)

export type AdminClaim = Static<typeof AdminClaimSchema>

export const AdminClaimAddOutboundShippingSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set a custom price for the shipping method.' }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note only viewed by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminClaimAddOutboundShipping',
    description: 'The details of the shipping method used to ship outbound items.',
  },
)

export type AdminClaimAddOutboundShipping = Static<typeof AdminClaimAddOutboundShippingSchema>

export const AdminClaimDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The claim's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'claim' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the claim was deleted.' }),
  },
  { ref: 'AdminClaimDeleteResponse', description: 'The details of the deleted claim.' },
)

export type AdminClaimDeleteResponse = Static<typeof AdminClaimDeleteResponseSchema>

export const AdminClaimListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    claims: Type.Array(AdminClaimSchema, { description: 'The list of claims.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminClaimListResponse', description: 'The paginated list of claims.' },
)

export type AdminClaimListResponse = Static<typeof AdminClaimListResponseSchema>

export const OrderAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer the address belongs to.' }),
    ),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The address's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'OrderAddress', description: "The address's details." },
)

export type OrderAddress = Static<typeof OrderAddressSchema>

export const OrderLineItemTaxLineSchema = Type.Object(
  {
    item: Type.Object({}),
    item_id: Type.String({ description: 'The ID of the line item that the tax line belongs to.' }),
    total: Type.Number({ description: "The item's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The rate to charge.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider used to calculate the tax lines.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
    data: Type.Optional(Type.Object({}, { description: "The tax line's data." })),
    metadata: Type.Optional(
      Type.Object({}, { description: "The tax line's metadata, can hold custom key-value pairs." }),
    ),
  },
  { ref: 'OrderLineItemTaxLine', description: "The line item tax line's details." },
)

export type OrderLineItemTaxLine = Static<typeof OrderLineItemTaxLineSchema>

export const OrderLineItemAdjustmentSchema = Type.Object(
  {
    item: Type.Object({}),
    item_id: Type.String({ description: 'The ID of the item this adjustment is for.' }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(
      Type.String({ description: 'The ID of the promotion applied by this adjustment.' }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
    version: Type.Number({ description: "The adjustment's version." }),
  },
  { ref: 'OrderLineItemAdjustment', description: "The line item adjustment's details." },
)

export type OrderLineItemAdjustment = Static<typeof OrderLineItemAdjustmentSchema>

export const OrderItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    item_id: Type.String({ description: 'The ID of the associated line item.' }),
    item: Type.Object({}),
    quantity: Type.Number({ description: "The item's quantity." }),
    fulfilled_quantity: Type.Number({ description: "The item's fulfilled quantity." }),
    delivered_quantity: Type.Number({ description: "The item's delivered quantity." }),
    shipped_quantity: Type.Number({ description: "The item's shipped quantity." }),
    return_requested_quantity: Type.Number({
      description: "The item's quantity that's requested to be returned.",
    }),
    return_received_quantity: Type.Number({
      description: "The item's quantity that's received through a return.",
    }),
    return_dismissed_quantity: Type.Number({
      description: "The item's quantity that's returned but dismissed because it's damaged.",
    }),
    written_off_quantity: Type.Number({
      description: "The item's quantity that's removed due to an order change.",
    }),
    metadata: Type.Object(
      {},
      {
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
  },
  { ref: 'OrderItem', description: "The order item's detail." },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const OrderLineItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    subtitle: Type.Optional(Type.String({ description: "The item's subtitle." })),
    thumbnail: Type.Optional(Type.String({ description: "The item's thumbnail URL." })),
    variant_id: Type.Optional(Type.String({ description: 'The ID of the associated variant.' })),
    product_id: Type.Optional(Type.String({ description: 'The ID of the associated product.' })),
    product_title: Type.Optional(Type.String({ description: "The item's product title." })),
    product_description: Type.Optional(
      Type.String({ description: "The item's product description." }),
    ),
    product_subtitle: Type.Optional(Type.String({ description: "The item's product subtitle." })),
    product_type: Type.Optional(
      Type.String({ description: "The ID of the associated product's type." }),
    ),
    product_collection: Type.Optional(
      Type.String({ description: "The ID of the associated product's collection." }),
    ),
    product_handle: Type.Optional(Type.String({ description: "The item's product handle." })),
    variant_sku: Type.Optional(Type.String({ description: "The item's variant SKU." })),
    variant_barcode: Type.Optional(Type.String({ description: "The item's variant barcode." })),
    variant_title: Type.Optional(Type.String({ description: "The item's variant title." })),
    variant_option_values: Type.Optional(
      Type.Object(
        {},
        {
          description: "The associated variant's values for the associated product's options.",
          examples: [{ Color: 'Red' }],
        },
      ),
    ),
    requires_shipping: Type.Boolean({ description: 'Whether the item requires shipping.' }),
    is_discountable: Type.Boolean({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: Type.Boolean({ description: "Whether the item's price includes taxes." }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    unit_price: Type.Number({ description: "The item's price for a single quantity." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    tax_lines: Type.Optional(
      Type.Array(OrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: Type.Optional(
      Type.Array(OrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: OrderItemSchema,
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    original_total: Type.Number({
      description: "The item's total including taxes and promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The total taxes of the item excluding promotions.',
    }),
    item_total: Type.Number({
      description: "The item's total for a single quantity, including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description:
        "The item's total for a single quantity, excluding taxes and including promotions.",
    }),
    item_tax_total: Type.Number({
      description: 'The total taxes of a single quantity of the item, including promotions.',
    }),
    total: Type.Number({ description: "The item's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: 'The total taxes of the item, including promotions.' }),
    discount_total: Type.Number({ description: "The item's discount total." }),
    discount_tax_total: Type.Number({ description: 'The total taxes on the discounted amount.' }),
    refundable_total: Type.Number({
      description: 'The total amount of the item that can be refunded.',
    }),
    refundable_total_per_unit: Type.Number({
      description: 'The total amount that can be refunded of a single quantity of the item.',
    }),
    product_type_id: Type.Optional(
      Type.String({ description: "The ID of the associated product's type." }),
    ),
    is_giftcard: Type.Boolean({ description: 'Whether the item is a gift card.' }),
    line_item_metadata: Type.Optional(
      Type.Object({}, { description: "Custom key-value pairs on the order's line items." }),
    ),
    is_custom_price: Type.Boolean({
      description: "Indicates whether the line item's unit price is a custom price.",
    }),
  },
  { ref: 'OrderLineItem', description: "The order line item's details." },
)

export type OrderLineItem = Static<typeof OrderLineItemSchema>

export const OrderShippingMethodTaxLineSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method that this tax line is for.',
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The rate to charge.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider used to calculate taxes.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
    data: Type.Optional(Type.Object({}, { description: "The tax line's data." })),
    metadata: Type.Optional(
      Type.Object({}, { description: "The tax line's metadata. Can hold custom key-value pairs." }),
    ),
  },
  { ref: 'OrderShippingMethodTaxLine', description: "The shipping method tax line's details." },
)

export type OrderShippingMethodTaxLine = Static<typeof OrderShippingMethodTaxLineSchema>

export const OrderShippingMethodAdjustmentSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method this adjustment is for.',
    }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(
      Type.String({ description: 'The ID of the promotion this adjustment applies.' }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
    version: Type.Number({ description: "The adjustment's version." }),
  },
  {
    ref: 'OrderShippingMethodAdjustment',
    description: "The shipping method adjustment's details.",
  },
)

export type OrderShippingMethodAdjustment = Static<typeof OrderShippingMethodAdjustmentSchema>

export const OrderShippingMethodSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping method's ID." }),
    order_id: Type.String({
      description: 'The ID of the order that the shipping method belongs to.',
    }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount includes taxes.",
    }),
    shipping_option_id: Type.Optional(
      Type.String({ description: 'The ID of the shipping option this method was created from.' }),
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/order/concepts#data-property',
          },
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    tax_lines: Type.Optional(
      Type.Array(OrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: Type.Optional(
      Type.Array(OrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
    original_total: Type.Number({
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The shipping method's subtotal excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The total taxes of the shipping method excluding promotions.',
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({
      description: 'The total taxes of the shipping method, including promotions.',
    }),
    discount_total: Type.Number({ description: "The shipping method's discount total." }),
    discount_tax_total: Type.Number({ description: 'The total taxes of the discount amount.' }),
    is_custom_amount: Type.Boolean({
      description: 'Whether the shipping method price is custom amount or not.',
    }),
  },
  { ref: 'OrderShippingMethod', description: "The shipping method's details." },
)

export type OrderShippingMethod = Static<typeof OrderShippingMethodSchema>

export const OrderTransactionSchema = Type.Object(
  {
    id: Type.String({ description: "The transaction's ID." }),
    order_id: Type.String({ description: 'The ID of the order this transaction belongs to.' }),
    amount: Type.Number({ description: "The transaction's amount." }),
    currency_code: Type.String({
      description: "The transaction's currency code.",
      examples: ['usd'],
    }),
    reference: Type.Union([Type.Literal('capture'), Type.Literal('refund')], {
      description:
        'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
    }),
    reference_id: Type.String({
      description: 'The ID of the referenced record in the referenced table.',
    }),
    metadata: Type.Object(
      {},
      {
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date that the transaction was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date that the transaction was updated.',
    }),
    order: Type.Object({}),
    version: Type.Number({ description: 'The order version that the transaction belongs to.' }),
  },
  { ref: 'OrderTransaction', description: "The transaction's details." },
)

export type OrderTransaction = Static<typeof OrderTransactionSchema>

export const OrderSchema = Type.Object(
  {
    id: Type.String({ description: "The order's ID." }),
    version: Type.Number({ description: "The order's version." }),
    order_change: Type.Optional(Type.Object({})),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('requires_action'),
        Type.Literal('pending'),
        Type.Literal('completed'),
        Type.Literal('draft'),
        Type.Literal('archived'),
      ],
      { description: "The order's status." },
    ),
    region_id: Type.Optional(
      Type.String({ description: 'The ID of the region the order belongs to.' }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer that placed the order.' }),
    ),
    sales_channel_id: Type.Optional(
      Type.String({ description: 'The ID of the sales channel the order was placed in.' }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email of the customer that placed the order.',
      }),
    ),
    currency_code: Type.String({ description: "The order's currency code.", examples: ['usd'] }),
    shipping_address: Type.Optional(OrderAddressSchema),
    billing_address: Type.Optional(OrderAddressSchema),
    items: Type.Optional(Type.Array(OrderLineItemSchema, { description: "The order's items." })),
    shipping_methods: Type.Optional(
      Type.Array(OrderShippingMethodSchema, { description: "The order's shipping methods." }),
    ),
    transactions: Type.Optional(
      Type.Array(OrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: Type.Optional(
      Type.Object(
        {
          pending_difference: Type.Number({
            description: 'The remaining amount to be paid or refunded.',
          }),
          current_order_total: Type.Number({ description: "The order's current total." }),
          original_order_total: Type.Number({
            description: "The order's total before any changes.",
          }),
          transaction_total: Type.Number({
            description: 'The total of the transactions (payments and refunds) made on the order.',
          }),
          paid_total: Type.Number({ description: 'The total paid amount.' }),
          refunded_total: Type.Number({ description: 'The total refunded amount.' }),
          credit_line_total: Type.Number({ description: 'The total credit line amount.' }),
          accounting_total: Type.Number({
            description: 'The total amount for accounting purposes.',
          }),
          raw_pending_difference: Type.Object(
            {},
            { description: "The summary's raw pending difference." },
          ),
          raw_current_order_total: Type.Object(
            {},
            { description: "The summary's raw current order total." },
          ),
          raw_original_order_total: Type.Object(
            {},
            { description: "The summary's raw original order total." },
          ),
          raw_transaction_total: Type.Object(
            {},
            { description: "The summary's raw transaction total." },
          ),
          raw_paid_total: Type.Object({}, { description: "The summary's raw paid total." }),
          raw_refunded_total: Type.Object({}, { description: "The summary's raw refunded total." }),
          raw_credit_line_total: Type.Object(
            {},
            { description: "The summary's raw credit line total." },
          ),
          raw_accounting_total: Type.Object(
            {},
            { description: "The summary's raw accounting total." },
          ),
        },
        { description: "The order's summary." },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the order was canceled.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The order items' total including taxes, excluding promotions.",
    }),
    original_item_subtotal: Type.Number({
      description: "The order items' total excluding taxes, including promotions.",
    }),
    original_item_tax_total: Type.Number({
      description: 'The taxes total for order items, excluding promotions.',
    }),
    item_total: Type.Number({
      description: "The order items' total including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description: "The order items' total excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: 'The tax total of the order items including promotions.',
    }),
    original_total: Type.Number({
      description: "The order's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The tax total of the order excluding promotions.',
    }),
    total: Type.Number({ description: "The order's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The order's subtotal excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: 'The tax total of the order including promotions.' }),
    discount_subtotal: Type.Number({ description: 'The total discount excluding taxes.' }),
    discount_total: Type.Number({ description: 'The total discount including taxes.' }),
    discount_tax_total: Type.Number({ description: 'The tax total applied on the discount.' }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The order's gift card tax total." }),
    shipping_total: Type.Number({
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: Type.Number({
      description: "The total taxes of the order's shipping including taxes.",
    }),
    original_shipping_total: Type.Number({
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The total taxes of the order's shipping excluding promotions.",
    }),
    display_id: Type.Number({ description: "The order's display ID." }),
    credit_lines: Type.Optional(
      Type.Array(OrderCreditLineSchema, {
        description:
          "The order's credit lines, useful to add additional payment amounts for an order.",
      }),
    ),
    is_draft_order: Type.Optional(
      Type.Boolean({ description: 'Whether the order is a draft order.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the order was deleted.' }),
    ),
    credit_line_total: Type.Number({ description: "The order's credit line total." }),
    item_discount_total: Type.Number({
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: Type.Number({
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        examples: ['en-US'],
      }),
    ),
  },
  { ref: 'Order', description: "The order change's order." },
)

export type Order = Static<typeof OrderSchema>

export const AdminClaimOrderResponseSchema = Type.Object(
  { order: OrderSchema, claim: AdminClaimSchema },
  { ref: 'AdminClaimOrderResponse', description: "The created claim's details." },
)

export type AdminClaimOrderResponse = Static<typeof AdminClaimOrderResponseSchema>

export const BaseExchangeItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    exchange_id: Type.String({ description: 'The ID of the exchange this item belongs to.' }),
    order_id: Type.String({ description: 'The ID of the order this item belongs to.' }),
    item_id: Type.String({ description: 'The ID of the item in the order.' }),
    quantity: Type.Number({ description: "The item's quantity." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    item: Type.Optional(AdminOrderLineItemSchema),
  },
  { ref: 'BaseExchangeItem', description: "The item's details." },
)

export type BaseExchangeItem = Static<typeof BaseExchangeItemSchema>

export const BaseOrderShippingMethodSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping method's ID." }),
    order_id: Type.String({ description: 'The ID of the order the shipping method belongs to.' }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    tax_lines: Type.Optional(
      Type.Array(BaseOrderShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseOrderShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments.",
      }),
    ),
    original_total: Type.Number({
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: Type.Number({
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: Type.Number({ description: 'The taxes applied on the discount amount.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
    detail: Type.Optional(BaseOrderShippingDetailSchema),
  },
  { ref: 'BaseOrderShippingMethod', description: "The shipping method's details." },
)

export type BaseOrderShippingMethod = Static<typeof BaseOrderShippingMethodSchema>

export const BasePaymentProviderSchema = Type.Object(
  { id: Type.String({ description: "The payment provider's ID." }) },
  { ref: 'BasePaymentProvider', description: "The payment provider's details." },
)

export type BasePaymentProvider = Static<typeof BasePaymentProviderSchema>

export const BasePaymentSessionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment session's ID." }),
    amount: Type.Number({ description: "The payment session's amount." }),
    currency_code: Type.String({
      description: "The payment session's currency code.",
      examples: ['usd'],
    }),
    provider_id: Type.String({
      description: 'The ID of the payment provider processing this session.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      },
    ),
    context: Type.Optional(
      Type.Object(
        {},
        {
          description: "The context around the payment, such as the customer's details.",
          examples: [{ customer: { id: 'cus_123' } }],
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('error'),
        Type.Literal('authorized'),
        Type.Literal('canceled'),
        Type.Literal('captured'),
        Type.Literal('pending'),
        Type.Literal('requires_more'),
      ],
      { description: "The payment session's status." },
    ),
    authorized_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: Type.Optional(Type.Object({})),
    payment: Type.Optional(BasePaymentSchema),
  },
  { ref: 'BasePaymentSession', description: "The payment session's details." },
)

export type BasePaymentSession = Static<typeof BasePaymentSessionSchema>

export const BasePaymentCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment collection's ID." }),
    currency_code: Type.String({ description: "The payment collection's currency code." }),
    amount: Type.Number({ description: 'The total amount to be paid.' }),
    authorized_amount: Type.Optional(
      Type.Number({ description: "The total authorized amount of the collection's payments." }),
    ),
    captured_amount: Type.Optional(
      Type.Number({ description: "The total captured amount of the collection's payments." }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: "The total refunded amount of the collection's payments." }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was created.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was updated.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The payment collection's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: "The payment collection's status." },
    ),
    payment_providers: Type.Array(BasePaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: Type.Optional(
      Type.Array(BasePaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: Type.Optional(
      Type.Array(BasePaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { ref: 'BasePaymentCollection', description: "The payment collection's details." },
)

export type BasePaymentCollection = Static<typeof BasePaymentCollectionSchema>

export const BaseOrderFulfillmentSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment's ID." }),
    location_id: Type.String({
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: Type.String({ format: 'date-time', description: 'The date the items were packed.' }),
    shipped_at: Type.String({
      format: 'date-time',
      description: 'The date the items were shipped.',
    }),
    delivered_at: Type.String({
      format: 'date-time',
      description: 'The date the items were delivered.',
    }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the items were canceled.',
    }),
    data: Type.Object(
      {},
      {
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    metadata: Type.Object(
      {},
      {
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: Type.Boolean({ description: 'Whether the fulfillment requires shipping.' }),
    created_by: Type.String({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: Type.String({
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { ref: 'BaseOrderFulfillment', description: "The fulfillment's details." },
)

export type BaseOrderFulfillment = Static<typeof BaseOrderFulfillmentSchema>

export const BaseOrderAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer this address belongs to.' }),
    ),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'BaseOrderAddress', description: 'An order address.' },
)

export type BaseOrderAddress = Static<typeof BaseOrderAddressSchema>

export const BaseProductVariantSchema = Type.Object(
  {
    id: Type.String({ description: "The variant's ID." }),
    title: Type.String({ description: "The variant's title." }),
    sku: Type.String({ description: "The variant's SKU." }),
    barcode: Type.String({ description: "The variant's barcode." }),
    ean: Type.String({ description: "The variant's EAN code." }),
    upc: Type.String({ description: "The variant's UPC." }),
    allow_backorder: Type.Boolean({
      description: "Whether the variant can be ordered even if it's out of stock.",
    }),
    manage_inventory: Type.Boolean({
      description:
        "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
    }),
    inventory_quantity: Type.Optional(
      Type.Number({
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      }),
    ),
    hs_code: Type.String({ description: "The variant's HS code." }),
    origin_country: Type.String({ description: "The variant's origin country." }),
    mid_code: Type.String({ description: "The variant's MID code." }),
    material: Type.String({ description: "The variant's material." }),
    weight: Type.Number({ description: "The variant's weight." }),
    length: Type.Number({ description: "The variant's length." }),
    height: Type.Number({ description: "The variant's height." }),
    width: Type.Number({ description: "The variant's width." }),
    variant_rank: Type.Optional(
      Type.Number({ description: "The variant's rank among its sibling variants." }),
    ),
    options: Type.Array(BaseProductOptionValueSchema, {
      description: "The variant's option values.",
    }),
    product: Type.Optional(BaseProductSchema),
    product_id: Type.Optional(
      Type.String({ description: 'The ID of the product that the variant belongs to.' }),
    ),
    calculated_price: Type.Optional(BaseCalculatedPriceSetSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was deleted.',
    }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The variant's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    thumbnail: Type.String({ description: "The variant's thumbnail." }),
    images: Type.Optional(
      Type.Array(BaseProductImageSchema, { description: "The variant's images." }),
    ),
  },
  { ref: 'BaseProductVariant', description: "The product variant's details." },
)

export type BaseProductVariant = Static<typeof BaseProductVariantSchema>

export const BaseOrderItemDetailSchema = Type.Object(
  {
    id: Type.String({ description: "the detail's ID." }),
    item_id: Type.String({ description: 'the ID of the associated line item.' }),
    item: Type.Object({}),
    quantity: Type.Number({ description: "The item's quantity." }),
    fulfilled_quantity: Type.Number({ description: "The item's fulfilled quantity." }),
    delivered_quantity: Type.Number({ description: "The item's delivered quantity." }),
    shipped_quantity: Type.Number({ description: "The item's shipped quantity." }),
    return_requested_quantity: Type.Number({
      description: "The item's quantity that's requested to be returned.",
    }),
    return_received_quantity: Type.Number({
      description:
        "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
    }),
    return_dismissed_quantity: Type.Number({
      description:
        "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
    }),
    written_off_quantity: Type.Number({
      description: "The item's quantity that's removed from the order.",
    }),
    metadata: Type.Object(
      {},
      { description: "The item's metadata, can hold custom key-value pairs." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the detail was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the detail was updated.',
    }),
  },
  { ref: 'BaseOrderItemDetail', description: "The item's detail." },
)

export type BaseOrderItemDetail = Static<typeof BaseOrderItemDetailSchema>

export const BaseOrderLineItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    subtitle: Type.String({ description: "The item's subtitle." }),
    thumbnail: Type.String({ description: "The URL of the item's thumbnail." }),
    variant: Type.Optional(BaseProductVariantSchema),
    variant_id: Type.String({ description: 'The ID of the associated variant.' }),
    product: Type.Optional(BaseProductSchema),
    product_id: Type.String({ description: 'The ID of the associated product.' }),
    product_title: Type.String({ description: "The item's product title." }),
    product_description: Type.String({ description: "The item's product description." }),
    product_subtitle: Type.String({ description: "The item's product subtitle." }),
    product_type: Type.String({ description: "The item's product type." }),
    product_collection: Type.String({
      description: "The ID of the collection the item's product belongs to.",
    }),
    product_handle: Type.String({ description: "The item's product handle." }),
    variant_sku: Type.String({ description: "The item's variant SKU." }),
    variant_barcode: Type.String({ description: "The item's variant barcode." }),
    variant_title: Type.String({ description: "The item's variant title." }),
    variant_option_values: Type.Object(
      {},
      { description: "The values of the item variant's options.", examples: [{ Color: 'Blue' }] },
    ),
    requires_shipping: Type.Boolean({ description: 'Whether the item requires shipping.' }),
    is_discountable: Type.Boolean({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: Type.Boolean({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    unit_price: Type.Number({ description: "The item's unit price." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    tax_lines: Type.Optional(
      Type.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: BaseOrderItemDetailSchema,
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    metadata: Type.Object(
      {},
      {
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    original_total: Type.Number({
      description: "The line item's original total before discounts, including taxes.",
    }),
    original_subtotal: Type.Number({
      description: "The line item's original subtotal before discounts, excluding taxes.",
    }),
    original_tax_total: Type.Number({
      description: "The line item's original tax total before discounts.",
    }),
    item_total: Type.Number({
      description: "The line item's total after discounts, including taxes.",
    }),
    item_subtotal: Type.Number({
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
    item_tax_total: Type.Number({ description: "The line item's tax total after discounts." }),
    total: Type.Number({ description: "The line item's total after discounts, including taxes." }),
    subtotal: Type.Number({
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
    tax_total: Type.Number({ description: "The line item's tax total after discounts." }),
    discount_total: Type.Number({
      description:
        'The total amount of discounts applied to the line item, including the tax portion of discounts.',
    }),
    discount_tax_total: Type.Number({
      description:
        "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
    }),
    refundable_total: Type.Number({
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: Type.Number({
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    product_type_id: Type.String({ description: "The ID of the associated product's type." }),
  },
  { ref: 'BaseOrderLineItem', description: "The item's items." },
)

export type BaseOrderLineItem = Static<typeof BaseOrderLineItemSchema>

export const BaseOrderSchema = Type.Object(
  {
    payment_collections: Type.Optional(
      Type.Array(BasePaymentCollectionSchema, { description: "The order's payment collections." }),
    ),
    fulfillments: Type.Optional(
      Type.Array(BaseOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    shipping_address: Type.Optional(BaseOrderAddressSchema),
    billing_address: Type.Optional(BaseOrderAddressSchema),
    id: Type.String({ description: "The order's ID." }),
    version: Type.Number({ description: "The order's version." }),
    region_id: Type.String({ description: 'The ID of the region associated with the order.' }),
    customer_id: Type.String({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel the order is placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: Type.String({ description: "The order's currency code." }),
    display_id: Type.Optional(Type.Number({ description: "The order's display ID." })),
    items: Type.Array(BaseOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: Type.Array(BaseOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The order's payment status." },
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The order's fulfillment status." },
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: Type.Number({
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: Type.Number({
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: Type.Number({
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: Type.Number({
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: Type.Number({
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: Type.Number({
      description:
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: Type.Number({
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: Type.Number({
      description:
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: Type.Number({
      description: "The order's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: Type.Number({
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: Type.Number({
      description:
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: Type.Number({
      description:
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
    }),
    discount_tax_total: Type.Number({
      description:
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The tax total of the order's gift card." }),
    shipping_total: Type.Number({
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: Type.Number({
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: Type.Number({
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: Type.Number({
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    status: Type.String({ description: "The order's status." }),
    credit_line_total: Type.Number({
      description:
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
    }),
    item_discount_total: Type.Number({
      description:
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
    }),
    shipping_discount_total: Type.Number({
      description:
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  { ref: 'BaseOrder', description: "The order's details." },
)

export type BaseOrder = Static<typeof BaseOrderSchema>

export const AdminExchangeSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order the exchange is created for.' }),
    return_items: Type.Array(AdminReturnItemSchema, {
      description: 'The items returned (inbound) by the exchange.',
    }),
    additional_items: Type.Array(BaseExchangeItemSchema, {
      description: 'The new items (outbound) sent by the exchange.',
    }),
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the customer notifications when the exchange is updated.',
      }),
    ),
    difference_due: Type.Optional(
      Type.Number({
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      }),
    ),
    return: Type.Optional(AdminReturnSchema),
    return_id: Type.Optional(Type.String({ description: 'The ID of the associated exchange.' })),
    id: Type.String({ description: "The exchange's ID." }),
    display_id: Type.Optional(Type.String({ description: "The exchange's display ID." })),
    shipping_methods: Type.Optional(
      Type.Array(BaseOrderShippingMethodSchema, {
        description: 'The shipping methods used to send the new (outbound) items.',
      }),
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, {
        description: "The exchange's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date that the exchange was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date that the exchange was updated.',
    }),
    order_version: Type.Optional(
      Type.String({ description: 'The version of the order once the exchange is applied.' }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the exchange.' }),
    ),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the exchange was canceled.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the exchange was deleted.',
    }),
    order: Type.Optional(BaseOrderSchema),
    allow_backorder: Type.Optional(
      Type.Boolean({
        description:
          'Whether variants that are out-of-stock can still be added as additional or outbound items.',
      }),
    ),
  },
  { ref: 'AdminExchange', description: "The exchange's details." },
)

export type AdminExchange = Static<typeof AdminExchangeSchema>

export const AdminOrderChangeActionSchema = Type.Object(
  {
    id: Type.String({ description: "The action's ID." }),
    order_change_id: Type.String({
      description: 'The ID of the order change that the action belongs to.',
    }),
    order_change: Type.Object({}),
    order_id: Type.String({ description: 'The ID of the order the associated change is for.' }),
    return_id: Type.String({ description: 'The ID of the associated return.' }),
    claim_id: Type.String({ description: 'The ID of the associated claim.' }),
    exchange_id: Type.String({ description: 'The ID of the associated exchange.' }),
    order: AdminOrderSchema,
    reference: Type.Union(
      [
        Type.Literal('claim'),
        Type.Literal('exchange'),
        Type.Literal('return'),
        Type.Literal('order_shipping_method'),
      ],
      { description: 'The name of the table this action applies on.' },
    ),
    reference_id: Type.String({ description: 'The ID of the record in the referenced table.' }),
    action: Type.Union(
      [
        Type.Literal('CANCEL_RETURN_ITEM'),
        Type.Literal('FULFILL_ITEM'),
        Type.Literal('DELIVER_ITEM'),
        Type.Literal('CANCEL_ITEM_FULFILLMENT'),
        Type.Literal('ITEM_ADD'),
        Type.Literal('ITEM_REMOVE'),
        Type.Literal('ITEM_UPDATE'),
        Type.Literal('RECEIVE_DAMAGED_RETURN_ITEM'),
        Type.Literal('RECEIVE_RETURN_ITEM'),
        Type.Literal('RETURN_ITEM'),
        Type.Literal('SHIPPING_ADD'),
        Type.Literal('SHIPPING_REMOVE'),
        Type.Literal('SHIP_ITEM'),
        Type.Literal('WRITE_OFF_ITEM'),
        Type.Literal('REINSTATE_ITEM'),
      ],
      { description: 'The applied action.' },
    ),
    details: Type.Object(
      {},
      { description: "The action's details.", examples: [{ reference_id: 123, quantity: 1 }] },
    ),
    internal_note: Type.String({ description: "A note that's viewed only by admin users." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the action was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the action was updated.',
    }),
    ordering: Type.Number({ description: "The action's order in the sequence of actions." }),
  },
  { ref: 'AdminOrderChangeAction', description: "The order change action's details." },
)

export type AdminOrderChangeAction = Static<typeof AdminOrderChangeActionSchema>

export const AdminOrderChangeSchema = Type.Object(
  {
    id: Type.String({ description: "The order change's ID." }),
    version: Type.Number({
      description:
        "The order change's version. This will be the order's version when the change is applied.",
    }),
    change_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('return'),
          Type.Literal('exchange'),
          Type.Literal('claim'),
          Type.Literal('edit'),
        ],
        { description: "The order change's type." },
      ),
    ),
    order_id: Type.String({ description: 'The ID of the order this change applies on.' }),
    return_id: Type.String({ description: 'The ID of the associated return.' }),
    exchange_id: Type.String({ description: 'The ID of the associated exchange.' }),
    claim_id: Type.String({ description: 'The ID of the associated claim.' }),
    order: AdminOrderSchema,
    return_order: AdminReturnSchema,
    exchange: AdminExchangeSchema,
    claim: AdminClaimSchema,
    actions: Type.Array(AdminOrderChangeActionSchema, {
      description: "The order change's actions.",
    }),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('requested'),
        Type.Literal('pending'),
        Type.Literal('confirmed'),
        Type.Literal('declined'),
      ],
      { description: "The order change's status." },
    ),
    requested_by: Type.String({ description: 'The ID of the user that requested the change.' }),
    requested_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was requested.',
    }),
    confirmed_by: Type.String({
      description: 'The ID of the user that confirmed the order change.',
    }),
    confirmed_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was confirmed.',
    }),
    declined_by: Type.String({ description: 'The ID of the user that declined the order change.' }),
    declined_reason: Type.String({ description: 'The reason the order change was declined.' }),
    metadata: Type.Object(
      {},
      {
        description: "The order change's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    declined_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was declined.',
    }),
    canceled_by: Type.String({ description: 'The ID of the user that canceled the order change.' }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was canceled.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was updated.',
    }),
    carry_over_promotions: Type.Optional(
      Type.Boolean({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    created_by: Type.String({ description: 'The ID of the user that created the order change.' }),
    internal_note: Type.String({ description: "The order change's internal note." }),
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      }),
    ),
  },
  { ref: 'AdminOrderChange', description: "The order change's details." },
)

export type AdminOrderChange = Static<typeof AdminOrderChangeSchema>

export const AdminOrderLinePreviewSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(AdminOrderChangeActionSchema, { description: "The item's actions." }),
    ),
    return_requested_total: Type.Number({ description: "The item's return requested total." }),
    variant: Type.Optional(AdminProductVariantSchema),
    product: Type.Optional(AdminProductSchema),
    title: Type.String({ description: "The item's title." }),
    id: Type.String({ description: "The item's ID." }),
    metadata: Type.Object(
      {},
      {
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    item_total: Type.Number({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: 'The total taxes of the item, including promotions.',
    }),
    original_total: Type.Number({
      description: "The item's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The total taxes of the item, excluding promotions.',
    }),
    total: Type.Number({ description: "The item's total, including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's subtotal excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: 'The tax total of the item including promotions.' }),
    discount_total: Type.Number({ description: 'The total discount amount of the item.' }),
    discount_tax_total: Type.Number({
      description: 'The total taxes applied on the discounted amount.',
    }),
    subtitle: Type.String({ description: "The item's subtitle." }),
    thumbnail: Type.String({ description: "The URL of the item's thumbnail." }),
    variant_id: Type.String({ description: 'The ID of the associated variant.' }),
    product_id: Type.String({ description: 'The ID of the associated product.' }),
    product_title: Type.String({ description: "The item's product title." }),
    product_description: Type.String({ description: "The item's product description." }),
    product_subtitle: Type.String({ description: "The item's product subtitle." }),
    product_type_id: Type.String({ description: "The ID of the associated product's type." }),
    product_type: Type.String({ description: "The item's product type." }),
    product_collection: Type.String({
      description: "The ID of the collection the item's product belongs to.",
    }),
    product_handle: Type.String({ description: "The item's product handle." }),
    variant_sku: Type.String({ description: "The item's variant SKU." }),
    variant_barcode: Type.String({ description: "The item's variant barcode." }),
    variant_title: Type.String({ description: "The item's variant title." }),
    variant_option_values: Type.Object(
      {},
      { description: "The values of the item variant's options.", examples: [{ Color: 'Blue' }] },
    ),
    requires_shipping: Type.Boolean({ description: 'Whether the item requires shipping.' }),
    is_discountable: Type.Boolean({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: Type.Boolean({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    unit_price: Type.Number({ description: "The item's unit price." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    tax_lines: Type.Optional(
      Type.Array(BaseOrderLineItemTaxLineSchema, { description: "The item's tax lines." }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseOrderLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    detail: BaseOrderItemDetailSchema,
    refundable_total: Type.Number({
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: Type.Number({
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
  },
  { ref: 'AdminOrderLinePreview' },
)

export type AdminOrderLinePreview = Static<typeof AdminOrderLinePreviewSchema>

export const BaseOrderChangeActionSchema = Type.Object(
  {},
  { ref: 'BaseOrderChangeAction', description: "The action's details." },
)

export type BaseOrderChangeAction = Static<typeof BaseOrderChangeActionSchema>

export const AdminOrderPreviewSchema = Type.Object(
  {
    return_requested_total: Type.Number({ description: 'The total of the requested return.' }),
    order_change: AdminOrderChangeSchema,
    items: Type.Array(AdminOrderLinePreviewSchema, { description: "The order's items." }),
    shipping_methods: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderShippingMethodSchema,
          Type.Object(
            {
              actions: Type.Optional(
                Type.Array(BaseOrderChangeActionSchema, {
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
    currency_code: Type.String({ description: "The order's currency code." }),
    version: Type.Number({ description: "The order's version when this preview is applied." }),
    id: Type.String({ description: "The order's ID." }),
    region_id: Type.String({ description: "The ID of the order's associated region." }),
    customer_id: Type.String({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel that the order was placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    display_id: Type.Optional(Type.Number({ description: "The order's display ID." })),
    shipping_address: Type.Optional(AdminOrderAddressSchema),
    billing_address: Type.Optional(AdminOrderAddressSchema),
    payment_collections: Type.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    payment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The order's payment status." },
    ),
    fulfillments: Type.Optional(
      Type.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The order's fulfillment status." },
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: Type.Number({
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: Type.Number({
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: Type.Number({
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The order's tax total, excluding promotions.",
    }),
    total: Type.Number({ description: "The order's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: "The order's tax total including promotions." }),
    discount_total: Type.Number({ description: "The order's discount or promotions total." }),
    discount_tax_total: Type.Number({
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The tax total of the order's gift card." }),
    shipping_total: Type.Number({
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: Type.Number({ description: "The tax total of the order's shipping." }),
    original_shipping_total: Type.Number({
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    customer: Type.Optional(AdminCustomerSchema),
    sales_channel: Type.Optional(AdminSalesChannelSchema),
    status: Type.String({ description: "The order's status." }),
    region: Type.Optional(AdminRegionSchema),
    credit_lines: Type.Optional(
      Type.Array(OrderCreditLineSchema, { description: "The order preview's credit lines." }),
    ),
    credit_line_total: Type.Number({ description: "The order preview's credit line total." }),
    item_discount_total: Type.Number({
      description: "The total discount amount applied on the order's items.",
    }),
    shipping_discount_total: Type.Number({
      description: "The total discount amount applied on the order's shipping.",
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  {
    ref: 'AdminOrderPreview',
    description:
      'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  },
)

export type AdminOrderPreview = Static<typeof AdminOrderPreviewSchema>

export const AdminClaimPreviewResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema },
  {
    ref: 'AdminClaimPreviewResponse',
    description:
      'The details of the claim, as well as a preview of the order when the claim is applied.',
  },
)

export type AdminClaimPreviewResponse = Static<typeof AdminClaimPreviewResponseSchema>

export const AdminClaimRequestResponseSchema = Type.Object(
  { return: AdminReturnSchema, order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema },
  {
    ref: 'AdminClaimRequestResponse',
    description:
      'The details of the claim, its return, and a preview of the order when the claim is applied.',
  },
)

export type AdminClaimRequestResponse = Static<typeof AdminClaimRequestResponseSchema>

export const AdminClaimResponseSchema = Type.Object(
  { claim: AdminClaimSchema },
  { ref: 'AdminClaimResponse', description: "The claim's details." },
)

export type AdminClaimResponse = Static<typeof AdminClaimResponseSchema>

export const AdminClaimReturnPreviewResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  {
    ref: 'AdminClaimReturnPreviewResponse',
    description:
      "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  },
)

export type AdminClaimReturnPreviewResponse = Static<typeof AdminClaimReturnPreviewResponseSchema>

export const AdminClaimUpdateInboundShippingSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: "The shipping method's custom amount." }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note only viewed by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminClaimUpdateInboundShipping',
    description: 'The details to update in the shipping method.',
  },
)

export type AdminClaimUpdateInboundShipping = Static<typeof AdminClaimUpdateInboundShippingSchema>

export const AdminClaimUpdateOutboundShippingSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: "The shipping method's custom amount." }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note only viewed by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminClaimUpdateOutboundShipping',
    description: 'The details to update in the shipping method.',
  },
)

export type AdminClaimUpdateOutboundShipping = Static<typeof AdminClaimUpdateOutboundShippingSchema>

export const AdminCollectionDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The collection's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'collection' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the collection was deleted.' }),
  },
  { ref: 'AdminCollectionDeleteResponse', description: 'The details of the deleted collection.' },
)

export type AdminCollectionDeleteResponse = Static<typeof AdminCollectionDeleteResponseSchema>

export const AdminCollectionListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned results.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    collections: Type.Array(AdminCollectionSchema, {
      description: 'The list of product collections.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminCollectionListResponse', description: 'The paginated list of product collections.' },
)

export type AdminCollectionListResponse = Static<typeof AdminCollectionListResponseSchema>

export const AdminCollectionResponseSchema = Type.Object(
  { collection: AdminCollectionSchema },
  { ref: 'AdminCollectionResponse', description: "The collection's details." },
)

export type AdminCollectionResponse = Static<typeof AdminCollectionResponseSchema>

export const RelationshipFilterConfigSchema = Type.Object(
  {
    entity: Type.String({ description: 'The entity the relationship filter is for.' }),
    value_field: Type.String({ description: "The relationship filter's value field." }),
    display_field: Type.String({ description: "The relationship filter's display field." }),
    multiple: Type.Boolean({
      description: 'Whether the relationship filter allows multiple selections.',
    }),
    endpoint: Type.String({ description: "The relationship filter's endpoint." }),
    filter_key: Type.Optional(Type.String({ description: "The relationship's filter key." })),
  },
  {
    ref: 'RelationshipFilterConfig',
    description:
      "The filter's relationship details. Only available if the filter is a relationship filter.",
  },
)

export type RelationshipFilterConfig = Static<typeof RelationshipFilterConfigSchema>

export const AdminColumnSchema = Type.Object(
  {
    id: Type.String({ description: "The column's ID." }),
    name: Type.String({ description: "The column's name. This is displayed in the view header." }),
    description: Type.Optional(Type.String({ description: "The column's description." })),
    field: Type.String({ description: "The column's field in the entity." }),
    sortable: Type.Boolean({ description: 'Whether the column is sortable.' }),
    hideable: Type.Boolean({ description: 'Whether the column is hideable.' }),
    default_visible: Type.Boolean({ description: 'Whether the column is visible by default.' }),
    data_type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('number'),
        Type.Literal('boolean'),
        Type.Literal('object'),
        Type.Literal('date'),
        Type.Literal('currency'),
        Type.Literal('enum'),
      ],
      { description: "The data type of the column's value." },
    ),
    semantic_type: Type.Optional(
      Type.String({
        description: "The column's semantic type. It can be `computed`, or other primitive types.",
      }),
    ),
    context: Type.Optional(
      Type.String({ description: "The column's context. It can be `display` or `generic`." }),
    ),
    computed: Type.Optional(
      Type.Object(
        {
          type: Type.String({ description: "The computed's type for rendering." }),
          required_fields: Type.Array(
            Type.String({ description: 'A required field in the computed column.' }),
            { description: 'The required fields in the computed column.' },
          ),
          optional_fields: Type.Array(
            Type.String({ description: 'An optional field in the computed column.' }),
            { description: 'The optional fields in the computed column.' },
          ),
        },
        {
          description:
            "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
        },
      ),
    ),
    relationship: Type.Optional(
      Type.Object(
        {
          entity: Type.String({ description: 'The related entity.' }),
          field: Type.String({ description: 'The field in the related entity.' }),
        },
        { description: 'The relationship details. Only available for relationship columns.' },
      ),
    ),
    default_order: Type.Optional(
      Type.Number({ description: "The column's sort order in the default view configuration." }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('status'),
          Type.Literal('metadata'),
          Type.Literal('identifier'),
          Type.Literal('timestamp'),
          Type.Literal('metric'),
          Type.Literal('relationship'),
        ],
        { description: "The column's category." },
      ),
    ),
    render_mode: Type.Optional(Type.String({ description: "The column's render mode." })),
    filter: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean({ description: "Whether the column's filter is enabled." }),
          operators: Type.Optional(
            Type.Array(Type.String({ description: "An operator for the column's filter." }), {
              description: "The filter's operators.",
            }),
          ),
          enumValues: Type.Optional(
            Type.Array(Type.String({ description: "An enum value for the column's filter." }), {
              description: "The filter's enum values, if the filter supports enums.",
            }),
          ),
          relationship: Type.Optional(RelationshipFilterConfigSchema),
        },
        { description: "The column's filter." },
      ),
    ),
    source: Type.Optional(
      Type.Object(
        {
          module: Type.String({ description: "The source's module." }),
          entity: Type.String({ description: "The source's entity." }),
        },
        {
          description:
            "The column's source details. Only available if the column is from a source.",
        },
      ),
    ),
    custom_label: Type.Optional(
      Type.Boolean({ description: 'Whether the column has a custom label.' }),
    ),
    label_id: Type.Optional(
      Type.String({ description: "The ID of the column's label, if it has a custom label." }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: "The column's metadata." })),
  },
  { ref: 'AdminColumn', description: 'The details of a column in a view configuration.' },
)

export type AdminColumn = Static<typeof AdminColumnSchema>

export const AdminConfirmReceiveReturnSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the customer a notification about the confirmation.',
      }),
    ),
  },
  { ref: 'AdminConfirmReceiveReturn', description: "The confirmation's details." },
)

export type AdminConfirmReceiveReturn = Static<typeof AdminConfirmReceiveReturnSchema>

export const AdminConfirmReturnRequestSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the customer a notification about the confirmation.',
      }),
    ),
  },
  { ref: 'AdminConfirmReturnRequest', description: "The confirmation's details." },
)

export type AdminConfirmReturnRequest = Static<typeof AdminConfirmReturnRequestSchema>

export const AdminCreateApiKeySchema = Type.Object(
  {
    title: Type.String({ description: "The API key's title." }),
    type: Type.Union([Type.Literal('publishable'), Type.Literal('secret')], {
      description:
        "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
    }),
  },
  { ref: 'AdminCreateApiKey', description: "The API key's details." },
)

export type AdminCreateApiKey = Static<typeof AdminCreateApiKeySchema>

export const AdminCreateShippingOptionTypeSchema = Type.Object(
  {
    label: Type.String({ description: "The type's label." }),
    description: Type.Optional(Type.String({ description: "The type's description." })),
    code: Type.String({ description: "The type's code." }),
  },
  { ref: 'AdminCreateShippingOptionType', description: "The shipping option type's details." },
)

export type AdminCreateShippingOptionType = Static<typeof AdminCreateShippingOptionTypeSchema>

export const AdminCreateShippingOptionRuleSchema = Type.Object(
  {
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('in'),
        Type.Literal('lte'),
        Type.Literal('gte'),
        Type.Literal('nin'),
      ],
      { description: 'The operator used to check whether a rule applies.' },
    ),
    attribute: Type.String({
      description: 'The name of a property or table that the rule applies to.',
      examples: ['customer_group'],
    }),
    value: Type.Union([
      Type.String({
        description: 'A value of the attribute that enables this rule.',
        examples: ['cusgroup_123'],
      }),
      Type.Array(
        Type.String({
          description: 'A value of the attribute that enables this rule.',
          examples: ['cusgroup_123'],
        }),
        { description: 'Values of the attribute that enable this rule.' },
      ),
    ]),
  },
  { ref: 'AdminCreateShippingOptionRule', description: 'The details of the shipping option rule.' },
)

export type AdminCreateShippingOptionRule = Static<typeof AdminCreateShippingOptionRuleSchema>

export const AdminCreateCalculatedShippingOptionSchema = Type.Object(
  {
    price_type: Type.Union([Type.Literal('calculated'), Type.Literal('flat')], {
      description: "The calculated shipping option's price type.",
    }),
    name: Type.String({ description: "The calculated shipping option's name." }),
    service_zone_id: Type.String({ description: 'The ID of the associated service zone.' }),
    shipping_profile_id: Type.String({ description: 'The ID of the associated shipping profile.' }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: "The calculated shipping option's data.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
        },
      ),
    ),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider handling this calculated shipping option.',
    }),
    type: Type.Optional(AdminCreateShippingOptionTypeSchema),
    type_id: Type.Optional(
      Type.String({
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(AdminCreateShippingOptionRuleSchema, {
        description: "The calculated shipping option's rules.",
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        { description: "The shipping option's metadata, can hold custom key-value pairs." },
      ),
    ),
  },
  {
    ref: 'AdminCreateCalculatedShippingOption',
    description: "The calculated shipping option's details.",
  },
)

export type AdminCreateCalculatedShippingOption = Static<
  typeof AdminCreateCalculatedShippingOptionSchema
>

export const AdminCreateClaimSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('refund'), Type.Literal('replace')], {
      description: "The claim's type.",
    }),
    order_id: Type.String({ description: 'The ID of the order the claim is created for.' }),
    description: Type.Optional(Type.String({ description: "The claim's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the associated return reason.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateClaim', description: "The claim's details." },
)

export type AdminCreateClaim = Static<typeof AdminCreateClaimSchema>

export const AdminCreateCustomerGroupSchema = Type.Object(
  {
    name: Type.String({ description: "The customer group's name." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer group's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateCustomerGroup', description: "The customer group's details." },
)

export type AdminCreateCustomerGroup = Static<typeof AdminCreateCustomerGroupSchema>

export const AdminCreateExchangeSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order this exchange is created for.' }),
    description: Type.Optional(Type.String({ description: "The exchange's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateExchange', description: "The exchange's details." },
)

export type AdminCreateExchange = Static<typeof AdminCreateExchangeSchema>

export const AdminCreateFlatRateShippingOptionSchema = Type.Object(
  {
    name: Type.String({ description: "The flat-rate shipping option's name." }),
    service_zone_id: Type.String({ description: 'The ID of the associated service zone.' }),
    shipping_profile_id: Type.String({ description: 'The ID of the associated shipping profile.' }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
        },
      ),
    ),
    price_type: Type.Union([Type.Literal('flat'), Type.Literal('calculated')], {
      description:
        "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
    }),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider handling this shipping option.',
    }),
    type: Type.Optional(AdminCreateShippingOptionTypeSchema),
    prices: Type.Array(
      Type.Union([
        Type.Object(
          {
            currency_code: Type.String({
              description: "The price's currency code.",
              examples: ['usd'],
            }),
            amount: Type.Number({ description: "The price's amount." }),
            rules: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    attribute: Type.String({ description: "The rule's attribute." }),
                    operator: Type.Union(
                      [
                        Type.Literal('gt'),
                        Type.Literal('lt'),
                        Type.Literal('eq'),
                        Type.Literal('lte'),
                        Type.Literal('gte'),
                      ],
                      { description: "The rule's operator." },
                    ),
                    value: Type.Number({ description: "The rule's value." }),
                  },
                  { description: "The rule's details." },
                ),
                { description: "The price's rules." },
              ),
            ),
          },
          { description: "The price's details." },
        ),
        Type.Object(
          {
            region_id: Type.String({ description: 'The ID of the region this price is used in.' }),
            amount: Type.Number({ description: "The price's amount." }),
            rules: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    attribute: Type.String({ description: "The rule's attribute." }),
                    operator: Type.Union(
                      [
                        Type.Literal('gt'),
                        Type.Literal('lt'),
                        Type.Literal('eq'),
                        Type.Literal('lte'),
                        Type.Literal('gte'),
                      ],
                      { description: "The rule's operator." },
                    ),
                    value: Type.Number({ description: "The rule's value." }),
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
    type_id: Type.Optional(
      Type.String({
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(AdminCreateShippingOptionRuleSchema, {
        description: "The shipping option's rules.",
      }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: "The shipping option's metadata." })),
  },
  {
    ref: 'AdminCreateFlatRateShippingOption',
    description: "The flat rate shipping option's details.",
  },
)

export type AdminCreateFlatRateShippingOption = Static<
  typeof AdminCreateFlatRateShippingOptionSchema
>

export const AdminFulfillmentDeliveryAddressSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: "The customer's first name." })),
    last_name: Type.Optional(Type.String({ description: "The customer's last name." })),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    company: Type.Optional(Type.String({ description: "The delivery address's company." })),
    address_1: Type.Optional(Type.String({ description: "The delivery address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The delivery address's second line." })),
    city: Type.Optional(Type.String({ description: "The delivery address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The delivery address's country code." }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The delivery address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The delivery address's postal code." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The delivery address's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminFulfillmentDeliveryAddress', description: 'The address to deliver the items to.' },
)

export type AdminFulfillmentDeliveryAddress = Static<typeof AdminFulfillmentDeliveryAddressSchema>

export const AdminCreateFulfillmentItemSchema = Type.Object(
  {
    title: Type.String({ description: "The item's title." }),
    sku: Type.String({ description: "The item's SKU." }),
    quantity: Type.Number({ description: 'The quantity to fulfill of the item.' }),
    barcode: Type.String({ description: "The item's barcode." }),
    line_item_id: Type.Optional(
      Type.String({ description: 'The ID of the associated line item.' }),
    ),
    inventory_item_id: Type.Optional(
      Type.String({
        description: 'The ID of the inventory item associated with the underlying variant.',
      }),
    ),
  },
  { ref: 'AdminCreateFulfillmentItem', description: 'An item to fulfill.' },
)

export type AdminCreateFulfillmentItem = Static<typeof AdminCreateFulfillmentItemSchema>

export const AdminCreateFulfillmentLabelSchema = Type.Object(
  {
    tracking_number: Type.String({ description: "The label's tracking number." }),
    tracking_url: Type.String({ description: "The label's tracking URL." }),
    label_url: Type.String({ description: "The label's URL." }),
  },
  {
    ref: 'AdminCreateFulfillmentLabel',
    description: 'Details of the fulfillment label to create.',
  },
)

export type AdminCreateFulfillmentLabel = Static<typeof AdminCreateFulfillmentLabelSchema>

export const AdminCreateFulfillmentSchema = Type.Object(
  {
    location_id: Type.String({
      description: 'The ID of the location the items are fulfilled from.',
    }),
    provider_id: Type.String({ description: 'The ID of the provider handling this fulfillment.' }),
    delivery_address: AdminFulfillmentDeliveryAddressSchema,
    items: Type.Array(AdminCreateFulfillmentItemSchema, { description: 'The items to fulfill.' }),
    labels: Type.Array(AdminCreateFulfillmentLabelSchema, {
      description: "The labels for the fulfillment's shipments.",
    }),
    order_id: Type.String({ description: 'The ID of the order this fulfillment is created for.' }),
    shipping_option_id: Type.Optional(
      Type.String({ description: 'The ID of the shipping option used in the order.' }),
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Any data useful for the fulfillment provider to handle the fulfillment.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
            description: 'Learn more about the data property.',
          },
        },
      ),
    ),
    packed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the fulfillment was packed.',
      }),
    ),
    shipped_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the fulfillment was shipped.',
      }),
    ),
    delivered_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the fulfillment was delivered.',
      }),
    ),
    canceled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the fulfillment was canceled.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The fulfillment's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateFulfillment', description: "The filfillment's details." },
)

export type AdminCreateFulfillment = Static<typeof AdminCreateFulfillmentSchema>

export const AdminCreateFulfillmentSetServiceZoneSchema = Type.Object(
  {
    name: Type.String({ description: "The service zone's name." }),
    geo_zones: Type.Array(
      Type.Union([
        Type.Object(
          {
            metadata: Type.Object(
              {},
              {
                description: "The geo zone's metadata.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              },
            ),
            country_code: Type.String({ description: "The geo zone's country code." }),
            type: Type.Optional(
              Type.String({ description: "The geo zone's type.", default: 'country' }),
            ),
          },
          { description: 'A country geo zone.' },
        ),
        Type.Object(
          {
            metadata: Type.Object(
              {},
              {
                description: "The geo zone's metadata.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              },
            ),
            country_code: Type.String({ description: "The geo zone's country code." }),
            type: Type.Optional(
              Type.String({ description: "The geo zone's type.", default: 'province' }),
            ),
            province_code: Type.String({
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          },
          { description: 'A province geo zone.' },
        ),
        Type.Object(
          {
            metadata: Type.Object(
              {},
              {
                description: "The geo zone's metadata.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              },
            ),
            country_code: Type.String({ description: "The geo zone's country code." }),
            type: Type.Optional(
              Type.String({ description: "The geo zone's type.", default: 'city' }),
            ),
            province_code: Type.String({
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
            city: Type.String({ description: "The geo zone's city." }),
          },
          { description: 'A city geo zone' },
        ),
        Type.Object(
          {
            metadata: Type.Object(
              {},
              {
                description: "The geo zone's metadata.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              },
            ),
            country_code: Type.String({ description: "The geo zone's country code." }),
            type: Type.Optional(
              Type.String({ description: "The geo zone's type.", default: 'zip' }),
            ),
            province_code: Type.String({
              description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
            city: Type.String({ description: "The geo zone's city." }),
            postal_expression: Type.Object(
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
  {
    ref: 'AdminCreateFulfillmentSetServiceZone',
    description: 'Details of the service zone to create for the fulfillment set.',
  },
)

export type AdminCreateFulfillmentSetServiceZone = Static<
  typeof AdminCreateFulfillmentSetServiceZoneSchema
>

export const AdminCreateFulfillmentShipmentSchema = Type.Object(
  {
    labels: Type.Array(AdminCreateFulfillmentLabelSchema, {
      description: "The shipment's labels.",
    }),
  },
  {
    ref: 'AdminCreateFulfillmentShipment',
    description: 'Details of the shipment to create for a fulfillment.',
  },
)

export type AdminCreateFulfillmentShipment = Static<typeof AdminCreateFulfillmentShipmentSchema>

export const AdminCreateGiftCardParamsSchema = Type.Object(
  {
    code: Type.String({ description: "The gift card's code." }),
    value: Type.Number({ description: "The gift card's amount.", examples: [20] }),
    currency_code: Type.String({
      description: "The gift card's currency code.",
      examples: ['usd'],
    }),
    expires_at: Type.String({ description: 'The date the gift card expires at.' }),
    reference_id: Type.String({ description: "The gift card's reference ID." }),
    reference: Type.String({ description: "The gift card's reference." }),
    line_item_id: Type.String({
      description: 'The ID of the line item associated with the gift card.',
    }),
    customer_id: Type.String({
      description: 'The ID of the customer associated with the gift card.',
    }),
    metadata: Type.Object(
      {},
      {
        description: "The gift card's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
  },
  { ref: 'AdminCreateGiftCardParams', description: 'The details of the gift card to create.' },
)

export type AdminCreateGiftCardParams = Static<typeof AdminCreateGiftCardParamsSchema>

export const AdminCreateInventoryItemSchema = Type.Object(
  {
    sku: Type.Optional(Type.String({ description: "The inventory item's SKU." })),
    hs_code: Type.Optional(Type.String({ description: "The inventory item's HS code." })),
    weight: Type.Optional(Type.Number({ description: "The inventory item's weight." })),
    length: Type.Optional(Type.Number({ description: "The inventory item's length." })),
    height: Type.Optional(Type.Number({ description: "The inventory item's height." })),
    width: Type.Optional(Type.Number({ description: "The inventory item's width." })),
    origin_country: Type.Optional(
      Type.String({ description: "The inventory item's origin country." }),
    ),
    mid_code: Type.Optional(Type.String({ description: "The inventory item's mid code." })),
    material: Type.Optional(Type.String({ description: "The inventory item's material." })),
    title: Type.Optional(Type.String({ description: "The inventory item's title." })),
    description: Type.Optional(
      Type.String({
        description: 'The description of the variant associated with the inventory item.',
      }),
    ),
    requires_shipping: Type.Optional(
      Type.Boolean({ description: 'Whether the item requires shipping.' }),
    ),
    thumbnail: Type.Optional(Type.String({ description: "The inventory item's thumbnail." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The inventory item's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    location_levels: Type.Optional(
      Type.Array(AdminBatchCreateInventoryItemLocationLevelsSchema, {
        description: "The inventory item's location levels.",
      }),
    ),
    unit_of_measure: Type.Optional(
      Type.String({ description: "The inventory item's unit of measure.", examples: ['kg'] }),
    ),
  },
  { ref: 'AdminCreateInventoryItem', description: "The inventory item's details." },
)

export type AdminCreateInventoryItem = Static<typeof AdminCreateInventoryItemSchema>

export const AdminCreateOrderCreditLineSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The amount of the credit line.', examples: [100] }),
    reference: Type.String({
      description: 'The name of the table that the credit line is referencing.',
      examples: ['order'],
    }),
    reference_id: Type.String({
      description: 'The ID of a record in the table that the credit line is referencing.',
      examples: ['order_123'],
    }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The credit line's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminCreateOrderCreditLine',
    description: 'The details of a credit line to add to an order.',
  },
)

export type AdminCreateOrderCreditLine = Static<typeof AdminCreateOrderCreditLineSchema>

export const AdminCreatePaymentCollectionSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    amount: Type.Number({ description: 'The amount to be paid.' }),
  },
  { ref: 'AdminCreatePaymentCollection', description: "The payment collection's details." },
)

export type AdminCreatePaymentCollection = Static<typeof AdminCreatePaymentCollectionSchema>

export const AdminCreatePriceListPriceSchema = Type.Object(
  {
    currency_code: Type.String({ description: "The price's currency code." }),
    amount: Type.Number({ description: "The price's amount." }),
    variant_id: Type.String({ description: 'The ID of the product variant this price is for.' }),
    min_quantity: Type.Optional(
      Type.Number({
        description: 'The minimum quantity required in the cart for this price to be applied.',
      }),
    ),
    max_quantity: Type.Optional(
      Type.Number({
        description:
          "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
      }),
    ),
    rules: Type.Optional(
      Type.Object({}, { description: "The price's rules.", examples: [{ region_id: 'reg_123' }] }),
    ),
  },
  {
    ref: 'AdminCreatePriceListPrice',
    description: 'The details of a price to be created within a price list.',
  },
)

export type AdminCreatePriceListPrice = Static<typeof AdminCreatePriceListPriceSchema>

export const AdminCreatePriceListSchema = Type.Object(
  {
    title: Type.String({ description: "The price list's title." }),
    description: Type.String({ description: "The price list's description." }),
    starts_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the price list starts at.',
      }),
    ),
    ends_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the price list ends at.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('draft')], {
        description: "The price list's status.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('sale'), Type.Literal('override')], {
        description: "The price list's type.",
      }),
    ),
    rules: Type.Optional(
      Type.Object(
        {},
        { description: "The price list's rules.", examples: [{ product_category_id: 'pcat_123' }] },
      ),
    ),
    prices: Type.Optional(
      Type.Array(AdminCreatePriceListPriceSchema, { description: "The price list's prices." }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { ref: 'AdminCreatePriceList', description: "The price list's details." },
)

export type AdminCreatePriceList = Static<typeof AdminCreatePriceListSchema>

export const AdminCreatePricePreferenceSchema = Type.Object(
  {
    attribute: Type.String({
      description: 'The name of the attribute the price preference applies on.',
      examples: ['currency_code'],
    }),
    value: Type.String({ description: "The attribute's value.", examples: ['usd'] }),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
      }),
    ),
  },
  { ref: 'AdminCreatePricePreference', description: "The price preference's details." },
)

export type AdminCreatePricePreference = Static<typeof AdminCreatePricePreferenceSchema>

export const AdminCreateProductCategorySchema = Type.Object(
  {
    name: Type.String({ description: "The product category's name." }),
    description: Type.Optional(Type.String({ description: "The product category's description." })),
    handle: Type.Optional(Type.String({ description: "The product category's handle." })),
    is_internal: Type.Optional(
      Type.Boolean({
        description: 'Whether the product category is only used and seen by admin users.',
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Whether the product category is active.' }),
    ),
    parent_category_id: Type.Optional(
      Type.String({ description: "The ID of a category that's the parent of this one." }),
    ),
    rank: Type.Optional(
      Type.Number({
        description: 'The sorting order of the product category among sibling categories.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product category's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'The ID of the product category in an external or third-party system.',
      }),
    ),
  },
  { ref: 'AdminCreateProductCategory', description: "The product category's details." },
)

export type AdminCreateProductCategory = Static<typeof AdminCreateProductCategorySchema>

export const AdminCreateProductTagSchema = Type.Object(
  {
    value: Type.String({ description: "The product tag's value." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product tag's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'The ID of the product tag in an external or third-party system.',
      }),
    ),
  },
  { ref: 'AdminCreateProductTag', description: "The product tag's details." },
)

export type AdminCreateProductTag = Static<typeof AdminCreateProductTagSchema>

export const AdminCreateProductTypeSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    value: Type.String({ description: "The product type's value." }),
    external_id: Type.Optional(
      Type.String({
        description: 'The ID of the product type in an external or third-party system.',
      }),
    ),
  },
  { ref: 'AdminCreateProductType', description: 'The details of the product type to create.' },
)

export type AdminCreateProductType = Static<typeof AdminCreateProductTypeSchema>

export const AdminCreatePromotionRuleSchema = Type.Object(
  {
    operator: Type.Union(
      [
        Type.Literal('gte'),
        Type.Literal('lte'),
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('in'),
      ],
      {
        description:
          "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
      },
    ),
    description: Type.Optional(Type.String({ description: "The rule's description." })),
    attribute: Type.String({
      description:
        'The attribute to compare against when checking whether a promotion can be applied on a cart.',
      examples: ['items.product.id'],
    }),
    values: Type.Union([
      Type.String({ description: "The attribute's value.", examples: ['prod_123'] }),
      Type.Array(Type.String({ description: 'An attribute value.', examples: ['prod_123'] }), {
        description: 'The allowed attribute values.',
      }),
    ]),
  },
  { ref: 'AdminCreatePromotionRule', description: "The promotion rule's details." },
)

export type AdminCreatePromotionRule = Static<typeof AdminCreatePromotionRuleSchema>

export const AdminCreatePropertyLabelSchema = Type.Object(
  {
    entity: Type.String({ description: 'The name of the entity the property label belongs to.' }),
    property: Type.String({ description: 'The property the label is for.' }),
    label: Type.String({ description: 'The label to use for the property.' }),
    description: Type.Optional(
      Type.String({ description: 'The description of the property label.' }),
    ),
  },
  { ref: 'AdminCreatePropertyLabel', description: 'The details of a property label to create.' },
)

export type AdminCreatePropertyLabel = Static<typeof AdminCreatePropertyLabelSchema>

export const AdminCreateRefundReasonSchema = Type.Object(
  {
    label: Type.String({ description: "The refund reason's label." }),
    description: Type.Optional(Type.String({ description: "The refund reason's description." })),
    code: Type.String({ description: "The refund reason's code." }),
  },
  { ref: 'AdminCreateRefundReason', description: "The refund reason's details." },
)

export type AdminCreateRefundReason = Static<typeof AdminCreateRefundReasonSchema>

export const AdminCreateRegionSchema = Type.Object(
  {
    name: Type.String({ description: "The region's name." }),
    currency_code: Type.String({ description: "The region's currency code.", examples: ['usd'] }),
    countries: Type.Optional(
      Type.Array(Type.String({ description: 'A country code.', examples: ['us'] }), {
        description: "The region's countries.",
      }),
    ),
    automatic_taxes: Type.Optional(
      Type.Boolean({
        description: 'Whether taxes are calculated automatically during checkout in this region.',
      }),
    ),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether prices in this region are tax inclusive.' }),
    ),
    payment_providers: Type.Optional(
      Type.Array(
        Type.String({ description: "A payment provider's ID.", examples: ['pp_stripe_stripe'] }),
        { description: 'The payment providers enabled in this region.' },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The region's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateRegion', description: "The region's details." },
)

export type AdminCreateRegion = Static<typeof AdminCreateRegionSchema>

export const AdminCreateReservationSchema = Type.Object(
  {
    line_item_id: Type.Optional(
      Type.String({ description: 'The ID of the line item this reservation is created for.' }),
    ),
    location_id: Type.String({
      description: 'The ID of the location the quantity is reserved from.',
    }),
    inventory_item_id: Type.String({
      description: "The ID of the inventory item associated with the line item's variant.",
    }),
    quantity: Type.Number({ description: 'The reserved quantity.' }),
    description: Type.Optional(Type.String({ description: "The reservation's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The reservation's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateReservation', description: "The reservation's details." },
)

export type AdminCreateReservation = Static<typeof AdminCreateReservationSchema>

export const AdminCreateReturnReasonSchema = Type.Object(
  {
    value: Type.String({ description: "The return reason's value." }),
    label: Type.String({ description: "The return reason's label." }),
    description: Type.Optional(Type.String({ description: "The return reason's description." })),
    parent_return_reason_id: Type.Optional(
      Type.String({ description: 'The ID of the parent return reason.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateReturnReason', description: 'The details of the return reason to create.' },
)

export type AdminCreateReturnReason = Static<typeof AdminCreateReturnReasonSchema>

export const AdminCreateSalesChannelSchema = Type.Object(
  {
    name: Type.String({ description: "The sales channel's name." }),
    description: Type.Optional(Type.String({ description: "The sales channel's description." })),
    is_disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the sales channel is disabled.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The sales channel's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateSalesChannel', description: "The sales channel's details." },
)

export type AdminCreateSalesChannel = Static<typeof AdminCreateSalesChannelSchema>

export const AdminCreateShippingProfileSchema = Type.Object(
  {
    name: Type.String({ description: "The shipping profile's name." }),
    type: Type.String({ description: "The shipping profile's type." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping profile's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateShippingProfile', description: "The shipping profile's details." },
)

export type AdminCreateShippingProfile = Static<typeof AdminCreateShippingProfileSchema>

export const AdminUpsertStockLocationAddressSchema = Type.Object(
  {
    address_1: Type.String({ description: "The address's first line." }),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    country_code: Type.String({ description: "The address's country code.", examples: ['usd'] }),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    province: Type.Optional(
      Type.String({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: "The address's metadata." })),
  },
  {
    ref: 'AdminUpsertStockLocationAddress',
    description: 'The details of the stock location address to create.',
  },
)

export type AdminUpsertStockLocationAddress = Static<typeof AdminUpsertStockLocationAddressSchema>

export const AdminCreateStockLocationSchema = Type.Object(
  {
    name: Type.String({ description: "The stock location's name." }),
    address_id: Type.Optional(
      Type.String({ description: "The ID of the stock location's address." }),
    ),
    address: Type.Optional(AdminUpsertStockLocationAddressSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The stock location's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateStockLocation', description: "The stock location's details." },
)

export type AdminCreateStockLocation = Static<typeof AdminCreateStockLocationSchema>

export const AdminCreateStockLocationFulfillmentSetSchema = Type.Object(
  {
    name: Type.String({ description: "The fulfillment set's name." }),
    type: Type.String({ description: "The fulfillment set's type." }),
  },
  { ref: 'AdminCreateStockLocationFulfillmentSet', description: 'The fulfillment set to create.' },
)

export type AdminCreateStockLocationFulfillmentSet = Static<
  typeof AdminCreateStockLocationFulfillmentSetSchema
>

export const AdminCreateStoreCreditAccountSchema = Type.Object(
  {
    currency_code: Type.String({
      description: "The store credit account's currency code.",
      examples: ['usd'],
    }),
    customer_id: Type.Optional(
      Type.String({
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The store credit account's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminCreateStoreCreditAccount',
    description: 'The details of the store credit account to create.',
  },
)

export type AdminCreateStoreCreditAccount = Static<typeof AdminCreateStoreCreditAccountSchema>

export const AdminCreateTaxRateRuleSchema = Type.Object(
  {
    reference: Type.String({
      description: 'The name of a table in the database that this rule points to.',
      examples: ['product_type'],
    }),
    reference_id: Type.String({
      description: 'The ID of a record in the table specified in reference.',
      examples: ['ptype_123'],
    }),
  },
  { ref: 'AdminCreateTaxRateRule', description: "The tax rate rule's details." },
)

export type AdminCreateTaxRateRule = Static<typeof AdminCreateTaxRateRuleSchema>

export const AdminCreateTaxRateSchema = Type.Object(
  {
    name: Type.String({ description: "The tax rate's name.", examples: ['VAT'] }),
    tax_region_id: Type.String({ description: 'The ID of the tax region this rate belongs to.' }),
    rate: Type.Optional(Type.Number({ description: 'The rate to charge.', examples: [10] })),
    code: Type.String({ description: 'The code the tax rate is identified by.' }),
    rules: Type.Optional(
      Type.Array(AdminCreateTaxRateRuleSchema, { description: "The tax rate's rules." }),
    ),
    is_default: Type.Optional(
      Type.Boolean({ description: 'Whether the tax rate is the default in its tax region.' }),
    ),
    is_combinable: Type.Optional(
      Type.Boolean({
        description: 'Whether the tax rate should be combined with parent rates.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tax rate's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminCreateTaxRate', description: "The tax rate's details." },
)

export type AdminCreateTaxRate = Static<typeof AdminCreateTaxRateSchema>

export const AdminCreateTaxRegionSchema = Type.Object(
  {
    country_code: Type.String({ description: "The tax region's country code.", examples: ['us'] }),
    province_code: Type.Optional(
      Type.String({
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    parent_id: Type.Optional(Type.String({ description: 'The ID of the parent tax region.' })),
    default_tax_rate: Type.Optional(
      Type.Object(
        {
          rate: Type.Optional(Type.Number({ description: 'The rate to charge.', examples: [10] })),
          code: Type.String({ description: 'The code the tax rate is identified by' }),
          name: Type.String({ description: "The default tax rate's name.", examples: ['VAT'] }),
          is_combinable: Type.Optional(
            Type.Boolean({
              description: 'Whether the tax rate should be combined with parent rates.',
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
              },
            }),
          ),
          metadata: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "The default tax rate's metadata, used to store custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              },
            ),
          ),
        },
        { description: "The tax region's default tax rate." },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tax region's metadata, used to store custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    provider_id: Type.Optional(
      Type.String({
        description:
          'The ID of the tax provider used to calculate the tax rate in this tax region.',
      }),
    ),
  },
  { ref: 'AdminCreateTaxRegion', description: "The tax region's details." },
)

export type AdminCreateTaxRegion = Static<typeof AdminCreateTaxRegionSchema>

export const AdminCreateTranslationSchema = Type.Object(
  {
    reference: Type.String({
      description: 'The resource that the translation belongs to.',
      examples: ['product'],
    }),
    reference_id: Type.String({
      description:
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      examples: ['prod_123'],
    }),
    locale_code: Type.String({
      description: "The translation's locale code in BCP 47 format.",
      examples: ['fr-FR'],
    }),
    translations: Type.Object(
      {},
      {
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
      },
    ),
  },
  { ref: 'AdminCreateTranslation', description: "The translation's details." },
)

export type AdminCreateTranslation = Static<typeof AdminCreateTranslationSchema>

export const AdminCreateVariantInventoryItemSchema = Type.Object(
  {
    required_quantity: Type.Number({
      description: 'The quantity of the variant in the inventory item.',
    }),
    inventory_item_id: Type.String({ description: "The inventory item's ID." }),
  },
  {
    ref: 'AdminCreateVariantInventoryItem',
    description: 'The details of the variant-inventory item association.',
  },
)

export type AdminCreateVariantInventoryItem = Static<typeof AdminCreateVariantInventoryItemSchema>

export const AdminCreateViewConfigurationSchema = Type.Object(
  {
    is_system_default: Type.Optional(
      Type.Boolean({
        description:
          "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
      }),
    ),
    set_active: Type.Optional(Type.Boolean({ description: 'Whether the view is set as active.' })),
    configuration: Type.Optional(
      Type.Object(
        {
          visible_columns: Type.Array(Type.String({ description: "The visible column's name." }), {
            description: "The configuration's visible columns.",
          }),
          column_order: Type.Array(Type.String({ description: "The column's name." }), {
            description: 'The columns in the order they should be displayed.',
          }),
          search: Type.Optional(Type.String({ description: 'The search query used in the view.' })),
          column_widths: Type.Optional(
            Type.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: Type.Optional(
            Type.Object({}, { description: 'The filters applied to the view.' }),
          ),
          sorting: Type.Optional(
            Type.Object(
              {
                id: Type.String({ description: 'The ID of the sorting column.' }),
                desc: Type.Boolean({ description: 'Whether the sorting is descending.' }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
        },
        { description: "The view's configuration." },
      ),
    ),
    name: Type.Optional(Type.String({ description: "The view's name." })),
  },
  {
    ref: 'AdminCreateViewConfiguration',
    description: 'The details of a view configuration to create.',
  },
)

export type AdminCreateViewConfiguration = Static<typeof AdminCreateViewConfigurationSchema>

export const AdminCreateWorkflowsAsyncResponseSchema = Type.Object(
  {
    transaction_id: Type.String({ description: "The workflows execution's transaction ID." }),
    step_id: Type.String({ description: 'The ID of the step whose status was changed.' }),
    response: Type.Optional(
      Type.Any({ description: "Sets the step's response. It accepts any type." }),
    ),
    compensate_input: Type.Optional(
      Type.Any({ description: "Sets the compensation function's input. It accepts any response." }),
    ),
    action: Type.Optional(
      Type.Union([Type.Literal('invoke'), Type.Literal('compensate')], {
        description: 'Whether to invoke or compensate the step.',
      }),
    ),
  },
  {
    ref: 'AdminCreateWorkflowsAsyncResponse',
    description: "The details of changing a workflow execution's step status.",
  },
)

export type AdminCreateWorkflowsAsyncResponse = Static<
  typeof AdminCreateWorkflowsAsyncResponseSchema
>

export const AdminCreateWorkflowsRunSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Any({ description: 'The input to pass to the workflow. Can be of any type.' }),
    ),
    transaction_id: Type.Optional(
      Type.String({ description: "The ID of the workflow execution's transaction." }),
    ),
  },
  { ref: 'AdminCreateWorkflowsRun', description: 'The details of the workflow to execute.' },
)

export type AdminCreateWorkflowsRun = Static<typeof AdminCreateWorkflowsRunSchema>

export const AdminCreditStoreCreditAccountParamsSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The amount to credit the store credit account with.' }),
    note: Type.Optional(
      Type.String({ description: 'An additional note to add to the store credit transaction.' }),
    ),
  },
  {
    ref: 'AdminCreditStoreCreditAccountParams',
    description: 'The details of crediting a store credit account.',
  },
)

export type AdminCreditStoreCreditAccountParams = Static<
  typeof AdminCreditStoreCreditAccountParamsSchema
>

export const AdminCurrencySchema = Type.Object(
  {
    code: Type.String({ description: "The currency's code.", examples: ['usd'] }),
    symbol: Type.String({ description: "The currency's symbol.", examples: ['$'] }),
    symbol_native: Type.String({
      description: "The currency's native symbol, if different than the symbol.",
      examples: ['$'],
    }),
    name: Type.String({ description: "The currency's name." }),
    decimal_digits: Type.Number({
      description: 'The number of digits after the decimal for prices in this currency.',
    }),
    rounding: Type.Number({
      description: 'The rounding percision applied on prices in this currency.',
    }),
    created_at: Type.String({ format: 'date-time', description: "The currency's creation date." }),
    updated_at: Type.String({ format: 'date-time', description: "The currency's update date." }),
    deleted_at: Type.String({ format: 'date-time', description: "The currency's deletion date." }),
  },
  { ref: 'AdminCurrency', description: "The currency's currencies." },
)

export type AdminCurrency = Static<typeof AdminCurrencySchema>

export const AdminCurrencyListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    currencies: Type.Array(AdminCurrencySchema, { description: 'The list of currencies.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminCurrencyListResponse', description: 'The paginated list of currencies.' },
)

export type AdminCurrencyListResponse = Static<typeof AdminCurrencyListResponseSchema>

export const AdminCurrencyResponseSchema = Type.Object(
  { currency: AdminCurrencySchema },
  { ref: 'AdminCurrencyResponse', description: "The currency's details." },
)

export type AdminCurrencyResponse = Static<typeof AdminCurrencyResponseSchema>

export const AdminCustomerAddressResponseSchema = Type.Object(
  { address: AdminCustomerAddressSchema },
  { ref: 'AdminCustomerAddressResponse', description: "The address's details." },
)

export type AdminCustomerAddressResponse = Static<typeof AdminCustomerAddressResponseSchema>

export const AdminCustomerGroupResponseSchema = Type.Object(
  { customer_group: AdminCustomerGroupSchema },
  { ref: 'AdminCustomerGroupResponse', description: "The customer group's details." },
)

export type AdminCustomerGroupResponse = Static<typeof AdminCustomerGroupResponseSchema>

export const AdminCustomerInGroupFiltersSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by a customer's ID." }),
        Type.Array(Type.String({ description: "A customer's ID." }), {
          description: 'Filter by customer IDs.',
        }),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ format: 'email', description: "Filter by a customer's email." }),
        Type.Array(Type.String({ format: 'email', description: "A customer's email." }), {
          description: 'Filter by customer emails.',
        }),
        Type.Object(
          {
            $and: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
            $or: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
            $eq: Type.Optional(
              Type.Union([
                Type.String({ description: 'Filter by an exact match.' }),
                Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                  description: 'Filter by exact matches',
                }),
              ]),
            ),
            $ne: Type.Optional(
              Type.String({ description: 'Filter by values not equal to this parameter.' }),
            ),
            $in: Type.Optional(
              Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                description: 'Filter by values in this array.',
              }),
            ),
            $nin: Type.Optional(
              Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                description: 'Filter by values not in this array.',
              }),
            ),
            $not: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                Type.Object(
                  {},
                  {
                    description: 'Filter by values not matching the conditions in this parameter.',
                  },
                ),
                Type.Array(
                  Type.String({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  {
                    description: 'Filter by values not matching the conditions in this parameter.',
                  },
                ),
              ]),
            ),
            $gt: Type.Optional(
              Type.String({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              }),
            ),
            $gte: Type.Optional(
              Type.String({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              }),
            ),
            $lt: Type.Optional(
              Type.String({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              }),
            ),
            $lte: Type.Optional(
              Type.String({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              }),
            ),
            $like: Type.Optional(
              Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
            ),
            $re: Type.Optional(
              Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
            ),
            $ilike: Type.Optional(
              Type.String({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              }),
            ),
            $fulltext: Type.Optional(
              Type.String({ description: 'Filter to apply on full-text properties.' }),
            ),
            $overlap: Type.Optional(
              Type.Array(
                Type.String({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
                { description: 'Filter arrays that have overlapping values with this parameter.' },
              ),
            ),
            $contains: Type.Optional(
              Type.Array(
                Type.String({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
                { description: 'Filter arrays that contain some of the values of this parameter.' },
              ),
            ),
            $contained: Type.Optional(
              Type.Array(
                Type.String({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
                { description: 'Filter arrays that contain all values of this parameter.' },
              ),
            ),
            $exists: Type.Optional(
              Type.Boolean({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              }),
            ),
          },
          { description: "Apply filters on the customer's email." },
        ),
      ]),
    ),
    default_billing_address_id: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by the ID of a customer's default billing address." }),
        Type.Array(
          Type.String({ description: "The ID of a customer's default billing address." }),
          { description: "Filter by the IDs of a customers' default billing address." },
        ),
      ]),
    ),
    default_shipping_address_id: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by the ID of a customer's default shipping address." }),
        Type.Array(
          Type.String({ description: "The ID of a customer's default shipping address." }),
          { description: "Filter by the IDs of a customers' default shipping address." },
        ),
      ]),
    ),
    company_name: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by a customer's company name." }),
        Type.Array(Type.String({ description: 'A company name.' }), {
          description: "Filter by customers' company names.",
        }),
      ]),
    ),
    first_name: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by a customer's first name." }),
        Type.Array(Type.String({ description: 'A first name.' }), {
          description: "Filter by customers' first names.",
        }),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([
        Type.String({ description: "Filter by a customer's last name." }),
        Type.Array(Type.String({ description: 'A last name.' }), {
          description: "Filter by customers' last names.",
        }),
      ]),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filter by the ID of a user to retrieve the groups of the customers they created.',
        }),
        Type.Array(Type.String({ description: "A user's ID." }), {
          description:
            'Filter by the ID of users to retrieve the groups of the customers they created.',
        }),
      ]),
    ),
    created_at: Type.Optional(
      Type.Object(
        {
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by an exact match.' }),
              Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                description: 'Filter by exact matches',
              }),
            ]),
          ),
          $ne: Type.Optional(
            Type.String({ description: 'Filter by values not equal to this parameter.' }),
          ),
          $in: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              Type.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              Type.Array(
                Type.String({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: Type.Optional(
            Type.String({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: Type.Optional(
            Type.String({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: Type.Optional(
            Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
          ),
          $re: Type.Optional(
            Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
          ),
          $ilike: Type.Optional(
            Type.String({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: Type.Optional(
            Type.String({ description: 'Filter to apply on full-text properties.' }),
          ),
          $overlap: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: Type.Optional(
            Type.Boolean({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's creation date." },
      ),
    ),
    updated_at: Type.Optional(
      Type.Object(
        {
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by an exact match.' }),
              Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: Type.Optional(
            Type.String({ description: 'Filter by values not equal to this parameter.' }),
          ),
          $in: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              Type.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              Type.Array(
                Type.String({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: Type.Optional(
            Type.String({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: Type.Optional(
            Type.String({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: Type.Optional(
            Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
          ),
          $re: Type.Optional(
            Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
          ),
          $ilike: Type.Optional(
            Type.String({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: Type.Optional(
            Type.String({ description: 'Filter to apply on full-text properties.' }),
          ),
          $overlap: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: Type.Optional(
            Type.Boolean({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's update date." },
      ),
    ),
    deleted_at: Type.Optional(
      Type.Object(
        {
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by an exact match.' }),
              Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: Type.Optional(
            Type.String({ description: 'Filter by values not equal to this parameter.' }),
          ),
          $in: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: Type.Optional(
            Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              Type.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              Type.Array(
                Type.String({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: Type.Optional(
            Type.String({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: Type.Optional(
            Type.String({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: Type.Optional(
            Type.String({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: Type.Optional(
            Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
          ),
          $re: Type.Optional(
            Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
          ),
          $ilike: Type.Optional(
            Type.String({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: Type.Optional(
            Type.String({ description: 'Filter to apply on full-text properties.' }),
          ),
          $overlap: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: Type.Optional(
            Type.Boolean({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { description: "Filter the customer's deletion date." },
      ),
    ),
  },
  {
    ref: 'AdminCustomerInGroupFilters',
    description: 'Filters to apply on customers to retrieve their groups.',
  },
)

export type AdminCustomerInGroupFilters = Static<typeof AdminCustomerInGroupFiltersSchema>

export const AdminCustomerResponseSchema = Type.Object(
  { customer: AdminCustomerSchema },
  { ref: 'AdminCustomerResponse', description: "The customer's details." },
)

export type AdminCustomerResponse = Static<typeof AdminCustomerResponseSchema>

export const AdminDebitStoreCreditAccountParamsSchema = Type.Object(
  {
    amount: Type.Number({
      description:
        "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
    }),
    note: Type.Optional(
      Type.String({ description: 'An additional note to add to the store credit transaction.' }),
    ),
  },
  {
    ref: 'AdminDebitStoreCreditAccountParams',
    description: 'The details of debiting a store credit account.',
  },
)

export type AdminDebitStoreCreditAccountParams = Static<
  typeof AdminDebitStoreCreditAccountParamsSchema
>

export const AdminDeletePaymentCollectionResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The payment collection's ID." }),
    object: Type.Optional(
      Type.String({
        description: 'The name of the object that was deleted.',
        default: 'payment-collection',
      }),
    ),
    deleted: Type.Boolean({ description: 'Whether the object was deleted.' }),
  },
  {
    ref: 'AdminDeletePaymentCollectionResponse',
    description: 'The result of deleting the payment collection.',
  },
)

export type AdminDeletePaymentCollectionResponse = Static<
  typeof AdminDeletePaymentCollectionResponseSchema
>

export const AdminDismissItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'The ID of the item in the order.' }),
            quantity: Type.Number({ description: "The item's quantity." }),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The items details.' },
      ),
    ),
  },
  { ref: 'AdminDismissItems', description: 'The items details.' },
)

export type AdminDismissItems = Static<typeof AdminDismissItemsSchema>

export const AdminDraftOrderSchema = Type.Object(
  {
    payment_collections: Type.Array(AdminPaymentCollectionSchema, {
      description: "The draft order's payment collections.",
    }),
    fulfillments: Type.Optional(
      Type.Array(AdminOrderFulfillmentSchema, { description: "The draft order's fulfillments." }),
    ),
    sales_channel: Type.Optional(AdminSalesChannelSchema),
    customer: Type.Optional(AdminCustomerSchema),
    shipping_address: Type.Optional(AdminOrderAddressSchema),
    billing_address: Type.Optional(AdminOrderAddressSchema),
    items: Type.Array(AdminOrderLineItemSchema, { description: "The draft order's items." }),
    shipping_methods: Type.Array(AdminOrderShippingMethodSchema, {
      description: "The draft order's shipping methods.",
    }),
    status: Type.String({ description: "The draft order's status." }),
    currency_code: Type.String({
      description: "The draft order's currency code.",
      examples: ['usd'],
    }),
    id: Type.String({ description: "The draft order's ID." }),
    version: Type.Number({ description: "The draft order's version." }),
    region_id: Type.String({
      description: 'The ID of the region associated with the draft order.',
    }),
    customer_id: Type.String({
      description: 'The ID of the customer that the draft order belongs to.',
    }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel that the draft order is placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The customer email associated with the draft order.',
    }),
    display_id: Type.Optional(Type.Number({ description: "The draft order's display ID." })),
    payment_status: Type.Union(
      [
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('canceled'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The draft order's payment status." },
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The draft order's fulfillment status." },
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The draft order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The draft order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the draft order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the draft order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The total of the draft order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: Type.Number({
      description: "The total of the draft order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: Type.Number({
      description: "The tax total of the draft order's items excluding promotions.",
    }),
    item_total: Type.Number({
      description: "The total of the draft order's items including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description: "The total of the draft order's items excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: "The tax total of the draft order's items including promotions.",
    }),
    original_total: Type.Number({
      description: "The draft order's total excluding promotions, including taxes.",
    }),
    original_subtotal: Type.Number({
      description: "The draft order's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The draft order's tax total, excluding promotions.",
    }),
    total: Type.Number({ description: "The draft order's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The draft order's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: "The draft order's tax total including promotions." }),
    discount_total: Type.Number({ description: "The draft order's discount or promotions total." }),
    discount_tax_total: Type.Number({
      description: "The tax total of draft order's discount or promotion.",
    }),
    gift_card_total: Type.Number({ description: "The draft order's gift card total." }),
    gift_card_tax_total: Type.Number({
      description: "The tax total of the draft order's gift card.",
    }),
    shipping_total: Type.Number({
      description: "The draft order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: Type.Number({
      description: "The draft order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: Type.Number({
      description: "The tax total of the draft order's shipping.",
    }),
    original_shipping_total: Type.Number({
      description: "The draft order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: Type.Number({
      description: "The draft order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The tax total of the draft order's shipping excluding promotions.",
    }),
    region: Type.Optional(AdminRegionSchema),
    credit_lines: Type.Optional(
      Type.Array(OrderCreditLineSchema, { description: "The draft order's credit lines." }),
    ),
    credit_line_total: Type.Number({ description: "The draft order's credit line total." }),
    item_discount_total: Type.Number({
      description: "The total discount amount applied on the draft order's items.",
    }),
    shipping_discount_total: Type.Number({
      description: "The total discount amount applied on the draft order's shipping.",
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the draft order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  { ref: 'AdminDraftOrder', description: "The draft order's details." },
)

export type AdminDraftOrder = Static<typeof AdminDraftOrderSchema>

export const AdminDraftOrderListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items retrieved.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total count of items available.' }),
    draft_orders: Type.Array(AdminDraftOrderSchema, { description: 'The list of draft orders.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminDraftOrderListResponse',
    description: 'The list of draft orders with pagination fields.',
  },
)

export type AdminDraftOrderListResponse = Static<typeof AdminDraftOrderListResponseSchema>

export const AdminDraftOrderParamsSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
  },
  { ref: 'AdminDraftOrderParams', description: 'The parameters for retrieving draft orders.' },
)

export type AdminDraftOrderParams = Static<typeof AdminDraftOrderParamsSchema>

export const AdminDraftOrderPreviewSchema = Type.Object(
  {
    return_requested_total: Type.Number({ description: 'The total of the requested return.' }),
    order_change: AdminOrderChangeSchema,
    items: Type.Array(AdminOrderLinePreviewSchema, { description: "The order's items." }),
    shipping_methods: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderShippingMethodSchema,
          Type.Object(
            {
              actions: Type.Optional(
                Type.Array(BaseOrderChangeActionSchema, {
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
    currency_code: Type.String({ description: "The order's currency code." }),
    version: Type.Number({ description: "The order's version when this preview is applied." }),
    id: Type.String({ description: "The order's ID." }),
    region_id: Type.String({ description: "The ID of the order's associated region." }),
    customer_id: Type.String({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel that the order was placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    display_id: Type.Optional(Type.Number({ description: "The order's display ID." })),
    shipping_address: Type.Optional(AdminOrderAddressSchema),
    billing_address: Type.Optional(AdminOrderAddressSchema),
    payment_collections: Type.Array(AdminPaymentCollectionSchema, {
      description: "The order's payment collections.",
    }),
    payment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The order's payment status." },
    ),
    fulfillments: Type.Optional(
      Type.Array(AdminOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The order's fulfillment status." },
    ),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The total of the order's items including taxes, excluding promotions.",
    }),
    original_item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    original_item_tax_total: Type.Number({
      description: "The tax total of the order's items excluding promotions.",
    }),
    item_total: Type.Number({
      description: "The total of the order's items including taxes and promotions.",
    }),
    item_subtotal: Type.Number({
      description: "The total of the order's items excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: "The tax total of the order's items including promotions.",
    }),
    original_total: Type.Number({
      description: "The order's total excluding promotions, including taxes.",
    }),
    original_subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The order's tax total, excluding promotions.",
    }),
    total: Type.Number({ description: "The order's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The order's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: "The order's tax total including promotions." }),
    discount_total: Type.Number({ description: "The order's discount or promotions total." }),
    discount_tax_total: Type.Number({
      description: "The tax total of order's discount or promotion.",
    }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The tax total of the order's gift card." }),
    shipping_total: Type.Number({
      description: "The order's shipping total including taxes and promotions.",
    }),
    shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    shipping_tax_total: Type.Number({ description: "The tax total of the order's shipping." }),
    original_shipping_total: Type.Number({
      description: "The order's shipping total including taxes, excluding promotions.",
    }),
    original_shipping_subtotal: Type.Number({
      description: "The order's shipping total excluding taxes, including promotions.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The tax total of the order's shipping excluding promotions.",
    }),
    customer: Type.Optional(AdminCustomerSchema),
    sales_channel: Type.Optional(AdminSalesChannelSchema),
    status: Type.String({ description: "The order's status." }),
    region: Type.Optional(AdminRegionSchema),
    credit_lines: Type.Optional(
      Type.Array(OrderCreditLineSchema, { description: "The order preview's credit lines." }),
    ),
    credit_line_total: Type.Number({ description: "The draft order preview's credit line total." }),
    item_discount_total: Type.Number({
      description: "The total discount amount applied on the draft order's items.",
    }),
    shipping_discount_total: Type.Number({
      description: "The total discount amount applied on the draft order's shipping.",
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the draft order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  { ref: 'AdminDraftOrderPreview', description: "The draft order preview's details." },
)

export type AdminDraftOrderPreview = Static<typeof AdminDraftOrderPreviewSchema>

export const AdminDraftOrderPreviewResponseSchema = Type.Object(
  { draft_order_preview: AdminDraftOrderPreviewSchema },
  {
    ref: 'AdminDraftOrderPreviewResponse',
    description: 'The details of the preview on the draft order.',
  },
)

export type AdminDraftOrderPreviewResponse = Static<typeof AdminDraftOrderPreviewResponseSchema>

export const AdminDraftOrderResponseSchema = Type.Object(
  { draft_order: AdminDraftOrderSchema },
  { ref: 'AdminDraftOrderResponse', description: "The draft order's details." },
)

export type AdminDraftOrderResponse = Static<typeof AdminDraftOrderResponseSchema>

export const AdminEntityInfoSchema = Type.Object(
  {
    name: Type.String({ description: "The entity's name." }),
    pluralName: Type.String({ description: "The entity's plural name." }),
    module: Type.String({ description: 'The module the entity belongs to.' }),
    propertyCount: Type.Number({ description: 'The number of properties the entity has.' }),
    hasOverrides: Type.Boolean({ description: 'Whether the entity has overrides.' }),
  },
  { ref: 'AdminEntityInfo', description: 'The details of an entity.' },
)

export type AdminEntityInfo = Static<typeof AdminEntityInfoSchema>

export const AdminEntityListResponseSchema = Type.Object(
  { entities: Type.Array(AdminEntityInfoSchema, { description: 'The list of entities.' }) },
  { ref: 'AdminEntityListResponse', description: 'The list of entities in the view.' },
)

export type AdminEntityListResponse = Static<typeof AdminEntityListResponseSchema>

export const AdminExchangeAddOutboundShippingSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set a custom amount for the shipping method.' }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed by admin users only.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminExchangeAddOutboundShipping',
    description: "The outbound shipping method's details.",
  },
)

export type AdminExchangeAddOutboundShipping = Static<typeof AdminExchangeAddOutboundShippingSchema>

export const AdminExchangeDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The exchange's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'exchange' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the exchange was deleted.' }),
  },
  { ref: 'AdminExchangeDeleteResponse', description: 'The details of deleting an exchange.' },
)

export type AdminExchangeDeleteResponse = Static<typeof AdminExchangeDeleteResponseSchema>

export const AdminExchangeOrderResponseSchema = Type.Object(
  { order: OrderSchema, exchange: AdminExchangeSchema },
  { ref: 'AdminExchangeOrderResponse', description: "The exchange's details." },
)

export type AdminExchangeOrderResponse = Static<typeof AdminExchangeOrderResponseSchema>

export const AdminExchangePreviewResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema, exchange: AdminExchangeSchema },
  {
    ref: 'AdminExchangePreviewResponse',
    description: 'A preview of the order once the exchange is applied.',
  },
)

export type AdminExchangePreviewResponse = Static<typeof AdminExchangePreviewResponseSchema>

export const AdminExchangeRequestResponseSchema = Type.Object(
  {
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    exchange: AdminExchangeSchema,
  },
  { ref: 'AdminExchangeRequestResponse', description: 'The details of a requested exchange.' },
)

export type AdminExchangeRequestResponse = Static<typeof AdminExchangeRequestResponseSchema>

export const AdminExchangeResponseSchema = Type.Object(
  { exchange: AdminExchangeSchema },
  { ref: 'AdminExchangeResponse', description: "The exchange's details." },
)

export type AdminExchangeResponse = Static<typeof AdminExchangeResponseSchema>

export const AdminExchangeReturnResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  { ref: 'AdminExchangeReturnResponse', description: "The details of an exchange's return." },
)

export type AdminExchangeReturnResponse = Static<typeof AdminExchangeReturnResponseSchema>

export const AdminExchangeUpdateInboundShippingSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: "The shipping method's custom amount." }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed by admin users only.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminExchangeUpdateInboundShipping',
    description: 'The details of the shipping method to update.',
  },
)

export type AdminExchangeUpdateInboundShipping = Static<
  typeof AdminExchangeUpdateInboundShippingSchema
>

export const AdminExchangeUpdateOutboundShippingSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: "The shipping method's custom amount." }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed by admin users only.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminExchangeUpdateOutboundShipping',
    description: 'The details of the shipping method to update.',
  },
)

export type AdminExchangeUpdateOutboundShipping = Static<
  typeof AdminExchangeUpdateOutboundShippingSchema
>

export const AdminExportCustomerRequestSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union([Type.Literal('csv'), Type.Literal('json')], {
        description: 'The format of the exported file. Defaults to `json`.',
      }),
    ),
    batch_size: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The number of customers to retrieve in each batch while generating the export.',
        }),
        Type.Number({
          description:
            'The number of customers to retrieve in each batch while generating the export.',
        }),
      ]),
    ),
  },
  { ref: 'AdminExportCustomerRequest', description: 'The details of the customer export.' },
)

export type AdminExportCustomerRequest = Static<typeof AdminExportCustomerRequestSchema>

export const AdminExportCustomerResponseSchema = Type.Object(
  {
    transaction_id: Type.String({
      description: "The ID of the export customer workflow's transaction.",
    }),
  },
  {
    ref: 'AdminExportCustomerResponse',
    description: "The details of the customer export's workflow execution.",
  },
)

export type AdminExportCustomerResponse = Static<typeof AdminExportCustomerResponseSchema>

export const AdminExportInventoryItemResponseSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
    }),
  },
  {
    ref: 'AdminExportInventoryItemResponse',
    description: 'The response for initiating an export inventory items workflow.',
  },
)

export type AdminExportInventoryItemResponse = Static<typeof AdminExportInventoryItemResponseSchema>

export const AdminExportOrderResponseSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
    }),
  },
  { ref: 'AdminExportOrderResponse', description: 'The details of the order export.' },
)

export type AdminExportOrderResponse = Static<typeof AdminExportOrderResponseSchema>

export const AdminExportProductResponseSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
    }),
  },
  { ref: 'AdminExportProductResponse', description: 'The details of the product export.' },
)

export type AdminExportProductResponse = Static<typeof AdminExportProductResponseSchema>

export const AdminFileSchema = Type.Object(
  {
    id: Type.String({ description: "The file's ID." }),
    url: Type.String({ description: "The file's URL." }),
  },
  { ref: 'AdminFile', description: "A file's details." },
)

export type AdminFile = Static<typeof AdminFileSchema>

export const AdminFileListResponseSchema = Type.Object(
  { files: Type.Array(AdminFileSchema, { description: 'The list of uploaded files.' }) },
  { ref: 'AdminFileListResponse', description: 'The list of uploaded files.' },
)

export type AdminFileListResponse = Static<typeof AdminFileListResponseSchema>

export const AdminFileResponseSchema = Type.Object(
  { file: AdminFileSchema },
  { ref: 'AdminFileResponse', description: "A file's details." },
)

export type AdminFileResponse = Static<typeof AdminFileResponseSchema>

export const AdminFulfillmentProviderSchema = Type.Object(
  {
    id: Type.String({ description: "The provider's ID." }),
    is_enabled: Type.Boolean({ description: "The provider's is enabled." }),
  },
  { ref: 'AdminFulfillmentProvider', description: "The fulfillment provider's details." },
)

export type AdminFulfillmentProvider = Static<typeof AdminFulfillmentProviderSchema>

export const AdminFulfillmentAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    fulfillment_id: Type.String({
      description: 'The ID of the fulfillment that the address belongs to.',
    }),
    company: Type.String({ description: "The address's company." }),
    first_name: Type.String({ description: "The address's first name." }),
    last_name: Type.String({ description: "The address's last name." }),
    address_1: Type.String({ description: "The address's first line." }),
    address_2: Type.String({ description: "The address's second line." }),
    city: Type.String({ description: "The address's city." }),
    country_code: Type.String({ description: "The address's country code." }),
    province: Type.String({
      description: "The address's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    postal_code: Type.String({ description: "The address's postal code." }),
    phone: Type.String({ description: "The address's phone." }),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the address was deleted.',
    }),
  },
  { ref: 'AdminFulfillmentAddress', description: "An address's details." },
)

export type AdminFulfillmentAddress = Static<typeof AdminFulfillmentAddressSchema>

export const AdminFulfillmentItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    quantity: Type.Number({ description: "The item's quantity to be fulfilled." }),
    sku: Type.String({ description: "The item's SKU." }),
    barcode: Type.String({ description: "The item's barcode." }),
    line_item_id: Type.String({ description: "The ID of the order's line item to be fulfilled." }),
    inventory_item_id: Type.String({
      description: 'The ID of the inventory item of the underlying product variant.',
    }),
    fulfillment_id: Type.String({ description: 'The ID of the fulfillment the item belongs to.' }),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    deleted_at: Type.String({ format: 'date-time', description: 'The date the item was deleted.' }),
  },
  { ref: 'AdminFulfillmentItem', description: "The details of a fulfillment's item." },
)

export type AdminFulfillmentItem = Static<typeof AdminFulfillmentItemSchema>

export const AdminFulfillmentLabelSchema = Type.Object(
  {
    id: Type.String({ description: "The label's ID." }),
    tracking_number: Type.String({ description: "The label's tracking number." }),
    tracking_url: Type.String({ description: "The label's tracking URL." }),
    label_url: Type.String({ description: "The label's URL." }),
    fulfillment_id: Type.String({
      description: 'The ID of the fulfillment the label is associated with.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the label was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the label was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the label was deleted.',
    }),
  },
  { ref: 'AdminFulfillmentLabel', description: "The details of a fulfillmet's shipment label." },
)

export type AdminFulfillmentLabel = Static<typeof AdminFulfillmentLabelSchema>

export const AdminFulfillmentSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment's ID." }),
    location_id: Type.String({
      description: "The ID of the location the fulfillment's items are shipped from.",
    }),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider handling this fulfillment.',
    }),
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option this fulfillment is created for.',
    }),
    provider: AdminFulfillmentProviderSchema,
    delivery_address: AdminFulfillmentAddressSchema,
    items: Type.Array(AdminFulfillmentItemSchema, { description: "The fulfillment's items." }),
    labels: Type.Array(AdminFulfillmentLabelSchema, {
      description: "The fulfillment's shipment labels.",
    }),
    packed_at: Type.String({ description: 'The date the fulfillment was packed at.' }),
    shipped_at: Type.String({ description: 'The date the fulfillment was shipped at.' }),
    delivered_at: Type.String({ description: 'The date the fulfillment was delivered at.' }),
    canceled_at: Type.String({ description: 'The date the fulfillment was canceled at.' }),
    data: Type.Object(
      {},
      {
        description:
          "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was created at.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was updated at.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was deleted at.',
    }),
  },
  { ref: 'AdminFulfillment', description: "The fulfillment's details." },
)

export type AdminFulfillment = Static<typeof AdminFulfillmentSchema>

export const AdminFulfillmentProviderListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total count of items.' }),
    fulfillment_providers: Type.Array(AdminFulfillmentProviderSchema, {
      description: 'The list of fulfillment providers.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminFulfillmentProviderListResponse',
    description: 'The paginated list of fulfillment providers.',
  },
)

export type AdminFulfillmentProviderListResponse = Static<
  typeof AdminFulfillmentProviderListResponseSchema
>

export const AdminFulfillmentProviderOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment option's ID." }),
    is_return: Type.Boolean({ description: 'Whether the fulfillment option is used for returns.' }),
  },
  { ref: 'AdminFulfillmentProviderOption', description: "The fulfillment option's details." },
)

export type AdminFulfillmentProviderOption = Static<typeof AdminFulfillmentProviderOptionSchema>

export const AdminFulfillmentProviderOptionsListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    fulfillment_options: Type.Array(AdminFulfillmentProviderOptionSchema, {
      description: 'The list of fulfillment options.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminFulfillmentProviderOptionsListResponse',
    description: 'The paginated list of fulfillment options.',
  },
)

export type AdminFulfillmentProviderOptionsListResponse = Static<
  typeof AdminFulfillmentProviderOptionsListResponseSchema
>

export const AdminFulfillmentResponseSchema = Type.Object(
  { fulfillment: AdminFulfillmentSchema },
  { ref: 'AdminFulfillmentResponse', description: "A fulfillment's details." },
)

export type AdminFulfillmentResponse = Static<typeof AdminFulfillmentResponseSchema>

export const AdminStockLocationAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    address_1: Type.String({ description: "The address's first line." }),
    address_2: Type.String({ description: "The address's second line." }),
    company: Type.String({ description: "The address's company." }),
    country_code: Type.String({ description: "The address's country code.", examples: ['us'] }),
    city: Type.String({ description: "The address's city." }),
    phone: Type.String({ description: "The address's phone." }),
    postal_code: Type.String({ description: "The address's postal code." }),
    province: Type.String({
      description: "The address's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    metadata: Type.Object({}, { description: "The address's metadata." }),
  },
  { ref: 'AdminStockLocationAddress', description: 'The details of the stock location address.' },
)

export type AdminStockLocationAddress = Static<typeof AdminStockLocationAddressSchema>

export const AdminStockLocationSchema = Type.Object(
  {
    id: Type.String({ description: "The location's ID." }),
    name: Type.String({ description: "The location's name." }),
    address_id: Type.String({ description: 'The ID of the associated address.' }),
    address: Type.Optional(AdminStockLocationAddressSchema),
    sales_channels: Type.Optional(
      Type.Array(AdminSalesChannelSchema, {
        description: 'The sales channels associated with the location.',
      }),
    ),
    fulfillment_providers: Type.Optional(
      Type.Array(AdminFulfillmentProviderSchema, {
        description: 'The fulfillment providers associated with the location.',
      }),
    ),
    fulfillment_sets: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'The fulfillment sets associated with the location.',
      }),
    ),
    metadata: Type.Object({}, { description: 'Key-value pairs of custom data.' }),
  },
  { ref: 'AdminStockLocation', description: "The stock location's details." },
)

export type AdminStockLocation = Static<typeof AdminStockLocationSchema>

export const AdminGeoZoneSchema = Type.Object(
  {
    id: Type.String({ description: "The geo zone's ID." }),
    type: Type.Union(
      [
        Type.Literal('country'),
        Type.Literal('province'),
        Type.Literal('city'),
        Type.Literal('zip'),
      ],
      { description: "The geo zone's type." },
    ),
    country_code: Type.String({ description: "The geo zone's country code." }),
    province_code: Type.String({
      description: "The geo zone's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    city: Type.String({ description: "The geo zone's city." }),
    postal_expression: Type.Object({}, { description: "The geo zone's postal expression." }),
    created_at: Type.String({ format: 'date-time', description: "The geo zone's created at." }),
    updated_at: Type.String({ format: 'date-time', description: "The geo zone's updated at." }),
    deleted_at: Type.String({ format: 'date-time', description: "The geo zone's deleted at." }),
  },
  { ref: 'AdminGeoZone', description: "The geo zone's geo zones." },
)

export type AdminGeoZone = Static<typeof AdminGeoZoneSchema>

export const AdminShippingOptionTypeSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option's ID." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was deleted.',
    }),
    label: Type.String({ description: "The type's label." }),
    description: Type.String({ description: "The type's description." }),
    code: Type.String({ description: "The type's code." }),
    shipping_option_id: Type.String({ description: "The type's shipping option id." }),
  },
  { ref: 'AdminShippingOptionType', description: "The shipping option's details." },
)

export type AdminShippingOptionType = Static<typeof AdminShippingOptionTypeSchema>

export const AdminShippingOptionRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option rule's ID." }),
    attribute: Type.String({
      description: "The shipping option rule's attribute.",
      examples: ['is_return'],
    }),
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('in'),
        Type.Literal('lte'),
        Type.Literal('gte'),
        Type.Literal('nin'),
      ],
      { description: "The rule's operator." },
    ),
    value: Type.Union([
      Type.String({ description: "The shipping option rule's value.", examples: ['true'] }),
      Type.Array(
        Type.String({ description: 'A value of the shipping option rule.', examples: ['true'] }),
        { description: "The shipping option rule's values." },
      ),
    ]),
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option this rule is for.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option rule was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option rule was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option rule was deleted.',
    }),
  },
  { ref: 'AdminShippingOptionRule', description: "The shipping option rule's details." },
)

export type AdminShippingOptionRule = Static<typeof AdminShippingOptionRuleSchema>

export const AdminShippingOptionPriceRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The price rule's ID." }),
    value: Type.Union(
      [
        Type.String({ description: "The price rule's value." }),
        Type.Number({ description: "The price rule's value." }),
      ],
      { description: "The price rule's value." },
    ),
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('in'),
        Type.Literal('lte'),
        Type.Literal('gte'),
        Type.Literal('nin'),
      ],
      { description: "The price rule's operator." },
    ),
    attribute: Type.String({ description: "The price rule's attribute." }),
    price_id: Type.String({ description: 'The ID of the price this rule applies to.' }),
    priority: Type.Number({ description: "The price rule's priority." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price rule was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price rule was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price rule was deleted.',
    }),
  },
  {
    ref: 'AdminShippingOptionPriceRule',
    description: "The details of a shipping option price's rule.",
  },
)

export type AdminShippingOptionPriceRule = Static<typeof AdminShippingOptionPriceRuleSchema>

export const AdminShippingOptionPriceSchema = Type.Object(
  {
    price_rules: Type.Array(AdminShippingOptionPriceRuleSchema, {
      description: "The price's rules.",
    }),
    rules_count: Type.Number({ description: 'The number of rules the price has.' }),
    id: Type.String({ description: "The price's ID." }),
    title: Type.String({ description: "The price's title." }),
    currency_code: Type.String({ description: "The price's currency code.", examples: ['usd'] }),
    amount: Type.Number({ description: "The price's amount." }),
    raw_amount: Type.Object({}, { description: "The price's raw amount." }),
    min_quantity: Type.Number({
      description: 'The minimum quantity required in the cart for this price to apply.',
    }),
    max_quantity: Type.Number({
      description:
        "The maximum quantity that the cart's items must not surpass for this price to apply.",
    }),
    price_set_id: Type.String({ description: 'The ID of the price set this price belongs to.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price was deleted.',
    }),
  },
  { ref: 'AdminShippingOptionPrice', description: "The details of the shipping option's price." },
)

export type AdminShippingOptionPrice = Static<typeof AdminShippingOptionPriceSchema>

export const AdminShippingOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option's ID." }),
    name: Type.String({ description: "The shipping option's name." }),
    price_type: Type.Union([Type.Literal('calculated'), Type.Literal('flat')], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
    }),
    service_zone_id: Type.String({
      description: 'The ID of the service zone this option belongs to.',
    }),
    service_zone: Type.Object({}),
    provider_id: Type.String({
      description:
        'The ID of the provider handling fulfillments created from this shipping option.',
    }),
    provider: AdminFulfillmentProviderSchema,
    shipping_option_type_id: Type.String({
      description: 'The ID of the associated shipping option type.',
    }),
    type: AdminShippingOptionTypeSchema,
    shipping_profile_id: Type.String({ description: 'The ID of the associated shipping profile.' }),
    shipping_profile: AdminShippingProfileSchema,
    rules: Type.Array(AdminShippingOptionRuleSchema, {
      description: "The shipping option's rules.",
    }),
    prices: Type.Array(AdminShippingOptionPriceSchema, {
      description:
        "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
    }),
    data: Type.Object(
      {},
      {
        description:
          "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The shipping option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping option was deleted.',
    }),
  },
  { ref: 'AdminShippingOption', description: "The shipping option's details." },
)

export type AdminShippingOption = Static<typeof AdminShippingOptionSchema>

export const AdminServiceZoneSchema = Type.Object(
  {
    id: Type.String({ description: "The service zone's ID." }),
    name: Type.String({ description: "The service zone's name." }),
    fulfillment_set_id: Type.String({ description: "The service zone's fulfillment set id." }),
    fulfillment_set: Type.Object({}),
    geo_zones: Type.Array(AdminGeoZoneSchema, { description: "The service zone's geo zones." }),
    shipping_options: Type.Array(AdminShippingOptionSchema, {
      description: "The service zone's shipping options.",
    }),
    created_at: Type.String({ format: 'date-time', description: "The service zone's created at." }),
    updated_at: Type.String({ format: 'date-time', description: "The service zone's updated at." }),
    deleted_at: Type.String({ format: 'date-time', description: "The service zone's deleted at." }),
  },
  { ref: 'AdminServiceZone', description: "The shipping option's service zone." },
)

export type AdminServiceZone = Static<typeof AdminServiceZoneSchema>

export const AdminFulfillmentSetSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment set's ID." }),
    name: Type.String({ description: "The fulfillment set's name." }),
    type: Type.String({ description: "The fulfillment set's type." }),
    location: AdminStockLocationSchema,
    service_zones: Type.Array(AdminServiceZoneSchema, {
      description: "The fulfillment set's service zones.",
    }),
    created_at: Type.String({
      format: 'date-time',
      description: "The fulfillment set's created at.",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: "The fulfillment set's updated at.",
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: "The fulfillment set's deleted at.",
    }),
  },
  { ref: 'AdminFulfillmentSet', description: "The service zone's fulfillment set." },
)

export type AdminFulfillmentSet = Static<typeof AdminFulfillmentSetSchema>

export const AdminFulfillmentSetDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment set's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'fulfillment_set' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the fulfillment set was deleted.' }),
  },
  { ref: 'AdminFulfillmentSetDeleteResponse', description: 'The deletion details.' },
)

export type AdminFulfillmentSetDeleteResponse = Static<
  typeof AdminFulfillmentSetDeleteResponseSchema
>

export const AdminFulfillmentSetResponseSchema = Type.Object(
  { fulfillment_set: AdminFulfillmentSetSchema },
  { ref: 'AdminFulfillmentSetResponse', description: "The fulfillment set's details." },
)

export type AdminFulfillmentSetResponse = Static<typeof AdminFulfillmentSetResponseSchema>

export const AdminGetInviteAcceptParamsSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: "The invite's email." })),
    first_name: Type.Optional(Type.String({ description: "The invited user's first name." })),
    last_name: Type.Optional(Type.String({ description: "The invited user's last name." })),
  },
  { ref: 'AdminGetInviteAcceptParams', description: 'The details of the user to be created.' },
)

export type AdminGetInviteAcceptParams = Static<typeof AdminGetInviteAcceptParamsSchema>

export const AdminGiftCardSchema = Type.Object(
  {
    line_item: AdminOrderLineItemSchema,
    customer: AdminCustomerSchema,
    id: Type.String({ description: "The gift card's ID." }),
    code: Type.String({ description: "The gift card's code." }),
    status: Type.Union([Type.Literal('pending'), Type.Literal('redeemed')], {
      description: "The gift card's status.",
    }),
    value: Type.Number({ description: "The gift card's amount." }),
    currency_code: Type.String({
      description: "The gift card's currency code.",
      examples: ['usd'],
    }),
    customer_id: Type.String({
      description: 'The ID of the customer associated with the gift card.',
    }),
    reference_id: Type.String({ description: "The gift card's reference ID." }),
    note: Type.String({ description: "The gift card's note." }),
    reference: Type.String({ description: "The gift card's reference." }),
    expires_at: Type.String({ description: 'The date the gift card expires at.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the gift card was created at.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the gift card was updated at.',
    }),
  },
  { ref: 'AdminGiftCard', description: "The gift card's details." },
)

export type AdminGiftCard = Static<typeof AdminGiftCardSchema>

export const AdminGiftCardResponseSchema = Type.Object(
  { gift_card: AdminGiftCardSchema },
  { ref: 'AdminGiftCardResponse', description: "The gift card's details." },
)

export type AdminGiftCardResponse = Static<typeof AdminGiftCardResponseSchema>

export const AdminGiftCardsResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of gift cards to return.' }),
    offset: Type.Number({
      description: 'The number of gift cards to skip before retrieving the results.',
    }),
    count: Type.Number({ description: 'The total number of gift cards available.' }),
    gift_cards: Type.Array(AdminGiftCardSchema, { description: 'The list of gift cards.' }),
    estimate_count: Type.Optional(
      Type.Number({ description: "The gift card's estimate count.", deprecated: true }),
    ),
  },
  { ref: 'AdminGiftCardsResponse', description: 'The paginated list of gift cards.' },
)

export type AdminGiftCardsResponse = Static<typeof AdminGiftCardsResponseSchema>

export const AdminImportProductRequestSchema = Type.Object(
  {
    file: Type.Object(
      {},
      {
        description: 'A File to upload.',
        externalDocs: {
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File',
          description: 'Learn more about the File API',
        },
      },
    ),
  },
  { ref: 'AdminImportProductRequest', description: "The import's details." },
)

export type AdminImportProductRequest = Static<typeof AdminImportProductRequestSchema>

export const AdminImportProductResponseSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
    }),
    summary: Type.Object(
      {
        toCreate: Type.Number({
          description: 'The number of products that will be created by this import.',
        }),
        toUpdate: Type.Number({
          description: 'The number of products that will be updated by this import.',
        }),
      },
      { description: "The import's summary." },
    ),
  },
  { ref: 'AdminImportProductResponse', description: "The import process's details." },
)

export type AdminImportProductResponse = Static<typeof AdminImportProductResponseSchema>

export const AdminImportProductsSchema = Type.Object(
  {
    file_key: Type.String({
      description: 'The name of the file as stored in the configured File Module Provider.',
    }),
    originalname: Type.String({ description: "The file's original name." }),
    extension: Type.String({ description: "The file's extension.", examples: ['csv'] }),
    size: Type.Number({ description: "The file's size in bytes." }),
    mime_type: Type.String({ description: "The file's mime type.", examples: ['text/csv'] }),
  },
  { ref: 'AdminImportProducts', description: "The details of the product's import file." },
)

export type AdminImportProducts = Static<typeof AdminImportProductsSchema>

export const IndexInfoSchema = Type.Object(
  {
    id: Type.String({ description: "The index's ID." }),
    entity: Type.String({ description: "The index's entity." }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('error'),
        Type.Literal('done'),
        Type.Literal('processing'),
      ],
      { description: "The index's syncing or ingesting status." },
    ),
    fields: Type.Array(Type.String({ description: "The index's fields." }), {
      description: "The index's fields.",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the index was last updated.',
    }),
    last_synced_key: Type.String({ description: 'The key of the last index sync.' }),
  },
  { ref: 'IndexInfo', description: "The index's metadata information." },
)

export type IndexInfo = Static<typeof IndexInfoSchema>

export const AdminIndexDetailsResponseSchema = Type.Object(
  { metadata: Type.Array(IndexInfoSchema, { description: "The index's metadata." }) },
  { ref: 'AdminIndexDetailsResponse', description: "The index's metadata details." },
)

export type AdminIndexDetailsResponse = Static<typeof AdminIndexDetailsResponseSchema>

export const AdminIndexSyncPayloadSchema = Type.Object(
  {
    strategy: Type.Union([Type.Literal('full'), Type.Literal('reset')], {
      description:
        'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
    }),
  },
  { ref: 'AdminIndexSyncPayload', description: 'The details of the index sync.' },
)

export type AdminIndexSyncPayload = Static<typeof AdminIndexSyncPayloadSchema>

export const AdminInitializePaymentSessionSchema = Type.Object(
  {
    provider_id: Type.String({
      description: 'The ID of the payment provider to initialize the session with.',
      examples: ['pp_stripe_stripe'],
    }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Any data necessary for the payment provider to process the payment.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminInitializePaymentSession',
    description: 'The details of the payment session to initialize in the payment collection.',
  },
)

export type AdminInitializePaymentSession = Static<typeof AdminInitializePaymentSessionSchema>

export const AdminInitiateReceiveReturnSchema = Type.Object(
  {
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    description: Type.Optional(Type.String({ description: "The return's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminInitiateReceiveReturn', description: 'The return receival details.' },
)

export type AdminInitiateReceiveReturn = Static<typeof AdminInitiateReceiveReturnSchema>

export const AdminInitiateReturnRequestSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order the return belongs to.' }),
    location_id: Type.Optional(
      Type.String({ description: 'The ID of the location the items are returned to.' }),
    ),
    description: Type.Optional(Type.String({ description: "The return's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the customer a notification about the created return.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminInitiateReturnRequest', description: "The return's details." },
)

export type AdminInitiateReturnRequest = Static<typeof AdminInitiateReturnRequestSchema>

export const AdminInventoryItemResponseSchema = Type.Object(
  { inventory_item: AdminInventoryItemSchema },
  { ref: 'AdminInventoryItemResponse', description: "The inventory item's details." },
)

export type AdminInventoryItemResponse = Static<typeof AdminInventoryItemResponseSchema>

export const AdminRbacPolicySchema = Type.Object(
  {
    id: Type.String({ description: "The policy's ID." }),
    key: Type.String({ description: "The policy's key." }),
    resource: Type.String({
      description: 'The resource that the policy applies to.',
      examples: ['product'],
    }),
    operation: Type.String({
      description: 'The operation that the policy allows or denies.',
      examples: ['create'],
    }),
    name: Type.String({ description: "The policy's name. Used for display purposes." }),
    description: Type.String({ description: "The policy's description." }),
    metadata: Type.Object(
      {},
      { description: 'Key-value pairs that hold additional information about the policy.' },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the policy was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the policy was last updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the policy was deleted.',
    }),
  },
  { ref: 'AdminRbacPolicy', description: 'The details of an RBAC policy.' },
)

export type AdminRbacPolicy = Static<typeof AdminRbacPolicySchema>

export const AdminRbacRoleSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the RBAC role.' }),
    name: Type.String({ description: 'The name of the RBAC role.' }),
    description: Type.String({ description: 'The description of the RBAC role.' }),
    metadata: Type.Object(
      {},
      { description: 'Key-value pairs that hold additional information about the RBAC role.' },
    ),
    policies: Type.Optional(
      Type.Array(AdminRbacPolicySchema, { description: "The RBAC role's policies." }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the RBAC role was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the RBAC role was last updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the RBAC role was deleted.',
    }),
    scope: Type.Optional(
      Type.Object(
        {
          type: Type.String({
            description: "The type of the scope's entity, such as `organization`.",
          }),
          id: Type.String({ description: "The ID of the scope's entity, such as `org_123`." }),
        },
        { description: 'The scope the role is constrained to, if any.' },
      ),
    ),
  },
  { ref: 'AdminRbacRole', description: 'The details of an RBAC role.' },
)

export type AdminRbacRole = Static<typeof AdminRbacRoleSchema>

export const AdminInviteSchema = Type.Object(
  {
    id: Type.String({ description: "The invite's ID." }),
    email: Type.String({ format: 'email', description: "The invite's email." }),
    accepted: Type.Boolean({ description: 'Whether the invite has been accepted.' }),
    token: Type.Optional(Type.String({ description: "The invite's token." })),
    expires_at: Type.String({ format: 'date-time', description: "The invite's expiry date." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The invite's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the invite was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the invite was updated.',
    }),
    rbac_roles: Type.Optional(
      Type.Array(AdminRbacRoleSchema, { description: 'The roles of the invited user.' }),
    ),
  },
  { ref: 'AdminInvite', description: "The invite's details." },
)

export type AdminInvite = Static<typeof AdminInviteSchema>

export const AdminInviteResponseSchema = Type.Object(
  { invite: AdminInviteSchema },
  { ref: 'AdminInviteResponse', description: "The invite's details." },
)

export type AdminInviteResponse = Static<typeof AdminInviteResponseSchema>

export const AdminLayoutConfigurationSchema = Type.Object(
  {
    id: Type.String({ description: "The layout configuration's ID." }),
    zone: Type.String({ description: "The layout configuration's zone." }),
    user_id: Type.String({
      description: 'The ID of the user who created the layout configuration.',
    }),
    is_system_default: Type.Boolean({
      description: 'Whether the layout configuration is a system default.',
    }),
    configuration: Type.Object(
      {
        widgets: Type.Record(
          Type.String(),
          Type.Object({
            hidden: Type.Optional(Type.Boolean({ description: 'Whether the widget is hidden.' })),
            section: Type.Optional(
              Type.String({ description: 'The section of the layout where the widget is placed.' }),
            ),
            order: Type.Optional(Type.Number({ description: "The widget's order." })),
          }),
          {
            description:
              "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
          },
        ),
      },
      { description: "The configuration's details." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the layout configuration was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the layout configuration was last updated.',
    }),
  },
  { ref: 'AdminLayoutConfiguration', description: "The layout configuration's details." },
)

export type AdminLayoutConfiguration = Static<typeof AdminLayoutConfigurationSchema>

export const AdminLayoutConfigurationResponseSchema = Type.Object(
  {
    personal_configuration: AdminLayoutConfigurationSchema,
    default_configuration: AdminLayoutConfigurationSchema,
    active_scope: Type.Union([Type.Literal('default'), Type.Literal('personal')], {
      description: 'The active scope of the layout configuration.',
    }),
  },
  {
    ref: 'AdminLayoutConfigurationResponse',
    description: 'The details for a layout configuration response.',
  },
)

export type AdminLayoutConfigurationResponse = Static<typeof AdminLayoutConfigurationResponseSchema>

export const AdminLinkPriceListProductsSchema = Type.Object(
  {
    remove: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of a product.' }), {
        description: 'The products to remove from the price list.',
      }),
    ),
  },
  { ref: 'AdminLinkPriceListProducts', description: 'The products removal details.' },
)

export type AdminLinkPriceListProducts = Static<typeof AdminLinkPriceListProductsSchema>

export const AdminLinkProductOptionWithValuesSchema = Type.Object(
  {
    id: Type.String({ description: "The option's ID." }),
    value_ids: Type.Array(Type.String({ description: "The value's ID." }), {
      description: 'The values to add to the product.',
    }),
  },
  {
    ref: 'AdminLinkProductOptionWithValues',
    description: 'The details for linking a product option with its values.',
  },
)

export type AdminLinkProductOptionWithValues = Static<typeof AdminLinkProductOptionWithValuesSchema>

export const AdminUpdateProductOptionValuesSchema = Type.Object(
  {
    product_option_id: Type.String({ description: 'The ID of the product option to update.' }),
    add: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String({ description: 'The value to add to the product option.' }),
          Type.Object(
            { value: Type.String({ description: 'The value to add to the product option.' }) },
            { description: 'The details of the value to add to the product option.' },
          ),
        ]),
        { description: 'The values to add to the product option.' },
      ),
    ),
    remove: Type.Optional(
      Type.Array(
        Type.String({ description: 'The ID of the value to remove from the product option.' }),
        { description: 'The values to remove from the product option.' },
      ),
    ),
  },
  {
    ref: 'AdminUpdateProductOptionValues',
    description: "The details to update a product option's values.",
  },
)

export type AdminUpdateProductOptionValues = Static<typeof AdminUpdateProductOptionValuesSchema>

export const AdminLinkProductOptionsSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String({ description: 'The details of the product option to add.' }),
          AdminCreateProductOptionSchema,
          AdminLinkProductOptionWithValuesSchema,
        ]),
        { description: 'The options to add to the product.' },
      ),
    ),
    remove: Type.Optional(
      Type.Array(Type.String({ description: 'The ID of the product option to remove.' }), {
        description: 'The IDs of the product options to remove from the product.',
      }),
    ),
    update: Type.Optional(
      Type.Array(AdminUpdateProductOptionValuesSchema, { description: "The product's update." }),
    ),
  },
  {
    ref: 'AdminLinkProductOptions',
    description: 'The details of linking product options to a product.',
  },
)

export type AdminLinkProductOptions = Static<typeof AdminLinkProductOptionsSchema>

export const AdminLocaleSchema = Type.Object(
  {
    code: Type.String({ description: "The locale's code in BCP 47 format.", examples: ['fr-FR'] }),
    name: Type.String({ description: "The locale's display name." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time at which the locale was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time at which the locale was last updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date and time at which the locale was deleted.',
    }),
  },
  { ref: 'AdminLocale', description: "The locale's details." },
)

export type AdminLocale = Static<typeof AdminLocaleSchema>

export const AdminLocaleListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of locales returned.' }),
    offset: Type.Number({
      description: 'The number of locales skipped before retrieving the returned locales.',
    }),
    count: Type.Number({ description: 'The total number of locales matching the query.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    locales: Type.Array(AdminLocaleSchema, { description: 'The list of locales.' }),
  },
  { ref: 'AdminLocaleListResponse', description: 'The list of locales with pagination details.' },
)

export type AdminLocaleListResponse = Static<typeof AdminLocaleListResponseSchema>

export const AdminLocaleResponseSchema = Type.Object(
  { locale: AdminLocaleSchema },
  { ref: 'AdminLocaleResponse', description: "The locale's details." },
)

export type AdminLocaleResponse = Static<typeof AdminLocaleResponseSchema>

export const AdminMarkOrderFulfillmentAsDeliveredSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
      }),
    ),
  },
  {
    ref: 'AdminMarkOrderFulfillmentAsDelivered',
    description: 'The details of marking an order fulfillment as delivered.',
  },
)

export type AdminMarkOrderFulfillmentAsDelivered = Static<
  typeof AdminMarkOrderFulfillmentAsDeliveredSchema
>

export const AdminMarkPaymentCollectionAsPaidSchema = Type.Object(
  {
    order_id: Type.String({
      description: 'The ID of the order associated with the payment collection.',
    }),
    provider_id: Type.Optional(
      Type.String({
        description:
          'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
      }),
    ),
  },
  { ref: 'AdminMarkPaymentCollectionAsPaid', description: 'The payment details.' },
)

export type AdminMarkPaymentCollectionAsPaid = Static<typeof AdminMarkPaymentCollectionAsPaidSchema>

export const AdminModuleSchema = Type.Object(
  {
    key: Type.String({
      description: "The module's key, such as `rbac` or a custom module's name.",
    }),
  },
  { ref: 'AdminModule', description: 'A module installed in the Medusa application.' },
)

export type AdminModule = Static<typeof AdminModuleSchema>

export const AdminModulesListResponseSchema = Type.Object(
  {
    modules: Type.Array(AdminModuleSchema, {
      description: 'The modules installed in the Medusa application.',
    }),
  },
  { ref: 'AdminModulesListResponse', description: 'The list of installed modules.' },
)

export type AdminModulesListResponse = Static<typeof AdminModulesListResponseSchema>

export const AdminNotificationSchema = Type.Object(
  {
    id: Type.String({ description: "The notification's ID." }),
    to: Type.String({
      description:
        'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
    }),
    channel: Type.String({
      description: 'Through which channel is the notification sent through.',
      examples: ['email'],
    }),
    template: Type.String({
      description:
        "The ID of the template in a third-party service used as the notification's shape.",
    }),
    data: Type.Optional(
      Type.Object({}, { description: 'Data payload to send with the notification.' }),
    ),
    trigger_type: Type.Optional(
      Type.String({
        description: 'What triggered this notification.',
        examples: ['order.created'],
      }),
    ),
    resource_id: Type.Optional(
      Type.String({
        description:
          'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The type of the resource that triggered the notification.',
        examples: ['order'],
      }),
    ),
    receiver_id: Type.Optional(
      Type.String({
        description: "The ID of the user or customer that's receiving this notification.",
      }),
    ),
    original_notification_id: Type.Optional(
      Type.String({
        description: 'The ID of the original notification, if this notification is resent.',
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'The ID of the notification in an external or third-party system.',
      }),
    ),
    provider_id: Type.String({
      description: 'The ID of the provider used to send the notification.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the notification was created.',
    }),
  },
  { ref: 'AdminNotification', description: "The notification's details." },
)

export type AdminNotification = Static<typeof AdminNotificationSchema>

export const AdminNotificationListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total count of items.' }),
    notifications: Type.Array(AdminNotificationSchema, {
      description: 'The list of notifications.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminNotificationListResponse', description: 'The paginated list of notifications.' },
)

export type AdminNotificationListResponse = Static<typeof AdminNotificationListResponseSchema>

export const AdminNotificationResponseSchema = Type.Object(
  { notification: AdminNotificationSchema },
  { ref: 'AdminNotificationResponse', description: "The notification's details." },
)

export type AdminNotificationResponse = Static<typeof AdminNotificationResponseSchema>

export const AdminOrderChangeResponseSchema = Type.Object(
  { order_change: AdminOrderChangeSchema },
  { ref: 'AdminOrderChangeResponse', description: 'The details of the order change.' },
)

export type AdminOrderChangeResponse = Static<typeof AdminOrderChangeResponseSchema>

export const AdminOrderChangesResponseSchema = Type.Object(
  { order_changes: Type.Array(AdminOrderChangeSchema, { description: "An order's changes." }) },
  { ref: 'AdminOrderChangesResponse', description: "The details of an order's changes." },
)

export type AdminOrderChangesResponse = Static<typeof AdminOrderChangesResponseSchema>

export const AdminOrderEditPreviewResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema },
  { ref: 'AdminOrderEditPreviewResponse', description: 'The preview of an order edit.' },
)

export type AdminOrderEditPreviewResponse = Static<typeof AdminOrderEditPreviewResponseSchema>

export const AdminOrderEditResponseSchema = Type.Object(
  { order_change: AdminOrderChangeSchema },
  { ref: 'AdminOrderEditResponse', description: "An order edit's details." },
)

export type AdminOrderEditResponse = Static<typeof AdminOrderEditResponseSchema>

export const AdminOrderItemSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order this item belongs to.' }),
    item_id: Type.String({ description: 'The ID of the associated line item.' }),
    version: Type.Number({ description: "The order item's version." }),
    history: Type.Object(
      {
        version: Type.Object(
          {
            from: Type.Number({ description: 'The original version.' }),
            to: Type.Number({ description: 'The new version.' }),
          },
          { description: 'The version changes of the item.' },
        ),
      },
      { description: "The order item's history." },
    ),
    item: AdminOrderLineItemSchema,
  },
  { ref: 'AdminOrderItem', description: "The order item's details." },
)

export type AdminOrderItem = Static<typeof AdminOrderItemSchema>

export const AdminOrderPreviewResponseSchema = Type.Object(
  { order: AdminOrderPreviewSchema },
  { ref: 'AdminOrderPreviewResponse', description: 'The preview of an order.' },
)

export type AdminOrderPreviewResponse = Static<typeof AdminOrderPreviewResponseSchema>

export const AdminOrderResponseSchema = Type.Object(
  { order: AdminOrderSchema },
  { ref: 'AdminOrderResponse', description: "An order's details." },
)

export type AdminOrderResponse = Static<typeof AdminOrderResponseSchema>

export const AdminOrderReturnResponseSchema = Type.Object(
  { order: OrderSchema, return: AdminReturnSchema },
  { ref: 'AdminOrderReturnResponse', description: 'The order return details.' },
)

export type AdminOrderReturnResponse = Static<typeof AdminOrderReturnResponseSchema>

export const AdminPaymentCollectionResponseSchema = Type.Object(
  { payment_collection: AdminPaymentCollectionSchema },
  { ref: 'AdminPaymentCollectionResponse', description: "The payment collection's details." },
)

export type AdminPaymentCollectionResponse = Static<typeof AdminPaymentCollectionResponseSchema>

export const AdminPaymentResponseSchema = Type.Object(
  { payment: AdminPaymentSchema },
  { ref: 'AdminPaymentResponse', description: "The payment's details." },
)

export type AdminPaymentResponse = Static<typeof AdminPaymentResponseSchema>

export const AdminPluginSchema = Type.Object(
  { name: Type.String({ description: "The plugin's name." }) },
  { ref: 'AdminPlugin', description: "The plugin's details." },
)

export type AdminPlugin = Static<typeof AdminPluginSchema>

export const AdminPluginsListResponseSchema = Type.Object(
  { plugins: Type.Array(AdminPluginSchema, { description: 'The list of plugins.' }) },
  { ref: 'AdminPluginsListResponse', description: 'The list of plugins.' },
)

export type AdminPluginsListResponse = Static<typeof AdminPluginsListResponseSchema>

export const AdminPostCancelClaimReqSchemaSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description: "Whether to send the customer a notification about the claim's cancelation.",
      }),
    ),
  },
  { ref: 'AdminPostCancelClaimReqSchema', description: 'The details of canceling a claim.' },
)

export type AdminPostCancelClaimReqSchema = Static<typeof AdminPostCancelClaimReqSchemaSchema>

export const AdminPostCancelExchangeReqSchemaSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          "Whether to send a notification to the customer about the exchange's cancelation.",
      }),
    ),
  },
  { ref: 'AdminPostCancelExchangeReqSchema', description: 'The details of canceling an exchange.' },
)

export type AdminPostCancelExchangeReqSchema = Static<typeof AdminPostCancelExchangeReqSchemaSchema>

export const AdminPostCancelReturnReqSchemaSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description: "Whether to send the customer a notification about the return's cancelation.",
      }),
    ),
  },
  { ref: 'AdminPostCancelReturnReqSchema', description: 'The details of canceling a return.' },
)

export type AdminPostCancelReturnReqSchema = Static<typeof AdminPostCancelReturnReqSchemaSchema>

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the associated return reason.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminPostExchangesRequestItemsReturnActionReqSchema',
    description: 'The details to update in an inbound (returned) item.',
  },
)

export type AdminPostExchangesRequestItemsReturnActionReqSchema = Static<
  typeof AdminPostExchangesRequestItemsReturnActionReqSchemaSchema
>

export const AdminPostOrderEditsAddItemsReqSchemaSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            variant_id: Type.String({ description: 'The ID of the associated product variant.' }),
            quantity: Type.Number({ description: "The item's quantity." }),
            unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
            allow_backorder: Type.Optional(
              Type.Boolean({
                description:
                  "Whether the item can be added even if there's no available invenotory quantity of the variant.",
              }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description: "The item's metadata, can hold custom key-value pairs.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
            ),
            compare_at_unit_price: Type.Optional(
              Type.Number({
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
  {
    ref: 'AdminPostOrderEditsAddItemsReqSchema',
    description: 'The details of items to be edited.',
  },
)

export type AdminPostOrderEditsAddItemsReqSchema = Static<
  typeof AdminPostOrderEditsAddItemsReqSchemaSchema
>

export const AdminPostOrderEditsItemsActionReqSchemaSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
  },
  {
    ref: 'AdminPostOrderEditsItemsActionReqSchema',
    description: 'The details to update in the item.',
  },
)

export type AdminPostOrderEditsItemsActionReqSchema = Static<
  typeof AdminPostOrderEditsItemsActionReqSchemaSchema
>

export const AdminPostOrderEditsReqSchemaSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order this edit is for.' }),
    description: Type.Optional(Type.String({ description: "The order edit's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order edit's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminPostOrderEditsReqSchema', description: "The order edit's details." },
)

export type AdminPostOrderEditsReqSchema = Static<typeof AdminPostOrderEditsReqSchemaSchema>

export const AdminPostOrderEditsShippingActionReqSchemaSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set a custom price for the shipping method.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order edit's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminPostOrderEditsShippingActionReqSchema',
    description: "The shipping method's details.",
  },
)

export type AdminPostOrderEditsShippingActionReqSchema = Static<
  typeof AdminPostOrderEditsShippingActionReqSchemaSchema
>

export const AdminPostOrderEditsShippingReqSchemaSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set a custom price for the shipping method.' }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminPostOrderEditsShippingReqSchema', description: "The shipping method's details." },
)

export type AdminPostOrderEditsShippingReqSchema = Static<
  typeof AdminPostOrderEditsShippingReqSchemaSchema
>

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = Type.Object(
  {
    quantity: Type.Number({ description: "The item's quantity." }),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  {
    ref: 'AdminPostOrderEditsUpdateItemQuantityReqSchema',
    description: "The order item's details to update.",
  },
)

export type AdminPostOrderEditsUpdateItemQuantityReqSchema = Static<
  typeof AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema
>

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
  },
  {
    ref: 'AdminPostReturnsDismissItemsActionReqSchema',
    description: 'The details to update of the damaged item.',
  },
)

export type AdminPostReturnsDismissItemsActionReqSchema = Static<
  typeof AdminPostReturnsDismissItemsActionReqSchemaSchema
>

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
  },
  {
    ref: 'AdminPostReturnsReceiveItemsActionReqSchema',
    description: 'The details of the received item.',
  },
)

export type AdminPostReturnsReceiveItemsActionReqSchema = Static<
  typeof AdminPostReturnsReceiveItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the associated return reason.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminPostReturnsRequestItemsActionReqSchema',
    description: 'The details to update in the item.',
  },
)

export type AdminPostReturnsRequestItemsActionReqSchema = Static<
  typeof AdminPostReturnsRequestItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsReqSchemaSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: "The item's ID." }),
            quantity: Type.Number({ description: "The item's quantity." }),
            description: Type.Optional(Type.String({ description: "The item's description." })),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
            reason_id: Type.Optional(
              Type.String({ description: 'The ID of the associated return reason.' }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description: "The item's metadata, can hold custom key-value pairs.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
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
  { ref: 'AdminPostReturnsRequestItemsReqSchema', description: "The items' details." },
)

export type AdminPostReturnsRequestItemsReqSchema = Static<
  typeof AdminPostReturnsRequestItemsReqSchemaSchema
>

export const AdminPostReturnsShippingReqSchemaSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set the price of the shipping method.' }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The exchange's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminPostReturnsShippingReqSchema', description: "The shipping method's details." },
)

export type AdminPostReturnsShippingReqSchema = Static<
  typeof AdminPostReturnsShippingReqSchemaSchema
>

export const AdminPriceListPriceSchema = Type.Object(
  {
    variant_id: Type.String({
      description: 'The ID of the product variant this price list is for.',
    }),
    rules: Type.Object({}, { description: "The price's rules." }),
    id: Type.String({ description: "The price's ID." }),
    title: Type.String({ description: "The price's title." }),
    currency_code: Type.String({ description: "The price's currency code.", examples: ['usd'] }),
    amount: Type.Number({ description: "The price's amount." }),
    raw_amount: Type.Object({}, { description: "The price's raw amount." }),
    min_quantity: Type.Number({
      description:
        'The minimum quantity that must be available in the cart for the price to be applied.',
    }),
    max_quantity: Type.Number({
      description:
        'The maximum quantity allowed to be available in the cart for the price to be applied.',
    }),
    price_set_id: Type.String({ description: 'The ID of the price set this price belongs to.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price was deleted.',
    }),
  },
  { ref: 'AdminPriceListPrice', description: "The details of a price list's price." },
)

export type AdminPriceListPrice = Static<typeof AdminPriceListPriceSchema>

export const AdminPriceListSchema = Type.Object(
  {
    id: Type.String({ description: "The price list's ID." }),
    title: Type.String({ description: "The price list's title." }),
    description: Type.String({ description: "The price list's description." }),
    rules: Type.Object({}, { description: "The price list's rules." }),
    starts_at: Type.String({ description: 'The date the price list starts.' }),
    ends_at: Type.String({ description: 'The date the price list ends.' }),
    status: Type.Union([Type.Literal('draft'), Type.Literal('active')], {
      description: "The price list's status.",
    }),
    type: Type.Union([Type.Literal('sale'), Type.Literal('override')], {
      description: "The price list's type.",
    }),
    prices: Type.Array(AdminPriceListPriceSchema, { description: "The price list's prices." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price list was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price list was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price list was deleted.',
    }),
    metadata: Type.Object({}, { description: 'Key-value pairs of custom data.' }),
  },
  { ref: 'AdminPriceList', description: "The price list's details." },
)

export type AdminPriceList = Static<typeof AdminPriceListSchema>

export const AdminPriceListBatchResponseSchema = Type.Object(
  {
    created: Type.Array(AdminPriceSchema, { description: 'The created prices.' }),
    updated: Type.Array(AdminPriceSchema, { description: 'The updated prices.' }),
    deleted: Type.Object(
      {
        ids: Type.Array(Type.String({ description: "A price's ID." }), {
          description: 'The IDs of the deleted prices.',
        }),
        object: Type.Optional(
          Type.String({ description: 'The name of the deleted object.', default: 'price' }),
        ),
        deleted: Type.Boolean({ description: 'Whether the prices were deleted.' }),
      },
      { description: 'The details of the deleted prices.' },
    ),
  },
  {
    ref: 'AdminPriceListBatchResponse',
    description: 'The details of the created, updated, and deleted prices in a price list.',
  },
)

export type AdminPriceListBatchResponse = Static<typeof AdminPriceListBatchResponseSchema>

export const AdminPriceListDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The price list's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'price_list' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the price list was deleted.' }),
  },
  { ref: 'AdminPriceListDeleteResponse', description: 'The details of the deleted price list.' },
)

export type AdminPriceListDeleteResponse = Static<typeof AdminPriceListDeleteResponseSchema>

export const AdminPriceListListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    price_lists: Type.Array(AdminPriceListSchema, { description: 'The list of price lists.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminPriceListListResponse', description: 'The paginated list of price lists.' },
)

export type AdminPriceListListResponse = Static<typeof AdminPriceListListResponseSchema>

export const AdminPriceListPriceListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of prices to return.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the prices.',
    }),
    count: Type.Number({ description: 'The maximum number of prices available.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    prices: Type.Array(AdminPriceSchema, {
      description: 'The list of prices associated with the price list.',
    }),
  },
  {
    ref: 'AdminPriceListPriceListResponse',
    description: 'The list of prices associated with a price list.',
  },
)

export type AdminPriceListPriceListResponse = Static<typeof AdminPriceListPriceListResponseSchema>

export const AdminPriceListResponseSchema = Type.Object(
  { price_list: AdminPriceListSchema },
  { ref: 'AdminPriceListResponse', description: "The price list's details." },
)

export type AdminPriceListResponse = Static<typeof AdminPriceListResponseSchema>

export const AdminPricePreferenceSchema = Type.Object(
  {
    id: Type.String({ description: "The price preference's ID." }),
    attribute: Type.String({
      description: "The price preference's attribute.",
      examples: ['region_id'],
    }),
    value: Type.String({ description: "The price preference's value.", examples: ['reg_123'] }),
    is_tax_inclusive: Type.Boolean({
      description: 'Whether prices matching this preference include taxes.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the price preference was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the price preference was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the price preference was deleted.',
    }),
  },
  { ref: 'AdminPricePreference', description: "The price preference's details." },
)

export type AdminPricePreference = Static<typeof AdminPricePreferenceSchema>

export const AdminPricePreferenceDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The price preference's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'price_preference' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the price preference was deleted.' }),
  },
  {
    ref: 'AdminPricePreferenceDeleteResponse',
    description: 'The details of the deleted price preference.',
  },
)

export type AdminPricePreferenceDeleteResponse = Static<
  typeof AdminPricePreferenceDeleteResponseSchema
>

export const AdminPricePreferenceListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total count of items.' }),
    price_preferences: Type.Array(AdminPricePreferenceSchema, {
      description: 'The list of price preferences.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminPricePreferenceListResponse',
    description: 'The paginated list of price preferences.',
  },
)

export type AdminPricePreferenceListResponse = Static<typeof AdminPricePreferenceListResponseSchema>

export const AdminPricePreferenceResponseSchema = Type.Object(
  { price_preference: AdminPricePreferenceSchema },
  { ref: 'AdminPricePreferenceResponse', description: "The price preference's details." },
)

export type AdminPricePreferenceResponse = Static<typeof AdminPricePreferenceResponseSchema>

export const AdminProductCategoryDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product category's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'product_category' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the product category was deleted.' }),
  },
  {
    ref: 'AdminProductCategoryDeleteResponse',
    description: 'The details of deleting the category.',
  },
)

export type AdminProductCategoryDeleteResponse = Static<
  typeof AdminProductCategoryDeleteResponseSchema
>

export const AdminProductCategoryListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    product_categories: Type.Array(AdminProductCategorySchema, {
      description: 'The list of product categories.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AdminProductCategoryListResponse',
    description: 'The paginated list of product categories.',
  },
)

export type AdminProductCategoryListResponse = Static<typeof AdminProductCategoryListResponseSchema>

export const AdminProductCategoryResponseSchema = Type.Object(
  { product_category: AdminProductCategorySchema },
  { ref: 'AdminProductCategoryResponse', description: "The product category's details." },
)

export type AdminProductCategoryResponse = Static<typeof AdminProductCategoryResponseSchema>

export const AdminProductDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'product' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the product was deleted.' }),
  },
  { ref: 'AdminProductDeleteResponse', description: 'The details of the product deletion.' },
)

export type AdminProductDeleteResponse = Static<typeof AdminProductDeleteResponseSchema>

export const AdminProductOptionDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product option's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'product_option' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the product option was deleted.' }),
    parent: Type.Optional(AdminProductSchema),
  },
  {
    ref: 'AdminProductOptionDeleteResponse',
    description: 'The details of the product option deletion.',
  },
)

export type AdminProductOptionDeleteResponse = Static<typeof AdminProductOptionDeleteResponseSchema>

export const AdminProductOptionResponseSchema = Type.Object(
  { product_option: AdminProductOptionSchema },
  { ref: 'AdminProductOptionResponse', description: "The product option's details." },
)

export type AdminProductOptionResponse = Static<typeof AdminProductOptionResponseSchema>

export const AdminProductOptionValueDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the deleted product option value.' }),
    object: Type.Optional(
      Type.String({
        description: 'The name of the deleted object.',
        default: 'product_option_value',
      }),
    ),
    deleted: Type.Boolean({ description: 'Whether the Product Option Value was deleted.' }),
    parent: Type.Optional(AdminProductOptionSchema),
  },
  {
    ref: 'AdminProductOptionValueDeleteResponse',
    description: 'The details of the product option value deletion.',
  },
)

export type AdminProductOptionValueDeleteResponse = Static<
  typeof AdminProductOptionValueDeleteResponseSchema
>

export const AdminProductOptionValueResponseSchema = Type.Object(
  { product_option_value: AdminProductOptionValueSchema },
  { ref: 'AdminProductOptionValueResponse', description: 'The details of a product option value.' },
)

export type AdminProductOptionValueResponse = Static<typeof AdminProductOptionValueResponseSchema>

export const AdminProductResponseSchema = Type.Object(
  { product: AdminProductSchema },
  { ref: 'AdminProductResponse', description: "The product's details." },
)

export type AdminProductResponse = Static<typeof AdminProductResponseSchema>

export const AdminProductTagDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product tag's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'product_tag' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the product tag was deleted.' }),
  },
  { ref: 'AdminProductTagDeleteResponse', description: 'The details of the product tag deletion.' },
)

export type AdminProductTagDeleteResponse = Static<typeof AdminProductTagDeleteResponseSchema>

export const AdminProductTagListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    product_tags: Type.Array(AdminProductTagSchema, { description: 'The list of product tags.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminProductTagListResponse', description: 'The paginated list of product tags.' },
)

export type AdminProductTagListResponse = Static<typeof AdminProductTagListResponseSchema>

export const AdminProductTagResponseSchema = Type.Object(
  { product_tag: AdminProductTagSchema },
  { ref: 'AdminProductTagResponse', description: "The product tag's details." },
)

export type AdminProductTagResponse = Static<typeof AdminProductTagResponseSchema>

export const AdminProductTypeDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product type's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'product_type' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the product type was deleted.' }),
  },
  {
    ref: 'AdminProductTypeDeleteResponse',
    description: 'The details of the product type deletion.',
  },
)

export type AdminProductTypeDeleteResponse = Static<typeof AdminProductTypeDeleteResponseSchema>

export const AdminProductTypeListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    product_types: Type.Array(AdminProductTypeSchema, {
      description: 'The list of product types.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminProductTypeListResponse', description: 'The paginated list of product types.' },
)

export type AdminProductTypeListResponse = Static<typeof AdminProductTypeListResponseSchema>

export const AdminProductTypeResponseSchema = Type.Object(
  { product_type: AdminProductTypeSchema },
  { ref: 'AdminProductTypeResponse', description: "The product type's details." },
)

export type AdminProductTypeResponse = Static<typeof AdminProductTypeResponseSchema>

export const AdminProductVariantDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The product variant's ID." }),
    object: Type.String({ description: 'The name of the deleted object.' }),
    deleted: Type.Boolean({ description: 'Whether the product variant was deleted.' }),
    parent: Type.Optional(AdminProductSchema),
  },
  {
    ref: 'AdminProductVariantDeleteResponse',
    description: "The details of the product variant's deletion.",
  },
)

export type AdminProductVariantDeleteResponse = Static<
  typeof AdminProductVariantDeleteResponseSchema
>

export const AdminProductVariantInventoryLinkSchema = Type.Object(
  {
    Product: Type.Object(
      { variant_id: Type.String({ description: 'The ID of the product variant.' }) },
      { description: "The product variant's details." },
    ),
    Inventory: Type.Object(
      { inventory_item_id: Type.String({ description: 'The ID of the inventory item.' }) },
      { description: "The inventory item's details." },
    ),
  },
  {
    ref: 'AdminProductVariantInventoryLink',
    description: 'A created association between a product variant and an inventory item.',
  },
)

export type AdminProductVariantInventoryLink = Static<typeof AdminProductVariantInventoryLinkSchema>

export const AdminProductVariantInventoryBatchResponseSchema = Type.Object(
  {
    created: Type.Union([
      AdminProductVariantInventoryLinkSchema,
      Type.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The created associations between product variants and inventory items.',
      }),
    ]),
    updated: Type.Union([
      AdminProductVariantInventoryLinkSchema,
      Type.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The updated associations between product variants and inventory items.',
      }),
    ]),
    deleted: Type.Union([
      AdminProductVariantInventoryLinkSchema,
      Type.Array(AdminProductVariantInventoryLinkSchema, {
        description: 'The deleted associations between product variants and inventory items.',
      }),
    ]),
  },
  {
    ref: 'AdminProductVariantInventoryBatchResponse',
    description:
      'The created, updated, and deleted associations between variants and inventory items.',
  },
)

export type AdminProductVariantInventoryBatchResponse = Static<
  typeof AdminProductVariantInventoryBatchResponseSchema
>

export const AdminProductVariantInventoryLinkDeleteResponseSchema = Type.Object(
  {
    id: AdminProductVariantInventoryLinkSchema,
    object: Type.Optional(
      Type.String({
        description: 'The name of the deleted object.',
        default: 'variant-inventory-item-link',
      }),
    ),
    deleted: Type.Boolean({ description: 'Whether the association was deleted.' }),
    parent: AdminProductVariantSchema,
  },
  {
    ref: 'AdminProductVariantInventoryLinkDeleteResponse',
    description:
      'The details of the deleted associated between a product variant and an inventory item.',
  },
)

export type AdminProductVariantInventoryLinkDeleteResponse = Static<
  typeof AdminProductVariantInventoryLinkDeleteResponseSchema
>

export const AdminProductVariantResponseSchema = Type.Object(
  { variant: AdminProductVariantSchema },
  { ref: 'AdminProductVariantResponse', description: "The product variant's details." },
)

export type AdminProductVariantResponse = Static<typeof AdminProductVariantResponseSchema>

export const AdminPromotionSchema = Type.Object(
  {
    application_method: Type.Optional(AdminApplicationMethodSchema),
    rules: Type.Optional(
      Type.Array(AdminPromotionRuleSchema, { description: "The promotion's rules." }),
    ),
    id: Type.String({ description: "The promotion's ID." }),
    code: Type.Optional(Type.String({ description: "The promotion's code.", examples: ['OFF50'] })),
    type: Type.Optional(
      Type.Union([Type.Literal('standard'), Type.Literal('buyget')], {
        description: "The promotion's type.",
      }),
    ),
    is_automatic: Type.Optional(
      Type.Boolean({
        description:
          "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
      }),
    ),
    campaign_id: Type.Optional(
      Type.String({ description: 'The ID of the campaign this promotion belongs to.' }),
    ),
    campaign: Type.Optional(AdminCampaignSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the promotion was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the promotion was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the promotion was deleted.',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('active'), Type.Literal('inactive')], {
        description: "The promotion's status.",
      }),
    ),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
      }),
    ),
    limit: Type.Optional(
      Type.Number({ description: 'The limit of times the promotion can be used.' }),
    ),
    used: Type.Optional(
      Type.Number({ description: 'The number of times the promotion has been used.' }),
    ),
    metadata: Type.Optional(
      Type.Object({}, { description: 'Custom key-value pairs for the promotion.' }),
    ),
  },
  { ref: 'AdminPromotion', description: "The promotion's details." },
)

export type AdminPromotion = Static<typeof AdminPromotionSchema>

export const AdminPromotionResponseSchema = Type.Object(
  { promotion: AdminPromotionSchema },
  { ref: 'AdminPromotionResponse', description: "The promotion's details." },
)

export type AdminPromotionResponse = Static<typeof AdminPromotionResponseSchema>

export const AdminPropertyLabelDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the deleted property label.' }),
    object: Type.String({
      description: 'The type of the deleted object, which is `property_label`.',
    }),
    deleted: Type.Boolean({ description: 'Whether the property label was successfully deleted.' }),
  },
  {
    ref: 'AdminPropertyLabelDeleteResponse',
    description: 'The details of deleting a property label.',
  },
)

export type AdminPropertyLabelDeleteResponse = Static<typeof AdminPropertyLabelDeleteResponseSchema>

export const AdminPropertyLabelListResponseSchema = Type.Object(
  {
    property_labels: Type.Array(AdminPropertyLabelSchema, {
      description: 'TThe list of property labels.',
    }),
    count: Type.Number({ description: 'The total number of property labels.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
  },
  { ref: 'AdminPropertyLabelListResponse', description: 'The paginated list of property labels.' },
)

export type AdminPropertyLabelListResponse = Static<typeof AdminPropertyLabelListResponseSchema>

export const AdminPropertyLabelResponseSchema = Type.Object(
  { property_label: AdminPropertyLabelSchema },
  { ref: 'AdminPropertyLabelResponse', description: 'The details of a property label.' },
)

export type AdminPropertyLabelResponse = Static<typeof AdminPropertyLabelResponseSchema>

export const AdminRbacRoleAssignmentSchema = Type.Object(
  {
    id: Type.String({ description: "The assignment's ID." }),
    role_id: Type.String({ description: 'The ID of the role the assignment is for.' }),
    reference: Type.String({
      description: 'The type of entity the role is assigned to (e.g. `user`, `invite`).',
    }),
    reference_id: Type.String({ description: 'The ID of the entity the role is assigned to.' }),
    scope: Type.String({
      description:
        "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
    }),
    scope_id: Type.String({
      description:
        "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
    }),
    metadata: Type.Object({}, { description: "The assignment's metadata." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the assignment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the assignment was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the assignment was deleted.',
    }),
  },
  {
    ref: 'AdminRbacRoleAssignment',
    description: 'The assignment of an RBAC role to an entity, such as a user.',
  },
)

export type AdminRbacRoleAssignment = Static<typeof AdminRbacRoleAssignmentSchema>

export const AdminReceiveItemsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'The ID of the item in the order.' }),
            quantity: Type.Number({ description: "The item's quantity." }),
            description: Type.Optional(Type.String({ description: "The item's description." })),
            internal_note: Type.Optional(
              Type.String({ description: 'A note viewed only by admin users.' }),
            ),
          },
          { description: "An item's details." },
        ),
        { description: 'The items details.' },
      ),
    ),
  },
  { ref: 'AdminReceiveItems', description: 'The items details.' },
)

export type AdminReceiveItems = Static<typeof AdminReceiveItemsSchema>

export const AdminRefundPaymentSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount to refund.' })),
    refund_reason_id: Type.Optional(Type.String({ description: 'The ID of a refund reason.' })),
    note: Type.Optional(Type.String({ description: 'A note to attach to the refund.' })),
    idempotency_key: Type.Optional(Type.String({ description: "The payment's idempotency key." })),
  },
  { ref: 'AdminRefundPayment', description: "The refund's details." },
)

export type AdminRefundPayment = Static<typeof AdminRefundPaymentSchema>

export const AdminRefundReasonSchema = Type.Object(
  {
    id: Type.String({ description: "The refund reason's ID." }),
    label: Type.String({ description: "The refund reason's label." }),
    description: Type.Optional(Type.String({ description: "The refund reason's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The refund reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the refund reason was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the refund reason was updated.',
    }),
    code: Type.String({ description: "The refund reason's code." }),
  },
  { ref: 'AdminRefundReason', description: "The refund reason's details." },
)

export type AdminRefundReason = Static<typeof AdminRefundReasonSchema>

export const AdminRefundReasonDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The refund reason's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'refund_reason' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the refund reason was deleted.' }),
  },
  { ref: 'AdminRefundReasonDeleteResponse', description: "The deletion's details." },
)

export type AdminRefundReasonDeleteResponse = Static<typeof AdminRefundReasonDeleteResponseSchema>

export const AdminRegionResponseSchema = Type.Object(
  { region: AdminRegionSchema },
  { ref: 'AdminRegionResponse', description: "The region's details." },
)

export type AdminRegionResponse = Static<typeof AdminRegionResponseSchema>

export const AdminReindexSearchIndexSchema = Type.Object(
  {
    since: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
      }),
    ),
    filters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions',
            description: 'Learn about search index definitions and their seed function',
          },
        },
      ),
    ),
    strategy: Type.Optional(
      Type.Union([Type.Literal('swap'), Type.Literal('in_place')], {
        description:
          "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
        default: 'swap',
      }),
    ),
  },
  {
    ref: 'AdminReindexSearchIndex',
    description:
      'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  },
)

export type AdminReindexSearchIndex = Static<typeof AdminReindexSearchIndexSchema>

export const AdminRemoveDraftOrderPromotionsSchema = Type.Object(
  {
    promo_codes: Type.Array(
      Type.String({ description: 'A promotion code to remove from the draft order.' }),
      { description: 'The promotion codes to remove from the draft order.' },
    ),
  },
  {
    ref: 'AdminRemoveDraftOrderPromotions',
    description: 'The promotion codes to remove from the draft order.',
  },
)

export type AdminRemoveDraftOrderPromotions = Static<typeof AdminRemoveDraftOrderPromotionsSchema>

export const AdminRequestOrderEditSchema = Type.Object(
  {
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          "Whether to send notifications to the customer regarding the order edit's updates.",
      }),
    ),
  },
  { ref: 'AdminRequestOrderEdit', description: 'The details of the request to edit an order.' },
)

export type AdminRequestOrderEdit = Static<typeof AdminRequestOrderEditSchema>

export const AdminRequestOrderTransferSchema = Type.Object(
  {
    customer_id: Type.String({ description: 'The ID of the customer to transfer the order to.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
      }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'An internal note viewable only by admin users.' }),
    ),
    update_order_email: Type.Optional(
      Type.Boolean({
        description:
          "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
        default: false,
      }),
    ),
  },
  {
    ref: 'AdminRequestOrderTransfer',
    description: 'The details of the request to transfer the order.',
  },
)

export type AdminRequestOrderTransfer = Static<typeof AdminRequestOrderTransferSchema>

export const AdminReservationSchema = Type.Object(
  {
    id: Type.String({ description: "The reservation's ID." }),
    line_item_id: Type.String({ description: 'The ID of the line item this reservation is for.' }),
    location_id: Type.String({
      description: 'The ID of the location the quantity is reserved from.',
    }),
    quantity: Type.Number({ description: "The reservation's quantity." }),
    external_id: Type.String({ description: 'An ID in an external system' }),
    description: Type.String({ description: "The reservation's description." }),
    inventory_item_id: Type.String({
      description: 'The ID of the inventory item this reservation is associated with.',
    }),
    inventory_item: Type.Optional(AdminInventoryItemSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The reservation's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created this reservation.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date this reservation was deleted.' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date this reservation was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date this reservation was updated.' }),
    ),
  },
  { ref: 'AdminReservation', description: "The reservation's details." },
)

export type AdminReservation = Static<typeof AdminReservationSchema>

export const AdminReservationResponseSchema = Type.Object(
  { reservation: AdminReservationSchema },
  { ref: 'AdminReservationResponse', description: "The reservation's details." },
)

export type AdminReservationResponse = Static<typeof AdminReservationResponseSchema>

export const AdminReturnPreviewResponseSchema = Type.Object(
  { order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema },
  {
    ref: 'AdminReturnPreviewResponse',
    description: 'The details of a return and a preview of the order once the return is applied.',
  },
)

export type AdminReturnPreviewResponse = Static<typeof AdminReturnPreviewResponseSchema>

export const AdminReturnReasonSchema = Type.Object(
  {
    id: Type.String({ description: "The return reason's ID." }),
    value: Type.String({ description: "The return reason's value." }),
    label: Type.String({ description: "The return reason's label." }),
    description: Type.Optional(Type.String({ description: "The return reason's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the return reason was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the return reason was updated.',
    }),
  },
  { ref: 'AdminReturnReason', description: "The return reason's details." },
)

export type AdminReturnReason = Static<typeof AdminReturnReasonSchema>

export const AdminReturnReasonDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The return reason's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'return_reason' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the return reason was deleted.' }),
  },
  {
    ref: 'AdminReturnReasonDeleteResponse',
    description: 'The details of the return reason deletion.',
  },
)

export type AdminReturnReasonDeleteResponse = Static<typeof AdminReturnReasonDeleteResponseSchema>

export const AdminReturnReasonListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    return_reasons: Type.Array(AdminReturnReasonSchema, {
      description: 'The list of return reasons.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminReturnReasonListResponse', description: 'The paginated list of return reasons.' },
)

export type AdminReturnReasonListResponse = Static<typeof AdminReturnReasonListResponseSchema>

export const AdminReturnReasonResponseSchema = Type.Object(
  { return_reason: AdminReturnReasonSchema },
  { ref: 'AdminReturnReasonResponse', description: "The return reason's details." },
)

export type AdminReturnReasonResponse = Static<typeof AdminReturnReasonResponseSchema>

export const AdminReturnResponseSchema = Type.Object(
  { return: AdminReturnSchema },
  { ref: 'AdminReturnResponse', description: "The return's details." },
)

export type AdminReturnResponse = Static<typeof AdminReturnResponseSchema>

export const AdminRevokeApiKeySchema = Type.Object(
  {
    revoke_in: Type.Optional(
      Type.Number({
        description:
          'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
      }),
    ),
  },
  { ref: 'AdminRevokeApiKey', description: 'The details of revoking the API key.' },
)

export type AdminRevokeApiKey = Static<typeof AdminRevokeApiKeySchema>

export const BaseRuleOperatorOptionsSchema = Type.Object(
  {
    id: Type.String({ description: "The operator's ID.", examples: ['in'] }),
    value: Type.String({ description: "The operator's value.", examples: ['in'] }),
    label: Type.String({ description: "The operator's label.", examples: ['In'] }),
  },
  { ref: 'BaseRuleOperatorOptions', description: "The operator's details." },
)

export type BaseRuleOperatorOptions = Static<typeof BaseRuleOperatorOptionsSchema>

export const AdminRuleAttributeOptionSchema = Type.Object(
  {
    id: Type.String({
      description: "The rule attribute's ID, which is a rule's `attribute` it refers to.",
      examples: ['customer_group'],
    }),
    value: Type.String({
      description: "The rule attribute's value.",
      examples: ['customer.groups.id'],
    }),
    label: Type.String({
      description: "The rule attribute option's label.",
      examples: ['Customer Group'],
    }),
    operators: Type.Array(BaseRuleOperatorOptionsSchema, {
      description: "The attribute's operators.",
    }),
  },
  { ref: 'AdminRuleAttributeOption', description: 'The details of a potential rule attribute.' },
)

export type AdminRuleAttributeOption = Static<typeof AdminRuleAttributeOptionSchema>

export const AdminRuleValueOptionSchema = Type.Object(
  {
    value: Type.String({ description: "The rule value's value.", examples: ['reg_123'] }),
    label: Type.String({ description: "The rule value's label.", examples: ['Europe Region'] }),
  },
  { ref: 'AdminRuleValueOption', description: 'The details of a potential rule value.' },
)

export type AdminRuleValueOption = Static<typeof AdminRuleValueOptionSchema>

export const AdminSalesChannelDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The sales channel's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'sales-channel' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the sales channel was deleted.' }),
  },
  {
    ref: 'AdminSalesChannelDeleteResponse',
    description: 'The details of deleting a sales channel.',
  },
)

export type AdminSalesChannelDeleteResponse = Static<typeof AdminSalesChannelDeleteResponseSchema>

export const AdminSalesChannelResponseSchema = Type.Object(
  { sales_channel: AdminSalesChannelSchema },
  { ref: 'AdminSalesChannelResponse', description: "The sales channel's details." },
)

export type AdminSalesChannelResponse = Static<typeof AdminSalesChannelResponseSchema>

export const AdminSearchIndexFieldSchema = Type.Object(
  {
    name: Type.String({
      description: "The field's dotted path in the index, such as `title` or `variants.sku`.",
    }),
    type: Type.String({
      description:
        "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
    }),
    searchable: Type.Boolean({
      description: 'Whether the field is matched against a free-text search query.',
    }),
    filterable: Type.Boolean({
      description: "Whether the field can be used in a search query's filters.",
    }),
    sortable: Type.Boolean({ description: 'Whether search results can be sorted by this field.' }),
    facetable: Type.Boolean({
      description: 'Whether the field can be used to build facets of search results.',
    }),
  },
  {
    ref: 'AdminSearchIndexField',
    description: 'A leaf field stored in a search index, with the capabilities declared on it.',
    externalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
  },
)

export type AdminSearchIndexField = Static<typeof AdminSearchIndexFieldSchema>

export const AdminSearchIndexSchema = Type.Object(
  {
    name: Type.String({
      description:
        "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
    }),
    entity: Type.String({
      description:
        "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
    }),
    provider: Type.String({
      description:
        'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/providers',
        description: 'Learn about Search Module Providers',
      },
    }),
    status: Type.Union(
      [
        Type.Literal('error'),
        Type.Literal('pending'),
        Type.Literal('building'),
        Type.Literal('ready'),
      ],
      {
        description:
          "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
      },
    ),
    fields: Type.Array(AdminSearchIndexFieldSchema, {
      description:
        'The leaf fields stored in the index, each with the capabilities declared on it.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
        description: 'Learn about search index field types and modifiers',
      },
    }),
  },
  {
    ref: 'AdminSearchIndex',
    description: 'A search index registered in the application, and the fields it stores.',
  },
)

export type AdminSearchIndex = Static<typeof AdminSearchIndexSchema>

export const AdminSearchIndexDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The name of the deleted search index.' }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'search_index' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the search index was deleted successfully.' }),
    deleted_versions: Type.Number({
      description:
        "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
    }),
  },
  {
    ref: 'AdminSearchIndexDeleteResponse',
    description:
      'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  },
)

export type AdminSearchIndexDeleteResponse = Static<typeof AdminSearchIndexDeleteResponseSchema>

export const AdminSearchIndexListResponseSchema = Type.Object(
  {
    search_indexes: Type.Array(AdminSearchIndexSchema, {
      description: 'The registered search indexes.',
    }),
    enabled: Type.Boolean({
      description:
        'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
    }),
  },
  {
    ref: 'AdminSearchIndexListResponse',
    description: 'The list of search indexes registered in the application.',
  },
)

export type AdminSearchIndexListResponse = Static<typeof AdminSearchIndexListResponseSchema>

export const AdminSearchIndexReindexResponseSchema = Type.Object(
  {
    job_id: Type.String({ description: 'The ID of the triggered reindexing job.' }),
    indexes: Type.Array(Type.String({ description: "The search index's name." }), {
      description: 'The names of the indexes being reindexed.',
    }),
  },
  {
    ref: 'AdminSearchIndexReindexResponse',
    description:
      "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  },
)

export type AdminSearchIndexReindexResponse = Static<typeof AdminSearchIndexReindexResponseSchema>

export const AdminServiceZoneDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The service zone's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'service_zone' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the service zone was deleted.' }),
    parent: Type.Optional(AdminFulfillmentSetSchema),
  },
  {
    ref: 'AdminServiceZoneDeleteResponse',
    description: 'The details of the service zone deletion.',
  },
)

export type AdminServiceZoneDeleteResponse = Static<typeof AdminServiceZoneDeleteResponseSchema>

export const AdminServiceZoneResponseSchema = Type.Object(
  { service_zone: AdminServiceZoneSchema },
  { ref: 'AdminServiceZoneResponse', description: "The service zone's details." },
)

export type AdminServiceZoneResponse = Static<typeof AdminServiceZoneResponseSchema>

export const AdminSetActiveViewConfigurationSchema = Type.Object(
  {
    view_configuration_id: Type.String({
      description:
        'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
    }),
  },
  {
    ref: 'AdminSetActiveViewConfiguration',
    description: 'The details of a view configuration to set as active for the given entity.',
  },
)

export type AdminSetActiveViewConfiguration = Static<typeof AdminSetActiveViewConfigurationSchema>

export const AdminSetLayoutConfigurationSchema = Type.Object(
  {
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Whether the layout configuration is set as the default for the zone.',
      }),
    ),
    configuration: Type.Object(
      {
        widgets: Type.Record(
          Type.String(),
          Type.Object({
            hidden: Type.Optional(
              Type.Boolean({ description: 'Whether the widget is hidden in the layout.' }),
            ),
            section: Type.Optional(
              Type.String({ description: 'The section of the layout where the widget is placed.' }),
            ),
            order: Type.Optional(Type.Number({ description: "The widget's order." })),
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
    ref: 'AdminSetLayoutConfiguration',
    description:
      'The details of setting the layout configuration for a zone in the admin dashboard.',
  },
)

export type AdminSetLayoutConfiguration = Static<typeof AdminSetLayoutConfigurationSchema>

export const AdminShippingOptionDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'shipping_option' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the shipping option was deleted.' }),
  },
  {
    ref: 'AdminShippingOptionDeleteResponse',
    description: "The details of the shipping option's deletion.",
  },
)

export type AdminShippingOptionDeleteResponse = Static<
  typeof AdminShippingOptionDeleteResponseSchema
>

export const AdminShippingOptionResponseSchema = Type.Object(
  { shipping_option: AdminShippingOptionSchema },
  { ref: 'AdminShippingOptionResponse', description: "The shipping option's details." },
)

export type AdminShippingOptionResponse = Static<typeof AdminShippingOptionResponseSchema>

export const AdminShippingOptionTypeDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option type's ID." }),
    object: Type.Optional(
      Type.String({
        description: 'The name of the deleted object.',
        default: 'shipping_option_type',
      }),
    ),
    deleted: Type.Boolean({ description: 'Whether the Shipping Option Type was deleted.' }),
  },
  {
    ref: 'AdminShippingOptionTypeDeleteResponse',
    description: 'The response returned after deleting a shipping option type.',
  },
)

export type AdminShippingOptionTypeDeleteResponse = Static<
  typeof AdminShippingOptionTypeDeleteResponseSchema
>

export const AdminShippingOptionTypeListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before returning the results.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    shipping_option_types: Type.Array(AdminShippingOptionTypeSchema, {
      description: 'The list of shipping option types.',
    }),
  },
  {
    ref: 'AdminShippingOptionTypeListResponse',
    description: 'The paginated list of shipping option types.',
  },
)

export type AdminShippingOptionTypeListResponse = Static<
  typeof AdminShippingOptionTypeListResponseSchema
>

export const AdminShippingOptionTypeResponseSchema = Type.Object(
  { shipping_option_type: AdminShippingOptionTypeSchema },
  { ref: 'AdminShippingOptionTypeResponse', description: "The shipping option type's details." },
)

export type AdminShippingOptionTypeResponse = Static<typeof AdminShippingOptionTypeResponseSchema>

export const AdminShippingProfileDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping profile's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'shipping_profile' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the shipping profile was deleted.' }),
  },
  {
    ref: 'AdminShippingProfileDeleteResponse',
    description: "The details of the shipping profile's deletion.",
  },
)

export type AdminShippingProfileDeleteResponse = Static<
  typeof AdminShippingProfileDeleteResponseSchema
>

export const AdminShippingProfileResponseSchema = Type.Object(
  { shipping_profile: AdminShippingProfileSchema },
  { ref: 'AdminShippingProfileResponse', description: "The shipping profile's details." },
)

export type AdminShippingProfileResponse = Static<typeof AdminShippingProfileResponseSchema>

export const AdminStockLocationDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The stock location's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'stock_location' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the stock location was deleted.' }),
  },
  {
    ref: 'AdminStockLocationDeleteResponse',
    description: "The details of the stock location's deletion.",
  },
)

export type AdminStockLocationDeleteResponse = Static<typeof AdminStockLocationDeleteResponseSchema>

export const AdminStockLocationListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    stock_locations: Type.Array(AdminStockLocationSchema, {
      description: 'The list of stock locations.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminStockLocationListResponse', description: 'The paginated list of stock locations.' },
)

export type AdminStockLocationListResponse = Static<typeof AdminStockLocationListResponseSchema>

export const AdminStockLocationResponseSchema = Type.Object(
  { stock_location: AdminStockLocationSchema },
  { ref: 'AdminStockLocationResponse', description: "The stock location's details." },
)

export type AdminStockLocationResponse = Static<typeof AdminStockLocationResponseSchema>

export const AdminStoreCurrencySchema = Type.Object(
  {
    id: Type.String({ description: "The currency's ID." }),
    currency_code: Type.String({ description: "The currency's code.", examples: ['usd'] }),
    store_id: Type.String({ description: 'The ID of the store this currency belongs to.' }),
    is_default: Type.Boolean({ description: 'Whether this currency is the default in the store.' }),
    currency: AdminCurrencySchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was deleted.',
    }),
  },
  { ref: 'AdminStoreCurrency', description: "The details of a store's currency." },
)

export type AdminStoreCurrency = Static<typeof AdminStoreCurrencySchema>

export const AdminStoreLocaleSchema = Type.Object(
  {
    id: Type.String({ description: "The locale's ID." }),
    locale_code: Type.String({ description: "The locale's code in BCP 47 format." }),
    store_id: Type.String({ description: 'The ID of the store to which the locale belongs.' }),
    locale: AdminLocaleSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the locale was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the locale was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the locale was deleted.',
    }),
  },
  { ref: 'AdminStoreLocale', description: "The details of a store's locale." },
)

export type AdminStoreLocale = Static<typeof AdminStoreLocaleSchema>

export const AdminStoreSchema = Type.Object(
  {
    id: Type.String({ description: "The store's ID." }),
    name: Type.String({ description: "The store's name." }),
    supported_currencies: Type.Array(AdminStoreCurrencySchema, {
      description: "The store's supported currencies.",
    }),
    default_sales_channel_id: Type.String({
      description: 'The ID of the sales channel used by default in the store.',
    }),
    default_region_id: Type.String({
      description: 'The ID of the region used by default in the store.',
    }),
    default_location_id: Type.String({
      description: 'The ID of the stock location used by default in the store.',
    }),
    metadata: Type.Object(
      {},
      {
        description: "The store's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the store was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the store was updated.',
    }),
    supported_locales: Type.Array(AdminStoreLocaleSchema, {
      description: "The store's supported locales.",
    }),
  },
  { ref: 'AdminStore', description: "The store's details." },
)

export type AdminStore = Static<typeof AdminStoreSchema>

export const AdminStoreCreditAccountSchema = Type.Object(
  {
    customer: AdminCustomerSchema,
    id: Type.String({ description: "The store credit account's ID." }),
    customer_id: Type.Optional(
      Type.String({
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    currency_code: Type.String({
      description: "The store credit account's currency code.",
      examples: ['usd'],
    }),
    credits: Type.Number({ description: "The account's credits." }),
    debits: Type.Number({ description: "The account's debits." }),
    balance: Type.Number({ description: "The account's balance." }),
    metadata: Type.Object(
      {},
      {
        description: "The store credit account's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the store credit account was created at.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the store credit account was updated at.',
    }),
    code: Type.Optional(Type.String({ description: "The store credit account's code." })),
  },
  { ref: 'AdminStoreCreditAccount', description: "The store credit account's details." },
)

export type AdminStoreCreditAccount = Static<typeof AdminStoreCreditAccountSchema>

export const AdminStoreCreditAccountResponseSchema = Type.Object(
  { store_credit_account: AdminStoreCreditAccountSchema },
  { ref: 'AdminStoreCreditAccountResponse', description: "The store credit account's details." },
)

export type AdminStoreCreditAccountResponse = Static<typeof AdminStoreCreditAccountResponseSchema>

export const AdminStoreCreditAccountsResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of store credit accounts to return.' }),
    offset: Type.Number({
      description: 'The number of store credit accounts to skip before retrieving the results.',
    }),
    count: Type.Number({ description: 'The total number of store credit accounts available.' }),
    store_credit_accounts: Type.Array(AdminStoreCreditAccountSchema, {
      description: 'The list of store credit accounts.',
    }),
    estimate_count: Type.Optional(
      Type.Number({ description: "The store credit account's estimate count.", deprecated: true }),
    ),
  },
  {
    ref: 'AdminStoreCreditAccountsResponse',
    description: 'The paginated list of store credit accounts.',
  },
)

export type AdminStoreCreditAccountsResponse = Static<typeof AdminStoreCreditAccountsResponseSchema>

export const AdminStoreListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    stores: Type.Array(AdminStoreSchema, { description: 'The list of stores.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminStoreListResponse', description: 'The paginated list of stores.' },
)

export type AdminStoreListResponse = Static<typeof AdminStoreListResponseSchema>

export const AdminStoreResponseSchema = Type.Object(
  { store: AdminStoreSchema },
  { ref: 'AdminStoreResponse', description: "The store's details." },
)

export type AdminStoreResponse = Static<typeof AdminStoreResponseSchema>

export const AdminTaxProviderSchema = Type.Object(
  {
    id: Type.String({ description: "The tax provider's ID.", examples: ['tp_taxjar_taxjar'] }),
    is_enabled: Type.Boolean({
      description: 'Whether the tax provider is enabled in the Medusa application.',
    }),
  },
  { ref: 'AdminTaxProvider', description: "The tax provider's details." },
)

export type AdminTaxProvider = Static<typeof AdminTaxProviderSchema>

export const AdminTaxRegionSchema = Type.Object(
  {
    id: Type.String({ description: "The tax region's ID." }),
    country_code: Type.String({ description: "The tax region's country code.", examples: ['us'] }),
    province_code: Type.String({
      description: "The tax region's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    metadata: Type.Object(
      {},
      {
        description: "The tax region's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    parent_id: Type.String({ description: 'The ID of the parent tax region.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax region was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax region was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the tax region was deleted.',
    }),
    created_by: Type.String({ description: 'The ID of the user that created the tax region.' }),
    tax_rates: Type.Array(Type.Object({}), { description: "The tax region's rates." }),
    parent: Type.Object({}),
    children: Type.Array(Type.Object({}), { description: "The tax region's children." }),
  },
  { ref: 'AdminTaxRegion', description: "The tax region's details." },
)

export type AdminTaxRegion = Static<typeof AdminTaxRegionSchema>

export const AdminTaxRateRuleSchema = Type.Object(
  {
    reference: Type.String({
      description: 'The name of the table this rule references.',
      examples: ['product_type'],
    }),
    reference_id: Type.String({
      description: 'The ID of a record in the table that this rule references.',
      examples: ['ptyp_1'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax rate rule was created.',
    }),
  },
  { ref: 'AdminTaxRateRule', description: "The tax rate rule's details." },
)

export type AdminTaxRateRule = Static<typeof AdminTaxRateRuleSchema>

export const AdminTaxRateSchema = Type.Object(
  {
    id: Type.String({ description: "The tax rate's ID." }),
    rate: Type.Number({ description: 'The rate to charge.', examples: [10] }),
    code: Type.String({ description: 'The code the tax rate is identified by.' }),
    name: Type.String({ description: "The tax rate's name." }),
    metadata: Type.Object(
      {},
      {
        description: "The tax rate's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    tax_region_id: Type.String({ description: 'The ID of the tax region this rate belongs to.' }),
    is_combinable: Type.Boolean({
      description: 'Whether the tax rate should be combined with parent rates.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
      },
    }),
    is_default: Type.Boolean({
      description: 'Whether this tax rate is the default in the tax region.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax rate was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax rate was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the tax rate was deleted.',
    }),
    created_by: Type.String({ description: 'The ID of the user that created the tax rate.' }),
    tax_region: AdminTaxRegionSchema,
    rules: Type.Array(AdminTaxRateRuleSchema, { description: "The tax rate's rules." }),
  },
  { ref: 'AdminTaxRate', description: "The tax rate's details." },
)

export type AdminTaxRate = Static<typeof AdminTaxRateSchema>

export const AdminTaxRateDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The tax rate's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'tax_rate' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the tax rate was deleted.' }),
  },
  { ref: 'AdminTaxRateDeleteResponse', description: 'The details of the tax rate deletion.' },
)

export type AdminTaxRateDeleteResponse = Static<typeof AdminTaxRateDeleteResponseSchema>

export const AdminTaxRateResponseSchema = Type.Object(
  { tax_rate: AdminTaxRateSchema },
  { ref: 'AdminTaxRateResponse', description: "The tax rate's details." },
)

export type AdminTaxRateResponse = Static<typeof AdminTaxRateResponseSchema>

export const AdminTaxRegionDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The tax region's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'tax_region' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the tax region was deleted.' }),
  },
  { ref: 'AdminTaxRegionDeleteResponse', description: 'The details of the tax region deletion.' },
)

export type AdminTaxRegionDeleteResponse = Static<typeof AdminTaxRegionDeleteResponseSchema>

export const AdminTaxRegionResponseSchema = Type.Object(
  { tax_region: AdminTaxRegionSchema },
  { ref: 'AdminTaxRegionResponse', description: "The tax region's details." },
)

export type AdminTaxRegionResponse = Static<typeof AdminTaxRegionResponseSchema>

export const AdminTransactionSchema = Type.Object(
  {
    id: Type.String({ description: "The transaction's ID." }),
    account_id: Type.String({
      description: 'The ID of the store credit account that the transaction belongs to.',
    }),
    type: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: "The transaction's type.",
    }),
    amount: Type.Number({ description: "The transaction's amount." }),
    account: AdminStoreCreditAccountSchema,
    note: Type.Optional(Type.String({ description: "The transaction's note." })),
    reference: Type.Optional(Type.String({ description: "The transaction's reference." })),
    reference_id: Type.Optional(Type.String({ description: "The transaction's reference ID." })),
    metadata: Type.Object(
      {},
      {
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the transaction was created at.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the transaction was updated at.',
    }),
  },
  { ref: 'AdminTransaction', description: "The transaction's details." },
)

export type AdminTransaction = Static<typeof AdminTransactionSchema>

export const AdminTransactionsResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of transactions to return.' }),
    offset: Type.Number({
      description: 'The number of transactions to skip before retrieving the results.',
    }),
    count: Type.Number({ description: 'The total number of transactions available.' }),
    transactions: Type.Array(AdminTransactionSchema, { description: 'The list of transactions.' }),
    estimate_count: Type.Optional(
      Type.Number({ description: "The store credit account's estimate count.", deprecated: true }),
    ),
  },
  { ref: 'AdminTransactionsResponse', description: 'The paginated list of transactions.' },
)

export type AdminTransactionsResponse = Static<typeof AdminTransactionsResponseSchema>

export const AdminTransferOrderToGuestSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email to which the order will be transferred.',
    }),
    internal_note: Type.Optional(
      Type.String({ description: 'The internal note for the order transfer.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Details of the order transfer to a guest.' }),
    ),
  },
  {
    ref: 'AdminTransferOrderToGuest',
    description: 'The details of the order transfer to a guest.',
  },
)

export type AdminTransferOrderToGuest = Static<typeof AdminTransferOrderToGuestSchema>

export const AdminTranslationEntitiesResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: "The entity's ID." }),
        translations: Type.Array(AdminTranslationSchema, {
          description: "The entity's translations.",
        }),
      }),
      { description: 'The list of translatable entities.' },
    ),
    count: Type.Number({ description: 'The total number of translatable entities.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    limit: Type.Number({ description: 'The maximum number of items returned in the response.' }),
  },
  { ref: 'AdminTranslationEntitiesResponse', description: 'The list of translatable entities.' },
)

export type AdminTranslationEntitiesResponse = Static<typeof AdminTranslationEntitiesResponseSchema>

export const AdminTranslationSettingsResponseSchema = Type.Object(
  { translation_settings: Type.Object({}, { description: 'The translation settings details.' }) },
  { ref: 'AdminTranslationSettingsResponse', description: "The translation settings' details." },
)

export type AdminTranslationSettingsResponse = Static<typeof AdminTranslationSettingsResponseSchema>

export const AdminTranslationStatisticsResponseSchema = Type.Object(
  {
    statistics: Type.Record(
      Type.String(),
      Type.Object({
        by_locale: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Object({
              expected: Type.Optional(
                Type.Number({ description: 'The total number of translatable fields.' }),
              ),
              translated: Type.Optional(
                Type.Number({ description: 'The number of translated fields.' }),
              ),
              missing: Type.Optional(
                Type.Number({ description: 'The number of fields that are yet to be translated.' }),
              ),
            }),
            {
              required: ['expected', 'translated', 'missing'],
              description:
                'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
              examples: [{ 'fr-FR': { expected: 150, translated: 120, missing: 30 } }],
            },
          ),
        ),
        expected: Type.Optional(
          Type.Number({
            description: 'The total number of translatable fields across specified locales.',
          }),
        ),
        translated: Type.Optional(
          Type.Number({ description: 'The number of translated fields across specified locales.' }),
        ),
        missing: Type.Optional(
          Type.Number({
            description:
              'The number of fields that are yet to be translated across specified locales.',
          }),
        ),
      }),
      {
        required: ['by_locale', 'expected', 'translated', 'missing'],
        description:
          'The translation statistics for different entity types. The key is the entity type, and the value is an object containing the statistics for that entity type.',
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
      },
    ),
  },
  { ref: 'AdminTranslationStatisticsResponse', description: 'The translation statistics details.' },
)

export type AdminTranslationStatisticsResponse = Static<
  typeof AdminTranslationStatisticsResponseSchema
>

export const AdminTranslationsBatchResponseSchema = Type.Object(
  {
    created: Type.Array(AdminTranslationSchema, { description: 'The created translations.' }),
    updated: Type.Array(AdminTranslationSchema, { description: 'The updated translations.' }),
    deleted: Type.Object(
      {
        ids: Type.Array(Type.String({ description: 'A translation ID.' }), {
          description: 'The IDs of the deleted translations.',
        }),
        object: Type.Optional(
          Type.String({ description: 'The type of object deleted.', default: 'translation' }),
        ),
        deleted: Type.Boolean({
          description: 'Whether the translations were successfully deleted.',
        }),
      },
      { description: 'Summary of the deleted translations.' },
    ),
  },
  {
    ref: 'AdminTranslationsBatchResponse',
    description: 'The batch response for managing translations.',
  },
)

export type AdminTranslationsBatchResponse = Static<typeof AdminTranslationsBatchResponseSchema>

export const AdminUnassignUserRoleSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.String({
        description:
          "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
      }),
    ),
    scope_id: Type.Optional(
      Type.String({
        description:
          "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
      }),
    ),
  },
  { ref: 'AdminUnassignUserRole', description: 'The scope to unassign the role from the user in.' },
)

export type AdminUnassignUserRole = Static<typeof AdminUnassignUserRoleSchema>

export const AdminUnassignUserRolesSchema = Type.Object(
  {
    assignments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            role_id: Type.String({ description: 'The ID of the role to unassign from the user.' }),
            scope: Type.Optional(
              Type.String({
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              }),
            ),
            scope_id: Type.Optional(
              Type.String({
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
  { ref: 'AdminUnassignUserRoles', description: 'The RBAC roles to unassign from a user.' },
)

export type AdminUnassignUserRoles = Static<typeof AdminUnassignUserRolesSchema>

export const AdminUpdateApiKeySchema = Type.Object(
  { title: Type.String({ description: "The API key's title." }) },
  { ref: 'AdminUpdateApiKey', description: 'The details to update in an API key.' },
)

export type AdminUpdateApiKey = Static<typeof AdminUpdateApiKeySchema>

export const AdminUpdateClaimItemSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the return reason associated with the item.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: "A note that's only viewed by admin users." }),
    ),
  },
  { ref: 'AdminUpdateClaimItem', description: 'The details to update in the item.' },
)

export type AdminUpdateClaimItem = Static<typeof AdminUpdateClaimItemSchema>

export const AdminUpdateClaimOutboundItemSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the return reason associated with the item.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: "A note that's only viewed by admin users." }),
    ),
  },
  { ref: 'AdminUpdateClaimOutboundItem', description: 'The details to update in the item.' },
)

export type AdminUpdateClaimOutboundItem = Static<typeof AdminUpdateClaimOutboundItemSchema>

export const AdminUpdateCustomerGroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The customer group's name." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer group's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateCustomerGroup', description: 'The details to update in a customer group.' },
)

export type AdminUpdateCustomerGroup = Static<typeof AdminUpdateCustomerGroupSchema>

export const AdminUpdateDraftOrderSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The customer email associated with the draft order.',
      }),
    ),
    shipping_address: Type.Optional(OrderAddressSchema),
    billing_address: Type.Optional(OrderAddressSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The draft order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer associated with the draft order.' }),
    ),
    sales_channel_id: Type.Optional(
      Type.String({ description: 'The ID of the sales channel associated with the draft order.' }),
    ),
    locale: Type.Optional(Type.String({ description: "The draft order's locale." })),
  },
  { ref: 'AdminUpdateDraftOrder', description: 'The data to update in the draft order.' },
)

export type AdminUpdateDraftOrder = Static<typeof AdminUpdateDraftOrderSchema>

export const AdminUpdateDraftOrderActionItemSchema = Type.Object(
  {
    quantity: Type.Number({ description: "The item's quantity." }),
    unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users about the item.' }),
    ),
  },
  {
    ref: 'AdminUpdateDraftOrderActionItem',
    description: "The updates to make on a draft order's item.",
  },
)

export type AdminUpdateDraftOrderActionItem = Static<typeof AdminUpdateDraftOrderActionItemSchema>

export const AdminUpdateDraftOrderActionShippingMethodSchema = Type.Object(
  {
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    custom_amount: Type.Optional(
      Type.Number({
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users about the shipping method.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminUpdateDraftOrderActionShippingMethod',
    description: 'The updates to make on a changed shipping method.',
  },
)

export type AdminUpdateDraftOrderActionShippingMethod = Static<
  typeof AdminUpdateDraftOrderActionShippingMethodSchema
>

export const AdminUpdateDraftOrderItemSchema = Type.Object(
  {
    quantity: Type.Number({ description: "The item's quantity." }),
    unit_price: Type.Optional(Type.Number({ description: "The item's unit price." })),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users about the item.' }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { ref: 'AdminUpdateDraftOrderItem', description: "The updates to make on a draft order's item." },
)

export type AdminUpdateDraftOrderItem = Static<typeof AdminUpdateDraftOrderItemSchema>

export const AdminUpdateDraftOrderShippingMethodSchema = Type.Object(
  {
    shipping_option_id: Type.Optional(
      Type.String({ description: 'The ID of the associated shipping option.' }),
    ),
    custom_amount: Type.Optional(
      Type.Number({
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users about the shipping method.' }),
    ),
  },
  {
    ref: 'AdminUpdateDraftOrderShippingMethod',
    description: "The updates to make on a draft order's shipping method.",
  },
)

export type AdminUpdateDraftOrderShippingMethod = Static<
  typeof AdminUpdateDraftOrderShippingMethodSchema
>

export const AdminUpdateExchangeOutboundItemSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note only viewed by admin users.' }),
    ),
  },
  {
    ref: 'AdminUpdateExchangeOutboundItem',
    description: 'The details to update in an outbound item.',
  },
)

export type AdminUpdateExchangeOutboundItem = Static<typeof AdminUpdateExchangeOutboundItemSchema>

export const AdminUpdateFulfillmentSetServiceZoneSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The service zone's name." })),
    geo_zones: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.String({ description: "The geo zone's type.", default: 'country' }),
              ),
              metadata: Type.Object(
                {},
                {
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
              country_code: Type.String({ description: "The geo zone's country code." }),
              id: Type.Optional(Type.String({ description: 'The ID of an existing geo zone.' })),
            },
            { description: 'A country geo zone.' },
          ),
          Type.Object(
            {
              type: Type.Optional(
                Type.String({ description: "The geo zone's type.", default: 'province' }),
              ),
              metadata: Type.Object(
                {},
                {
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
              country_code: Type.String({ description: "The geo zone's country code." }),
              province_code: Type.String({
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                examples: ['us-ca'],
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
              }),
              id: Type.Optional(Type.String({ description: 'The ID of an existing geo zone.' })),
            },
            { description: 'A province geo zone.' },
          ),
          Type.Object(
            {
              type: Type.Optional(
                Type.String({ description: "The geo zone's type.", default: 'city' }),
              ),
              metadata: Type.Object(
                {},
                {
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
              city: Type.String({ description: "The geo zone's city." }),
              country_code: Type.String({ description: "The geo zone's country code." }),
              province_code: Type.String({
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                examples: ['us-ca'],
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
              }),
              id: Type.Optional(Type.String({ description: 'The ID of an existing geo zone.' })),
            },
            { description: 'A city geo zone' },
          ),
          Type.Object(
            {
              type: Type.Optional(
                Type.String({ description: "The geo zone's type.", default: 'zip' }),
              ),
              metadata: Type.Object(
                {},
                {
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                },
              ),
              city: Type.String({ description: "The geo zone's city." }),
              country_code: Type.String({ description: "The geo zone's country code." }),
              province_code: Type.String({
                description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                examples: ['us-ca'],
                externalDocs: {
                  url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                  description: 'Learn more about ISO 3166-2',
                },
              }),
              postal_expression: Type.Object(
                {},
                { description: "The geo zone's postal expression or ZIP code." },
              ),
              id: Type.Optional(Type.String({ description: 'The ID of an existing geo zone.' })),
            },
            { description: 'A ZIP geo zone.' },
          ),
        ]),
        { description: "The service zone's associated geo zones." },
      ),
    ),
  },
  { ref: 'AdminUpdateFulfillmentSetServiceZone', description: "The service zone's details." },
)

export type AdminUpdateFulfillmentSetServiceZone = Static<
  typeof AdminUpdateFulfillmentSetServiceZoneSchema
>

export const AdminUpdateGiftCardParamsSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('redeemed')], {
        description: "The gift card's status.",
      }),
    ),
    value: Type.Optional(Type.Number({ description: "The gift card's amount." })),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer that the gift card belongs to.' }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: "The gift card's currency code.", examples: ['usd'] }),
    ),
    note: Type.Optional(Type.String({ description: "The gift card's note." })),
    expires_at: Type.Optional(Type.String({ description: 'The date the gift card expires at.' })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The gift card's metadata.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateGiftCardParams', description: 'The details to update in the gift card.' },
)

export type AdminUpdateGiftCardParams = Static<typeof AdminUpdateGiftCardParamsSchema>

export const AdminUpdateInventoryItemSchema = Type.Object(
  {
    sku: Type.Optional(Type.String({ description: "The inventory item's SKU." })),
    hs_code: Type.Optional(Type.String({ description: "The inventory item's HS code." })),
    weight: Type.Optional(Type.Number({ description: "The inventory item's weight." })),
    length: Type.Optional(Type.Number({ description: "The inventory item's length." })),
    height: Type.Optional(Type.Number({ description: "The inventory item's height." })),
    width: Type.Optional(Type.Number({ description: "The inventory item's width." })),
    origin_country: Type.Optional(
      Type.String({ description: "The inventory item's origin country." }),
    ),
    mid_code: Type.Optional(Type.String({ description: "The inventory item's MID code." })),
    material: Type.Optional(Type.String({ description: "The inventory item's material." })),
    title: Type.Optional(Type.String({ description: "The inventory item's title." })),
    description: Type.Optional(Type.String({ description: "The inventory item's description." })),
    requires_shipping: Type.Optional(
      Type.Boolean({ description: 'Whether the inventory item requires shipping.' }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        description:
          "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The inventory item's metadata. Can be custom data in key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    unit_of_measure: Type.Optional(
      Type.String({ description: "The inventory item's unit of measure.", examples: ['kg'] }),
    ),
  },
  {
    ref: 'AdminUpdateInventoryItem',
    description: 'The properties to update in the inventory item.',
  },
)

export type AdminUpdateInventoryItem = Static<typeof AdminUpdateInventoryItemSchema>

export const AdminUpdateInventoryLevelSchema = Type.Object(
  {
    stocked_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's stocked quantity." }),
    ),
    incoming_quantity: Type.Optional(
      Type.Number({ description: "The inventory level's incoming quantity." }),
    ),
  },
  {
    ref: 'AdminUpdateInventoryLevel',
    description: 'The properties to update in the inventory level.',
  },
)

export type AdminUpdateInventoryLevel = Static<typeof AdminUpdateInventoryLevelSchema>

export const AdminUpdateOrderSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: "The order's email." })),
    shipping_address: Type.Optional(OrderAddressSchema),
    billing_address: Type.Optional(OrderAddressSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        examples: ['en-US'],
      }),
    ),
  },
  { ref: 'AdminUpdateOrder', description: 'The details to update in the order.' },
)

export type AdminUpdateOrder = Static<typeof AdminUpdateOrderSchema>

export const AdminUpdateOrderChangeSchema = Type.Object(
  {
    carry_over_promotions: Type.Optional(
      Type.Boolean({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    internal_note: Type.Optional(Type.String({ description: "The order change's internal note." })),
  },
  { ref: 'AdminUpdateOrderChange', description: 'The data to update in the order change.' },
)

export type AdminUpdateOrderChange = Static<typeof AdminUpdateOrderChangeSchema>

export const AdminUpdatePriceListSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The price list's title." })),
    description: Type.Optional(Type.String({ description: "The price list's description." })),
    starts_at: Type.Optional(Type.String({ description: 'The date the price list starts.' })),
    ends_at: Type.Optional(Type.String({ description: 'The date the price list ends.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('draft')], {
        description: "The price list's status.",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('sale'), Type.Literal('override')], {
        description: "The price list's type.",
      }),
    ),
    rules: Type.Optional(
      Type.Object(
        {},
        {
          description: "The price list's rules.",
          examples: [{ customer_group_id: ['cusgrp_123'] }],
        },
      ),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Key-value pairs of custom data.' })),
  },
  { ref: 'AdminUpdatePriceList', description: 'the details to update in a price list.' },
)

export type AdminUpdatePriceList = Static<typeof AdminUpdatePriceListSchema>

export const AdminUpdatePricePreferenceSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.String({ description: "The price preference's attribute.", examples: ['region_id'] }),
    ),
    value: Type.Optional(
      Type.String({ description: "The price preference's value.", examples: ['reg_123'] }),
    ),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether prices are tax inclusive for this price preference.' }),
    ),
  },
  {
    ref: 'AdminUpdatePricePreference',
    description: 'The details to update in the price preference.',
  },
)

export type AdminUpdatePricePreference = Static<typeof AdminUpdatePricePreferenceSchema>

export const AdminUpdateProductOptionSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The option's title." })),
    values: Type.Optional(
      Type.Array(Type.String({ description: 'An option value.' }), {
        description: "The option's values.",
      }),
    ),
    id: Type.Optional(Type.String({ description: "The option's ID." })),
    ranks: Type.Optional(Type.Object({}, { description: "The product option's ranks." })),
    is_exclusive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Key-value pairs that hold additional information about the product option.',
        },
      ),
    ),
  },
  { ref: 'AdminUpdateProductOption', description: 'The details to update in a product option.' },
)

export type AdminUpdateProductOption = Static<typeof AdminUpdateProductOptionSchema>

export const AdminUpdateProductSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: "The product's title." })),
    subtitle: Type.Optional(Type.String({ description: "The product's subtitle." })),
    description: Type.Optional(Type.String({ description: "The product's description." })),
    is_giftcard: Type.Optional(
      Type.Boolean({ description: 'Whether the product is a gift card.' }),
    ),
    discountable: Type.Optional(
      Type.Boolean({ description: 'Whether discounts can be applied on the product.' }),
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object(
          { url: Type.String({ description: "The image's URL." }) },
          { description: "The image's details." },
        ),
        { description: "The product's images." },
      ),
    ),
    thumbnail: Type.Optional(Type.String({ description: "The product's thumbnail URL." })),
    handle: Type.Optional(Type.String({ description: "The product's unique handle." })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('proposed'),
          Type.Literal('published'),
          Type.Literal('rejected'),
        ],
        { description: "The product's status." },
      ),
    ),
    type_id: Type.Optional(Type.String({ description: "The ID of the product's type." })),
    collection_id: Type.Optional(
      Type.String({ description: "The ID of the product's collection." }),
    ),
    categories: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The category's ID." }) },
          { description: "The product's category." },
        ),
        { description: "The product's categories." },
      ),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The tag's ID." }) },
          { description: "The product's tag." },
        ),
        { description: "The product's tags." },
      ),
    ),
    options: Type.Optional(
      Type.Array(AdminUpdateProductOptionSchema, { description: "The product's options." }),
    ),
    variants: Type.Optional(
      Type.Array(Type.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]), {
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      }),
    ),
    sales_channels: Type.Optional(
      Type.Array(
        Type.Object(
          { id: Type.String({ description: "The sales channel's ID." }) },
          { description: "The sales channel's details." },
        ),
        { description: 'The sales channels that the product is available in.' },
      ),
    ),
    weight: Type.Optional(Type.Number({ description: "The product's weight." })),
    length: Type.Optional(Type.Number({ description: "The product's length." })),
    height: Type.Optional(Type.Number({ description: "The product's height." })),
    width: Type.Optional(Type.Number({ description: "The product's width." })),
    hs_code: Type.Optional(Type.String({ description: "The product's HS code." })),
    mid_code: Type.Optional(Type.String({ description: "The product's MID code." })),
    origin_country: Type.Optional(Type.String({ description: "The product's origin country." })),
    material: Type.Optional(Type.String({ description: "The product's material." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: 'The ID of the product in an external or third-party system.' }),
    ),
  },
  { ref: 'AdminUpdateProduct', description: "The product's details." },
)

export type AdminUpdateProduct = Static<typeof AdminUpdateProductSchema>

export const AdminUpdateProductCategorySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The product category's name." })),
    description: Type.Optional(Type.String({ description: "The product category's description." })),
    handle: Type.Optional(
      Type.String({ description: "The product category's handle. Must be a unique value." }),
    ),
    is_internal: Type.Optional(
      Type.Boolean({
        description:
          "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Whether the product category is active.' }),
    ),
    parent_category_id: Type.Optional(Type.String({ description: 'The ID of a parent category.' })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product category's metadata. Can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    rank: Type.Optional(
      Type.Number({ description: "The product category's rank among other categories." }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The product category's external ID used to link it with external systems.",
      }),
    ),
  },
  {
    ref: 'AdminUpdateProductCategory',
    description: 'The properties to update in the product category.',
  },
)

export type AdminUpdateProductCategory = Static<typeof AdminUpdateProductCategorySchema>

export const AdminUpdateProductOptionValueSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: "The product option's value." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Key-value pairs that hold additional information about the product option value.',
        },
      ),
    ),
  },
  {
    ref: 'AdminUpdateProductOptionValue',
    description: 'The details of updating a product option value.',
  },
)

export type AdminUpdateProductOptionValue = Static<typeof AdminUpdateProductOptionValueSchema>

export const AdminUpdateProductTagSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: "The product tag's value." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product tag's metadata. Can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The product tag's external ID used to link it with external systems.",
      }),
    ),
  },
  { ref: 'AdminUpdateProductTag', description: 'The properties to update in the product tag.' },
)

export type AdminUpdateProductTag = Static<typeof AdminUpdateProductTagSchema>

export const AdminUpdateProductTypeSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: "The product type's value." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product type's metadata. Can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The product type's external ID used to link it with external systems.",
      }),
    ),
  },
  { ref: 'AdminUpdateProductType', description: 'The properties to update in the product type.' },
)

export type AdminUpdateProductType = Static<typeof AdminUpdateProductTypeSchema>

export const AdminUpdatePromotionRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The buy rule's ID." }),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('gte'),
          Type.Literal('lte'),
          Type.Literal('gt'),
          Type.Literal('lt'),
          Type.Literal('eq'),
          Type.Literal('ne'),
          Type.Literal('in'),
        ],
        {
          description:
            "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
        },
      ),
    ),
    description: Type.Optional(Type.String({ description: "The buy rule's description." })),
    attribute: Type.Optional(
      Type.String({
        description:
          'The attribute to compare against when checking whether a promotion can be applied on a cart.',
        examples: ['items.product.id'],
      }),
    ),
    values: Type.Union([
      Type.String({ description: "The attribute's value.", examples: ['prod_123'] }),
      Type.Array(Type.String({ description: 'An attribute value.', examples: ['prod_123'] }), {
        description: 'The allowed attribute values.',
      }),
    ]),
  },
  { ref: 'AdminUpdatePromotionRule', description: 'The properties to update in a buy rule.' },
)

export type AdminUpdatePromotionRule = Static<typeof AdminUpdatePromotionRuleSchema>

export const AdminUpdatePropertyLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The label of the property.' })),
    description: Type.Optional(Type.String({ description: "The property label's description." })),
  },
  { ref: 'AdminUpdatePropertyLabel', description: 'The details to update in a property label.' },
)

export type AdminUpdatePropertyLabel = Static<typeof AdminUpdatePropertyLabelSchema>

export const AdminUpdateRefundReasonSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: "The refund reason's label." })),
    description: Type.Optional(Type.String({ description: "The refund reason's description." })),
    code: Type.Optional(Type.String({ description: "The refund reason's code." })),
  },
  { ref: 'AdminUpdateRefundReason', description: 'The properties to update in the refund reason.' },
)

export type AdminUpdateRefundReason = Static<typeof AdminUpdateRefundReasonSchema>

export const AdminUpdateRegionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The region's name." })),
    currency_code: Type.Optional(Type.String({ description: "The region's currency code." })),
    countries: Type.Optional(
      Type.Array(Type.String({ description: 'A country code.' }), {
        description: "The region's countries.",
      }),
    ),
    automatic_taxes: Type.Optional(
      Type.Boolean({
        description: 'Whether taxes are calculated automatically for carts in the region.',
      }),
    ),
    payment_providers: Type.Optional(
      Type.Array(Type.String({ description: "A payment provider's ID." }), {
        description: 'The payment providers enabled in the region.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The region's metadata. Can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether the prices in the region are tax inclusive.' }),
    ),
  },
  { ref: 'AdminUpdateRegion', description: 'The propeties to update in the region.' },
)

export type AdminUpdateRegion = Static<typeof AdminUpdateRegionSchema>

export const AdminUpdateReservationSchema = Type.Object(
  {
    location_id: Type.Optional(Type.String({ description: 'The ID of the associated location.' })),
    quantity: Type.Optional(Type.Number({ description: 'The reserved quantity.' })),
    description: Type.Optional(Type.String({ description: "The reservation's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The reservation's metadata. Can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateReservation', description: 'The properties to update in the reservation.' },
)

export type AdminUpdateReservation = Static<typeof AdminUpdateReservationSchema>

export const AdminUpdateReturnItemsSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: "The item's quantity." })),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the associated return reason.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The claim's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateReturnItems', description: 'The details to update in the item.' },
)

export type AdminUpdateReturnItems = Static<typeof AdminUpdateReturnItemsSchema>

export const AdminUpdateReturnReasonSchema = Type.Object(
  {
    label: Type.String({ description: "The return reason's label." }),
    value: Type.String({ description: "The return reason's value." }),
    description: Type.Optional(Type.String({ description: "The return reason's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateReturnReason', description: 'The details to update in a return reason.' },
)

export type AdminUpdateReturnReason = Static<typeof AdminUpdateReturnReasonSchema>

export const AdminUpdateReturnRequestSchema = Type.Object(
  {
    location_id: Type.Optional(
      Type.String({ description: 'The ID of the location to return items to.' }),
    ),
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          'Whether the customer should receive notifications about updates to the return.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateReturnRequest', description: "The return's details." },
)

export type AdminUpdateReturnRequest = Static<typeof AdminUpdateReturnRequestSchema>

export const AdminUpdateReturnShippingSchema = Type.Object(
  {
    custom_amount: Type.Optional(
      Type.Number({ description: 'Set a custom price for the shipping method.' }),
    ),
    internal_note: Type.Optional(
      Type.String({ description: 'A note viewed only by admin users.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateReturnShipping', description: "The shipping method's details." },
)

export type AdminUpdateReturnShipping = Static<typeof AdminUpdateReturnShippingSchema>

export const AdminUpdateSalesChannelSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The sales channel's name." })),
    description: Type.Optional(Type.String({ description: "The sales channel's description." })),
    is_disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the sales channel is disabled.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The sales channel's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateSalesChannel', description: 'The properties to update in the sales channel.' },
)

export type AdminUpdateSalesChannel = Static<typeof AdminUpdateSalesChannelSchema>

export const PriceRuleSchema = Type.Object(
  {
    attribute: Type.String({ description: "The rule's attribute." }),
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('lte'),
        Type.Literal('gte'),
      ],
      { description: "The rule's operator." },
    ),
    value: Type.Number({ description: "The rule's value." }),
  },
  { ref: 'PriceRule', description: "The price rule's details." },
)

export type PriceRule = Static<typeof PriceRuleSchema>

export const AdminUpdateShippingOptionPriceWithCurrencySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: "The price's currency code.", examples: ['usd'] }),
    ),
    amount: Type.Optional(Type.Number({ description: "The price's amount." })),
    rules: Type.Optional(
      Type.Array(PriceRuleSchema, {
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      }),
    ),
  },
  {
    ref: 'AdminUpdateShippingOptionPriceWithCurrency',
    description: 'The properties to update in a shipping option price with a currency.',
  },
)

export type AdminUpdateShippingOptionPriceWithCurrency = Static<
  typeof AdminUpdateShippingOptionPriceWithCurrencySchema
>

export const AdminUpdateShippingOptionPriceWithRegionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      }),
    ),
    region_id: Type.Optional(
      Type.String({ description: 'The ID of the region the price is associated with.' }),
    ),
    amount: Type.Optional(Type.Number({ description: "The price's amount." })),
    rules: Type.Optional(
      Type.Array(PriceRuleSchema, {
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      }),
    ),
  },
  {
    ref: 'AdminUpdateShippingOptionPriceWithRegion',
    description: 'The properties to update in a shipping option price with a region.',
  },
)

export type AdminUpdateShippingOptionPriceWithRegion = Static<
  typeof AdminUpdateShippingOptionPriceWithRegionSchema
>

export const AdminUpdateShippingOptionRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The rule's ID." }),
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('in'),
        Type.Literal('lte'),
        Type.Literal('gte'),
        Type.Literal('nin'),
      ],
      { description: 'The operator used to check whether a rule applies.' },
    ),
    attribute: Type.String({
      description: 'The name of a property or table that the rule applies to.',
      examples: ['customer_group'],
    }),
    value: Type.Union([
      Type.String({
        description: 'A value of the attribute that enables this rule.',
        examples: ['cusgroup_123'],
      }),
      Type.Array(
        Type.String({
          description: 'A value of the attribute that enables this rule.',
          examples: ['cusgroup_123'],
        }),
        { description: 'Values of the attribute that enable this rule.' },
      ),
    ]),
  },
  {
    ref: 'AdminUpdateShippingOptionRule',
    description: 'The properties to update in the shipping option rule.',
  },
)

export type AdminUpdateShippingOptionRule = Static<typeof AdminUpdateShippingOptionRuleSchema>

export const AdminUpdateShippingOptionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The shipping option's name." })),
    data: Type.Optional(Type.Object({}, { description: "The shipping option's data." })),
    price_type: Type.Optional(
      Type.Union([Type.Literal('flat'), Type.Literal('calculated')], {
        description: "The shipping option's price type.",
      }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The shipping option's provider id." })),
    shipping_profile_id: Type.Optional(
      Type.String({ description: "The shipping option's shipping profile id." }),
    ),
    type: Type.Optional(AdminCreateShippingOptionTypeSchema),
    type_id: Type.Optional(Type.String({ description: "The shipping option's type id." })),
    prices: Type.Optional(
      Type.Array(
        Type.Union([
          AdminUpdateShippingOptionPriceWithCurrencySchema,
          AdminUpdateShippingOptionPriceWithRegionSchema,
        ]),
        {
          description:
            "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
        },
      ),
    ),
    rules: Type.Optional(
      Type.Array(
        Type.Union([AdminCreateShippingOptionRuleSchema, AdminUpdateShippingOptionRuleSchema]),
        { description: "The shipping option's rules." },
      ),
    ),
    metadata: Type.Optional(Type.Object({}, { description: "The shipping option's metadata." })),
  },
  {
    ref: 'AdminUpdateShippingOption',
    description: 'The properties to update in the shipping option type.',
  },
)

export type AdminUpdateShippingOption = Static<typeof AdminUpdateShippingOptionSchema>

export const AdminUpdateShippingOptionTypeSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: "The shipping option type's code." })),
    description: Type.Optional(
      Type.String({ description: "The shipping option type's description." }),
    ),
    label: Type.Optional(Type.String({ description: "The shipping option type's label." })),
  },
  {
    ref: 'AdminUpdateShippingOptionType',
    description: 'The properties to update in the shipping option type.',
  },
)

export type AdminUpdateShippingOptionType = Static<typeof AdminUpdateShippingOptionTypeSchema>

export const AdminUpdateShippingProfileSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The shipping profile's name." })),
    type: Type.Optional(Type.String({ description: "The shipping profile's type." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping profile's metadata.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  {
    ref: 'AdminUpdateShippingProfile',
    description: 'The properties to update in the shipping profile.',
  },
)

export type AdminUpdateShippingProfile = Static<typeof AdminUpdateShippingProfileSchema>

export const AdminUpdateStockLocationSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The stock location's name." })),
    address: Type.Optional(AdminUpsertStockLocationAddressSchema),
    address_id: Type.Optional(
      Type.String({
        description:
          'The ID of an existing stock location address to associate the stock location with.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The stock location's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateStockLocation', description: 'The properties to update in a stock location.' },
)

export type AdminUpdateStockLocation = Static<typeof AdminUpdateStockLocationSchema>

export const AdminUpdateStoreSupportedCurrencySchema = Type.Object(
  {
    currency_code: Type.String({ description: "The currency's code.", examples: ['usd'] }),
    is_default: Type.Optional(
      Type.Boolean({ description: 'Whether the currency is the default in the store.' }),
    ),
    is_tax_inclusive: Type.Optional(
      Type.Boolean({ description: 'Whether prices using this currency are tax inclusive.' }),
    ),
  },
  {
    ref: 'AdminUpdateStoreSupportedCurrency',
    description: 'The details to update in a supported currency of the store.',
  },
)

export type AdminUpdateStoreSupportedCurrency = Static<
  typeof AdminUpdateStoreSupportedCurrencySchema
>

export const AdminUpdateStoreSupportedLocaleSchema = Type.Object(
  {
    locale_code: Type.String({
      description:
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
      examples: ['fr-FR'],
    }),
  },
  {
    ref: 'AdminUpdateStoreSupportedLocale',
    description: "The payload to update a store's supported locale.",
  },
)

export type AdminUpdateStoreSupportedLocale = Static<typeof AdminUpdateStoreSupportedLocaleSchema>

export const AdminUpdateStoreSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The store's name." })),
    supported_currencies: Type.Optional(
      Type.Array(AdminUpdateStoreSupportedCurrencySchema, {
        description: "The store's supported currencies.",
      }),
    ),
    default_sales_channel_id: Type.Optional(
      Type.String({ description: 'The ID of the default sales channel in the store.' }),
    ),
    default_region_id: Type.Optional(
      Type.String({ description: 'The ID of the default region in the store.' }),
    ),
    default_location_id: Type.Optional(
      Type.String({ description: 'The ID of the default stock location in the store.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The store's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    supported_locales: Type.Optional(
      Type.Array(AdminUpdateStoreSupportedLocaleSchema, {
        description: "The store's supported locales.",
      }),
    ),
  },
  { ref: 'AdminUpdateStore', description: 'The properties to update in a store.' },
)

export type AdminUpdateStore = Static<typeof AdminUpdateStoreSchema>

export const AdminUpdateTaxRateSchema = Type.Object(
  {
    rate: Type.Optional(Type.Number({ description: 'The rate to charge.' })),
    code: Type.Optional(
      Type.String({ description: 'The code that the tax rate is identified by.' }),
    ),
    rules: Type.Optional(
      Type.Array(AdminCreateTaxRateRuleSchema, { description: "The tax rate's rules." }),
    ),
    name: Type.Optional(Type.String({ description: "The tax rate's name." })),
    is_default: Type.Optional(
      Type.Boolean({ description: 'Whether the tax rate is the default in the store.' }),
    ),
    is_combinable: Type.Optional(
      Type.Boolean({
        description: 'Whether the tax rate should be combined with parent rates.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tax rate's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateTaxRate', description: 'The properties to update in the tax rate.' },
)

export type AdminUpdateTaxRate = Static<typeof AdminUpdateTaxRateSchema>

export const AdminUpdateTaxRegionSchema = Type.Object(
  {
    province_code: Type.Optional(
      Type.String({
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tax region's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    provider_id: Type.Optional(
      Type.String({
        description:
          'The ID of the tax provider to use when calculating taxes for this tax region.',
      }),
    ),
  },
  { ref: 'AdminUpdateTaxRegion', description: 'The details to update in a tax region.' },
)

export type AdminUpdateTaxRegion = Static<typeof AdminUpdateTaxRegionSchema>

export const AdminUpdateTranslationSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the translation to update.' }),
    reference: Type.Optional(
      Type.String({
        description: 'The resource that the translation belongs to.',
        examples: ['product'],
      }),
    ),
    reference_id: Type.Optional(
      Type.String({
        description:
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
        examples: ['prod_123'],
      }),
    ),
    locale_code: Type.Optional(
      Type.String({
        description: "The translation's locale code in BCP 47 format.",
        examples: ['fr-FR'],
      }),
    ),
    translations: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
          examples: [
            {
              title: 'Chaussures Modifiées',
              description: 'Des chaussures élégantes et modifiées.',
            },
          ],
        },
      ),
    ),
  },
  { ref: 'AdminUpdateTranslation', description: 'The data for updating a translation.' },
)

export type AdminUpdateTranslation = Static<typeof AdminUpdateTranslationSchema>

export const AdminUpdateUserSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: "The user's first name." })),
    last_name: Type.Optional(Type.String({ description: "The user's last name." })),
    avatar_url: Type.Optional(Type.String({ description: "The URL of the user's avatar." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The user's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'AdminUpdateUser', description: 'The properties to update in a user.' },
)

export type AdminUpdateUser = Static<typeof AdminUpdateUserSchema>

export const AdminUpdateVariantInventoryItemSchema = Type.Object(
  {
    required_quantity: Type.Number({
      description:
        'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
    }),
  },
  {
    ref: 'AdminUpdateVariantInventoryItem',
    description: "The properties to update of the variant's inventory item association.",
  },
)

export type AdminUpdateVariantInventoryItem = Static<typeof AdminUpdateVariantInventoryItemSchema>

export const AdminUpdateViewConfigurationSchema = Type.Object(
  {
    set_active: Type.Optional(Type.Boolean({ description: 'Whether the view is set as active.' })),
    name: Type.Optional(Type.String({ description: "The view's name." })),
    is_system_default: Type.Optional(
      Type.Boolean({ description: 'Whether the view is the system default.' }),
    ),
    configuration: Type.Optional(
      Type.Object(
        {
          search: Type.Optional(Type.String({ description: 'The search query used in the view.' })),
          visible_columns: Type.Optional(
            Type.Array(Type.String({ description: "The visible column's name." }), {
              description: "The configuration's visible columns.",
            }),
          ),
          column_order: Type.Optional(
            Type.Array(Type.String({ description: "The column's name." }), {
              description: 'The columns in the order they should be displayed.',
            }),
          ),
          column_widths: Type.Optional(
            Type.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: Type.Optional(
            Type.Object({}, { description: 'The filters applied to the view.' }),
          ),
          sorting: Type.Optional(
            Type.Object(
              {
                id: Type.String({ description: 'The ID of the sorting column.' }),
                desc: Type.Boolean({ description: 'Whether the sorting is descending.' }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
        },
        { description: "The view's configuration." },
      ),
    ),
  },
  {
    ref: 'AdminUpdateViewConfiguration',
    description: 'The details to update in a view configuration.',
  },
)

export type AdminUpdateViewConfiguration = Static<typeof AdminUpdateViewConfigurationSchema>

export const AdminUploadPreSignedUrlSchema = Type.Object(
  {
    originalname: Type.String({ description: "The file's original name." }),
    size: Type.Number({ description: "The file's size in bytes." }),
    mime_type: Type.String({ description: "The file's mime type.", examples: ['text/csv'] }),
    access: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description:
          'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
      }),
    ),
  },
  { ref: 'AdminUploadPreSignedUrl', description: 'The details of the file to upload.' },
)

export type AdminUploadPreSignedUrl = Static<typeof AdminUploadPreSignedUrlSchema>

export const AdminUploadPreSignedUrlResponseSchema = Type.Object(
  {
    url: Type.String({ description: "The file's pre-signed upload URL." }),
    filename: Type.String({ description: "The file's filename." }),
    originalname: Type.String({ description: "The file's orignal name." }),
    mime_type: Type.String({ description: "The file's mime type.", examples: ['text/csv'] }),
    extension: Type.String({ description: "The file's extension.", examples: ['csv'] }),
    size: Type.Number({ description: "The file's size in bytes." }),
  },
  {
    ref: 'AdminUploadPreSignedUrlResponse',
    description: 'The result of the pre-signed URL upload request.',
  },
)

export type AdminUploadPreSignedUrlResponse = Static<typeof AdminUploadPreSignedUrlResponseSchema>

export const AdminUserSchema = Type.Object(
  {
    id: Type.String({ description: "The user's ID." }),
    email: Type.String({ format: 'email', description: "The user's email." }),
    first_name: Type.String({ description: "The user's first name." }),
    last_name: Type.String({ description: "The user's last name." }),
    avatar_url: Type.String({ description: "The URL of the user's avatar." }),
    metadata: Type.Object(
      {},
      {
        description: "The user's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({ format: 'date-time', description: 'The date the user was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the user was updated.' }),
    deleted_at: Type.String({ format: 'date-time', description: 'The date the user was deleted.' }),
    roles: Type.Optional(
      Type.Array(Type.String({ description: "The role's roles." }), {
        description: "The user's roles.",
      }),
    ),
  },
  { ref: 'AdminUser', description: "The user's details." },
)

export type AdminUser = Static<typeof AdminUserSchema>

export const AdminUserAuthProvidersResponseSchema = Type.Object(
  {
    providers: Type.Array(
      Type.String({ description: "The provider's identifier.", examples: ['emailpass'] }),
      {
        description:
          'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
      },
    ),
  },
  {
    ref: 'AdminUserAuthProvidersResponse',
    description:
      'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  },
)

export type AdminUserAuthProvidersResponse = Static<typeof AdminUserAuthProvidersResponseSchema>

export const AdminUserDeleteResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The user's ID." }),
    object: Type.Optional(
      Type.String({ description: 'The name of the deleted object.', default: 'user' }),
    ),
    deleted: Type.Boolean({ description: 'Whether the user was deleted.' }),
  },
  { ref: 'AdminUserDeleteResponse', description: 'The details of the deleted user.' },
)

export type AdminUserDeleteResponse = Static<typeof AdminUserDeleteResponseSchema>

export const AdminUserListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    users: Type.Array(AdminUserSchema, { description: 'The list of users.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminUserListResponse', description: 'The paginated list of users.' },
)

export type AdminUserListResponse = Static<typeof AdminUserListResponseSchema>

export const AdminUserResetPasswordTokenResponseSchema = Type.Object(
  {
    token: Type.String({
      description:
        "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
    }),
  },
  {
    ref: 'AdminUserResetPasswordTokenResponse',
    description:
      "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  },
)

export type AdminUserResetPasswordTokenResponse = Static<
  typeof AdminUserResetPasswordTokenResponseSchema
>

export const AdminUserResponseSchema = Type.Object(
  { user: AdminUserSchema },
  { ref: 'AdminUserResponse', description: "The user's details." },
)

export type AdminUserResponse = Static<typeof AdminUserResponseSchema>

export const AdminUserRoleListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items retrieved.' }),
    offset: Type.Number({
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
    roles: Type.Array(AdminRbacRoleSchema, { description: 'The list of roles.' }),
  },
  {
    ref: 'AdminUserRoleListResponse',
    description: 'The paginated list of roles assigned to the user.',
  },
)

export type AdminUserRoleListResponse = Static<typeof AdminUserRoleListResponseSchema>

export const AdminViewConfigurationSchema = Type.Object(
  {
    id: Type.String({ description: "The view configuration's ID." }),
    entity: Type.String({ description: 'The entity the view configuration belongs to.' }),
    name: Type.String({ description: "The view configuration's name." }),
    user_id: Type.String({
      description:
        'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
    }),
    is_system_default: Type.Boolean({
      description: 'Whether the view configuration is the system default.',
    }),
    configuration: Type.Optional(
      Type.Object(
        {
          visible_columns: Type.Array(Type.String({ description: "The visible column's name." }), {
            description: "The configuration's visible columns.",
          }),
          column_order: Type.Array(Type.String({ description: "The column's name." }), {
            description: 'The columns in the order they should be displayed.',
          }),
          column_widths: Type.Optional(
            Type.Object({}, { description: 'The column widths in the view.' }),
          ),
          filters: Type.Optional(
            Type.Object({}, { description: 'The filters applied to the view.' }),
          ),
          sorting: Type.Optional(
            Type.Object(
              {
                id: Type.String({ description: 'The ID of the sorting column.' }),
                desc: Type.Boolean({ description: 'Whether the sorting is descending.' }),
              },
              { description: 'The sorting applied to the view.' },
            ),
          ),
          search: Type.Optional(Type.String({ description: "The configuration's search." })),
        },
        { description: "The view's configuration." },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the view configuration was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the view configuration was updated.',
    }),
  },
  { ref: 'AdminViewConfiguration', description: 'The details of a view configuration.' },
)

export type AdminViewConfiguration = Static<typeof AdminViewConfigurationSchema>

export const AdminViewConfigurationResponseSchema = Type.Object(
  { view_configuration: AdminViewConfigurationSchema },
  { ref: 'AdminViewConfigurationResponse', description: 'The details of a view configuration.' },
)

export type AdminViewConfigurationResponse = Static<typeof AdminViewConfigurationResponseSchema>

export const AdminViewsEntityColumnsResponseSchema = Type.Object(
  { columns: Type.Array(AdminColumnSchema, { description: "The view's columns." }) },
  { ref: 'AdminViewsEntityColumnsResponse', description: "The view's columns." },
)

export type AdminViewsEntityColumnsResponse = Static<typeof AdminViewsEntityColumnsResponseSchema>

export const WorkflowExecutionFnSchema = Type.Object(
  {
    state: Type.Union(
      [
        Type.Literal('failed'),
        Type.Literal('not_started'),
        Type.Literal('invoking'),
        Type.Literal('compensating'),
        Type.Literal('done'),
        Type.Literal('reverted'),
        Type.Literal('dormant'),
        Type.Literal('skipped'),
        Type.Literal('skipped_failure'),
        Type.Literal('timeout'),
      ],
      { description: "The invokation step's state." },
    ),
    status: Type.Union(
      [
        Type.Literal('idle'),
        Type.Literal('ok'),
        Type.Literal('waiting_response'),
        Type.Literal('temp_failure'),
        Type.Literal('permanent_failure'),
      ],
      { description: "The invokation step's state." },
    ),
  },
  { ref: 'WorkflowExecutionFn', description: "The state of the step's invokation function." },
)

export type WorkflowExecutionFn = Static<typeof WorkflowExecutionFnSchema>

export const WorkflowExecutionDefinitionSchema = Type.Object(
  {
    async: Type.Optional(Type.Boolean({ description: 'Whether the step is async.' })),
    compensateAsync: Type.Optional(
      Type.Boolean({ description: 'Whether the compensation function of the step is async.' }),
    ),
    noCompensation: Type.Optional(
      Type.Boolean({ description: "Whether the step doesn't have a compensation function." }),
    ),
    continueOnPermanentFailure: Type.Optional(
      Type.Boolean({
        description:
          'Whether the workflow should continue executing even if its status is changed to failed.',
      }),
    ),
    skipOnPermanentFailure: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the step to skip to in case of a permanent failure.',
        }),
        Type.Boolean({
          description:
            'Whether the workflow should skip subsequent steps in case of a permanent failure.',
        }),
      ]),
    ),
    maxRetries: Type.Optional(
      Type.Number({ description: 'The maximum number of times to retry the step.' }),
    ),
    noWait: Type.Optional(
      Type.Boolean({
        description:
          "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
        default: false,
      }),
    ),
    retryInterval: Type.Optional(
      Type.Number({
        description: 'The interval in seconds between retry attempts when the step fails.',
      }),
    ),
    retryIntervalAwaiting: Type.Optional(
      Type.Number({
        description:
          'The interval in seconds to retry a step even if its status is `waiting_response`.',
      }),
    ),
    saveResponse: Type.Optional(
      Type.Boolean({ description: "Whether the step's response is stored." }),
    ),
    timeout: Type.Optional(
      Type.Number({
        description:
          "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
      }),
    ),
    autoRetry: Type.Optional(
      Type.Boolean({
        description: 'Whether the step should be automatically retried if it fails.',
      }),
    ),
    maxAwaitingRetries: Type.Optional(
      Type.Number({
        description:
          "The maximum number of times to retry the step while it's in the `waiting_response` state.",
      }),
    ),
  },
  { ref: 'WorkflowExecutionDefinition', description: "The step's definition details." },
)

export type WorkflowExecutionDefinition = Static<typeof WorkflowExecutionDefinitionSchema>

export const AdminWorkflowExecutionExecutionSchema = Type.Object(
  {
    steps: Type.Record(
      Type.String(),
      Type.Object({
        id: Type.Optional(Type.String({ description: "The step's ID." })),
        invoke: Type.Optional(WorkflowExecutionFnSchema),
        definition: Type.Optional(WorkflowExecutionDefinitionSchema),
        compensate: Type.Optional(WorkflowExecutionFnSchema),
        depth: Type.Optional(
          Type.Number({ description: "The step's depth in the workflow's execution." }),
        ),
        startedAt: Type.Optional(
          Type.Number({ description: 'The timestamp the step started executing.' }),
        ),
      }),
      {
        required: ['id', 'invoke', 'definition', 'compensate', 'depth', 'startedAt'],
        description:
          "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
      },
    ),
  },
  {
    ref: 'AdminWorkflowExecutionExecution',
    description: "The workflow execution's steps details.",
  },
)

export type AdminWorkflowExecutionExecution = Static<typeof AdminWorkflowExecutionExecutionSchema>

export const WorkflowExecutionContextSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {
          invoke: Type.Record(
            Type.String(),
            Type.Object({
              output: Type.Optional(
                Type.Object(
                  {
                    output: Type.Any({ description: "the step's output" }),
                    compensateInput: Type.Any({
                      description: "the compensation function's input.",
                    }),
                  },
                  { description: "The invokation's details." },
                ),
              ),
            }),
            { required: ['output'], description: "The step's invokation details." },
          ),
          payload: Type.Optional(Type.Any({ description: 'the payload of the transaction.' })),
        },
        { description: "The context's data." },
      ),
    ),
    compensate: Type.Object({}, { description: "The context's compensate." }),
    errors: Type.Array(
      Type.Object(
        {
          error: Type.Object({}, { description: "The error's details." }),
          action: Type.String({ description: "The error's action." }),
          handlerType: Type.String({ description: "The error's handler type." }),
        },
        { description: "The error's details." },
      ),
      { description: "The context's errors." },
    ),
  },
  { ref: 'WorkflowExecutionContext', description: "The workflow execution's context." },
)

export type WorkflowExecutionContext = Static<typeof WorkflowExecutionContextSchema>

export const AdminWorkflowExecutionSchema = Type.Object(
  {
    id: Type.String({ description: "The workflow execution's ID." }),
    workflow_id: Type.String({ description: 'The ID of the workflow.' }),
    transaction_id: Type.String({ description: "The workflow execution's transaction ID." }),
    execution: AdminWorkflowExecutionExecutionSchema,
    context: WorkflowExecutionContextSchema,
    state: Type.Union(
      [
        Type.Literal('not_started'),
        Type.Literal('invoking'),
        Type.Literal('waiting_to_compensate'),
        Type.Literal('compensating'),
        Type.Literal('done'),
        Type.Literal('reverted'),
        Type.Literal('failed'),
      ],
      { description: "The workflow execution's state." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the workflow execution was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the workflow execution was updated.',
    }),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the workflow execution was deleted.',
      }),
    ),
  },
  { ref: 'AdminWorkflowExecution', description: "The workflows execution's details." },
)

export type AdminWorkflowExecution = Static<typeof AdminWorkflowExecutionSchema>

export const AdminWorkflowExecutionResponseSchema = Type.Object(
  { workflow_execution: AdminWorkflowExecutionSchema },
  { ref: 'AdminWorkflowExecutionResponse', description: "The workflow execution's details." },
)

export type AdminWorkflowExecutionResponse = Static<typeof AdminWorkflowExecutionResponseSchema>

export const ApiKeyResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The API key's ID." }),
    token: Type.String({ description: "The API key's token." }),
    redacted: Type.String({
      description:
        "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
    }),
    title: Type.String({ description: "The API key's title." }),
    type: Type.Union([Type.Literal('secret'), Type.Literal('publishable')], {
      description:
        "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
    }),
    last_used_at: Type.String({
      format: 'date-time',
      description: 'The date the API key was last used.',
    }),
    created_by: Type.String({ description: 'The ID of the user that created the API key.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the API key was created.',
    }),
    revoked_by: Type.String({ description: 'The ID of the user that revoked the API key.' }),
    revoked_at: Type.String({
      format: 'date-time',
      description: 'The date the API key was revoked.',
    }),
  },
  { ref: 'ApiKeyResponse', description: "The API key's details." },
)

export type ApiKeyResponse = Static<typeof ApiKeyResponseSchema>

export const AuthAdminSessionResponseSchema = Type.Object(
  { user: AdminUserSchema },
  { ref: 'AuthAdminSessionResponse', description: "The authenticated user's details." },
)

export type AuthAdminSessionResponse = Static<typeof AuthAdminSessionResponseSchema>

export const AuthCallbackResponseSchema = Type.Object(
  {
    location: Type.String({
      description:
        'The location to redirect the user to for further authentication with the third-party provider.',
    }),
  },
  { ref: 'AuthCallbackResponse', description: "The authentication's details." },
)

export type AuthCallbackResponse = Static<typeof AuthCallbackResponseSchema>

export const AuthProviderSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
    }),
    identifier: Type.String({
      description: "The provider's static identifier (for example, `oidc` or `emailpass`).",
    }),
    display_name: Type.String({
      description: 'The name to display for the provider in a frontend application.',
    }),
    flow: Type.Union([Type.Literal('credentials'), Type.Literal('redirect')], {
      description:
        'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
    }),
  },
  {
    ref: 'AuthProvider',
    description:
      'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  },
)

export type AuthProvider = Static<typeof AuthProviderSchema>

export const AuthProvidersListResponseSchema = Type.Object(
  { providers: Type.Array(AuthProviderSchema, { description: 'The list of auth providers.' }) },
  {
    ref: 'AuthProvidersListResponse',
    description: 'The response of listing the auth providers available.',
  },
)

export type AuthProvidersListResponse = Static<typeof AuthProvidersListResponseSchema>

export const AuthResponseSchema = Type.Object(
  { token: Type.String({ description: 'The JWT token used for registration or authentication.' }) },
  { ref: 'AuthResponse', description: "The authentication's details." },
)

export type AuthResponse = Static<typeof AuthResponseSchema>

export const StoreCustomerAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    address_name: Type.String({ description: "The address's name." }),
    is_default_shipping: Type.Boolean({
      description: 'Whether the address is used for shipping by default.',
    }),
    is_default_billing: Type.Boolean({
      description: 'Whether the address is used for billing by default.',
    }),
    customer_id: Type.String({ description: 'The ID of the customer the address belongs to.' }),
    company: Type.String({ description: "The address's company." }),
    first_name: Type.String({ description: "The address's first name." }),
    last_name: Type.String({ description: "The address's last name." }),
    address_1: Type.String({ description: "The address's first line." }),
    address_2: Type.String({ description: "The address's second line." }),
    city: Type.String({ description: "The address's city." }),
    country_code: Type.String({ description: "The address's country code.", examples: ['usd'] }),
    province: Type.String({
      description: "The address's lower-case ISO 3166-2 province code.",
      examples: ['us-ca'],
      externalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
    postal_code: Type.String({ description: "The address's postal code." }),
    phone: Type.String({ description: "The address's phone." }),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'StoreCustomerAddress', description: "The customer address's details" },
)

export type StoreCustomerAddress = Static<typeof StoreCustomerAddressSchema>

export const StoreCustomerSchema = Type.Object(
  {
    id: Type.String({ description: "The customer's ID." }),
    email: Type.String({ format: 'email', description: "The customer's email." }),
    default_billing_address_id: Type.String({
      description: 'The ID of the address used for billing by default.',
    }),
    default_shipping_address_id: Type.String({
      description: 'The ID of the address used for shipping by default.',
    }),
    company_name: Type.String({ description: "The customer's company name." }),
    first_name: Type.String({ description: "The customer's first name." }),
    last_name: Type.String({ description: "The customer's last name." }),
    addresses: Type.Array(StoreCustomerAddressSchema, { description: "The customer's addresses." }),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the customer was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the customer was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the customer was deleted.' }),
    ),
  },
  { ref: 'StoreCustomer', description: "The customer's details." },
)

export type StoreCustomer = Static<typeof StoreCustomerSchema>

export const AuthStoreSessionResponseSchema = Type.Object(
  { user: StoreCustomerSchema },
  { ref: 'AuthStoreSessionResponse', description: "The authenticated customer's details." },
)

export type AuthStoreSessionResponse = Static<typeof AuthStoreSessionResponseSchema>

export const BaseRegionCountrySchema = Type.Object(
  {
    id: Type.String({ description: "The country's ID." }),
    iso_2: Type.Optional(Type.String({ description: "The country's iso 2.", examples: ['us'] })),
    iso_3: Type.Optional(Type.String({ description: "The country's iso 3.", examples: ['usa'] })),
    num_code: Type.Optional(
      Type.String({ description: "The country's num code.", examples: [840] }),
    ),
    name: Type.Optional(Type.String({ description: "The country's name." })),
    display_name: Type.Optional(Type.String({ description: "The country's display name." })),
  },
  { ref: 'BaseRegionCountry', description: "The country's details." },
)

export type BaseRegionCountry = Static<typeof BaseRegionCountrySchema>

export const BaseRegionSchema = Type.Object(
  {
    id: Type.String({ description: "The region's ID." }),
    name: Type.String({ description: "The region's name." }),
    currency_code: Type.String({ description: "The region's currency code." }),
    automatic_taxes: Type.Optional(Type.Boolean({ description: "The region's automatic taxes." })),
    countries: Type.Optional(
      Type.Array(BaseRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: Type.Optional(
      Type.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The region's metadata.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The region's created at." }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The region's updated at." }),
    ),
  },
  { ref: 'BaseRegion', description: "The region's details." },
)

export type BaseRegion = Static<typeof BaseRegionSchema>

export const BaseCartAddressSchema = Type.Object(
  {},
  { ref: 'BaseCartAddress', description: "The cart's shipping address." },
)

export type BaseCartAddress = Static<typeof BaseCartAddressSchema>

export const BaseShippingMethodTaxLineSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method this tax line belongs to.',
    }),
    total: Type.Number({ description: "The method's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The method's total excluding taxes, including promotions.",
    }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The charged rate.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider used to calculate the tax line.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
  },
  { ref: 'BaseShippingMethodTaxLine', description: "The tax line's details" },
)

export type BaseShippingMethodTaxLine = Static<typeof BaseShippingMethodTaxLineSchema>

export const BaseShippingMethodAdjustmentSchema = Type.Object(
  {
    shipping_method: Type.Object({}),
    shipping_method_id: Type.String({
      description: 'The ID of the shipping method this adjustment applies on.',
    }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    cart_id: Type.String({ description: 'The ID of the associated cart.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(Type.String({ description: 'The ID of the applied promotion.' })),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
  },
  { ref: 'BaseShippingMethodAdjustment', description: "The adjustment's details." },
)

export type BaseShippingMethodAdjustment = Static<typeof BaseShippingMethodAdjustmentSchema>

export const BaseCartShippingMethodSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping method's ID." }),
    cart_id: Type.String({ description: 'The ID of the cart this shipping method belongs to.' }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount is tax inclusive.",
    }),
    shipping_option_id: Type.Optional(
      Type.String({ description: 'The ID of the shipping option this method was created from.' }),
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The shipping method's data, useful for fulfillment handling by third-party services.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    tax_lines: Type.Optional(
      Type.Array(BaseShippingMethodTaxLineSchema, {
        description: "The shipping method's tax lines.",
      }),
    ),
    adjustments: Type.Optional(
      Type.Array(BaseShippingMethodAdjustmentSchema, {
        description: "The shipping method's adjustments, such as applied promotions.",
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
    original_total: Type.Optional(
      Type.Number({
        description: "The shipping method's original total before discounts, including taxes.",
      }),
    ),
    original_subtotal: Type.Optional(
      Type.Number({
        description: "The shipping method's original subtotal before discounts, excluding taxes.",
      }),
    ),
    original_tax_total: Type.Optional(
      Type.Number({ description: "The shipping method's original tax total before discounts." }),
    ),
    total: Type.Optional(
      Type.Number({ description: "The shipping method's total after discounts, including taxes." }),
    ),
    subtotal: Type.Optional(
      Type.Number({
        description: "The shipping method's subtotal before discounts, excluding taxes.",
      }),
    ),
    tax_total: Type.Optional(
      Type.Number({ description: "The shipping method's tax total after discounts." }),
    ),
    discount_total: Type.Optional(
      Type.Number({
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
      }),
    ),
    discount_tax_total: Type.Optional(
      Type.Number({
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
      }),
    ),
  },
  { ref: 'BaseCartShippingMethod', description: "A cart's shipping method." },
)

export type BaseCartShippingMethod = Static<typeof BaseCartShippingMethodSchema>

export const BaseCartSchema = Type.Object(
  {
    id: Type.String({ description: "The cart's ID." }),
    region: Type.Optional(BaseRegionSchema),
    region_id: Type.Optional(Type.String({ description: "The cart's region id." })),
    customer_id: Type.Optional(Type.String({ description: "The cart's customer id." })),
    sales_channel_id: Type.Optional(Type.String({ description: "The cart's sales channel id." })),
    email: Type.Optional(Type.String({ format: 'email', description: "The cart's email." })),
    currency_code: Type.String({ description: "The cart's currency code." }),
    shipping_address: Type.Optional(BaseCartAddressSchema),
    billing_address: Type.Optional(BaseCartAddressSchema),
    items: Type.Optional(Type.Array(Type.Object({}), { description: "The cart's items." })),
    shipping_methods: Type.Optional(
      Type.Array(BaseCartShippingMethodSchema, { description: "The cart's shipping methods." }),
    ),
    payment_collection: Type.Optional(BasePaymentCollectionSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The cart's metadata.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The cart's created at." }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The cart's updated at." }),
    ),
    original_item_total: Type.Number({
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: Type.Number({
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: Type.Number({
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: Type.Number({
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: Type.Number({
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: Type.Number({
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: Type.Number({
      description:
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: Type.Number({
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: Type.Number({
      description:
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: Type.Number({
      description: "The cart's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: Type.Number({
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: Type.Number({
      description:
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: Type.Number({
      description:
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
    }),
    discount_tax_total: Type.Number({
      description:
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: Type.Number({ description: "The cart's gift card total." }),
    gift_card_tax_total: Type.Number({ description: "The cart's gift card tax total." }),
    shipping_total: Type.Number({
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: Type.Number({
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: Type.Number({
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: Type.Number({
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    completed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the cart was completed.' }),
    ),
  },
  { ref: 'BaseCart', description: "The item's cart." },
)

export type BaseCart = Static<typeof BaseCartSchema>

export const BaseLineItemAdjustmentSchema = Type.Object(
  {
    item: Type.Object({}),
    item_id: Type.String({ description: 'The ID of the item this adjustment applies on.' }),
    id: Type.String({ description: "The adjustment's ID." }),
    code: Type.Optional(Type.String({ description: "The adjustment's code." })),
    amount: Type.Number({ description: "The adjustment's amount." }),
    cart_id: Type.String({ description: 'The ID of the cart this adjustment belongs to.' }),
    description: Type.Optional(Type.String({ description: "The adjustment's description." })),
    promotion_id: Type.Optional(
      Type.String({ description: 'The ID of the promotion applied by this adjustment.' }),
    ),
    provider_id: Type.Optional(Type.String({ description: "The adjustment's provider ID." })),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the adjustment was updated.',
    }),
  },
  { ref: 'BaseLineItemAdjustment', description: "The adjustment's details." },
)

export type BaseLineItemAdjustment = Static<typeof BaseLineItemAdjustmentSchema>

export const BaseCartLineItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    subtitle: Type.Optional(Type.String({ description: "The item's subtitle." })),
    thumbnail: Type.Optional(Type.String({ description: "The item's thumbnail." })),
    quantity: Type.Number({ description: "The item's quantity." }),
    product: Type.Optional(BaseProductSchema),
    product_id: Type.Optional(Type.String({ description: "The item's product id." })),
    product_title: Type.Optional(Type.String({ description: "The item's product title." })),
    product_description: Type.Optional(
      Type.String({ description: "The item's product description." }),
    ),
    product_subtitle: Type.Optional(Type.String({ description: "The item's product subtitle." })),
    product_type: Type.Optional(Type.String({ description: "The item's product type." })),
    product_collection: Type.Optional(
      Type.String({ description: "The item's product collection." }),
    ),
    product_handle: Type.Optional(Type.String({ description: "The item's product handle." })),
    variant: Type.Optional(BaseProductVariantSchema),
    variant_id: Type.Optional(Type.String({ description: "The item's variant id." })),
    variant_sku: Type.Optional(Type.String({ description: "The item's variant sku." })),
    variant_barcode: Type.Optional(Type.String({ description: "The item's variant barcode." })),
    variant_title: Type.Optional(Type.String({ description: "The item's variant title." })),
    variant_option_values: Type.Optional(
      Type.Object({}, { description: "The item's variant option values." }),
    ),
    requires_shipping: Type.Boolean({ description: "The item's requires shipping." }),
    is_discountable: Type.Boolean({ description: "The item's is discountable." }),
    is_tax_inclusive: Type.Boolean({ description: "The item's is tax inclusive." }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: "The item's compare at unit price." }),
    ),
    unit_price: Type.Number({ description: "The item's unit price." }),
    tax_lines: Type.Optional(Type.Array(Type.Object({}), { description: "The item's tax lines." })),
    adjustments: Type.Optional(
      Type.Array(BaseLineItemAdjustmentSchema, { description: "The item's adjustments." }),
    ),
    cart: BaseCartSchema,
    cart_id: Type.String({ description: "The item's cart id." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The item's created at." }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The item's updated at." }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The item's deleted at." }),
    ),
    original_total: Type.Optional(
      Type.Number({
        description: "The line item's original total before discounts, including taxes.",
      }),
    ),
    original_subtotal: Type.Optional(
      Type.Number({
        description: "The line item's original subtotal before discounts, excluding taxes.",
      }),
    ),
    original_tax_total: Type.Optional(
      Type.Number({ description: "The line item's original tax total before discounts." }),
    ),
    item_total: Type.Optional(
      Type.Number({ description: "The line item's total after discounts, including taxes." }),
    ),
    item_subtotal: Type.Optional(
      Type.Number({ description: "The line item's subtotal before discounts, excluding taxes." }),
    ),
    item_tax_total: Type.Optional(
      Type.Number({ description: "The line item's tax total after discounts." }),
    ),
    total: Type.Optional(
      Type.Number({ description: "The line item's total after discounts, including taxes." }),
    ),
    subtotal: Type.Optional(
      Type.Number({ description: "The line item's subtotal before discounts, excluding taxes." }),
    ),
    tax_total: Type.Optional(
      Type.Number({ description: "The line item's tax total after discounts." }),
    ),
    discount_total: Type.Optional(
      Type.Number({
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts.',
      }),
    ),
    discount_tax_total: Type.Optional(
      Type.Number({
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
      }),
    ),
  },
  { ref: 'BaseCartLineItem', description: "The tax line's item." },
)

export type BaseCartLineItem = Static<typeof BaseCartLineItemSchema>

export const BaseFulfillmentProviderSchema = Type.Object(
  {
    id: Type.String({ description: "The provider's ID." }),
    is_enabled: Type.Boolean({ description: 'Whether the provider is enabled.' }),
  },
  { ref: 'BaseFulfillmentProvider', description: "The fulfillment provider's details." },
)

export type BaseFulfillmentProvider = Static<typeof BaseFulfillmentProviderSchema>

export const BaseLineItemTaxLineSchema = Type.Object(
  {
    item: BaseCartLineItemSchema,
    item_id: Type.String({ description: 'The ID of the line item this tax line belongs to.' }),
    total: Type.Number({ description: "The item's total including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    id: Type.String({ description: "The tax line's ID." }),
    description: Type.Optional(Type.String({ description: "The tax line's description." })),
    tax_rate_id: Type.Optional(Type.String({ description: 'The ID of the applied tax rate.' })),
    code: Type.String({ description: 'The code that the tax rate is identified by.' }),
    rate: Type.Number({ description: 'The charged rate.' }),
    provider_id: Type.Optional(
      Type.String({ description: 'The ID of the tax provider used to calculate the tax line.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the tax line was updated.',
    }),
  },
  { ref: 'BaseLineItemTaxLine', description: "The tax line's details." },
)

export type BaseLineItemTaxLine = Static<typeof BaseLineItemTaxLineSchema>

export const CampaignResponseSchema = Type.Object(
  {
    id: Type.String({ description: "The campaign's ID." }),
    name: Type.String({ description: "The campaign's name." }),
    description: Type.String({ description: "The campaign's description." }),
    currency: Type.String({ description: "The campaign's currency." }),
    campaign_identifier: Type.String({ description: "The campaign's campaign identifier." }),
    starts_at: Type.String({ description: "The campaign's starts at." }),
    ends_at: Type.String({ description: "The campaign's ends at." }),
    budget: Type.Object(
      {
        id: Type.String({ description: "The budget's ID." }),
        type: Type.Union([Type.Literal('spend'), Type.Literal('usage')]),
        currency_code: Type.String({ description: "The budget's currency code." }),
        limit: Type.Number({ description: "The budget's limit." }),
        used: Type.Number({ description: "The budget's used." }),
      },
      { description: "The campaign's budget." },
    ),
  },
  { ref: 'CampaignResponse', description: "The campaign's details." },
)

export type CampaignResponse = Static<typeof CampaignResponseSchema>

export const CreateAddressSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer this address belongs to.' }),
    ),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The address's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'CreateAddress', description: 'The address to create.' },
)

export type CreateAddress = Static<typeof CreateAddressSchema>

export const CustomerGroupInCustomerFiltersSchema = Type.Object(
  {
    id: Type.Union([
      Type.String({ description: "Filter by a group's ID." }),
      Type.Array(Type.String({ description: "A group's ID." }), {
        description: 'Filter by group IDs.',
      }),
    ]),
    name: Type.Union([
      Type.String({ description: "Filter by a group's name." }),
      Type.Array(Type.String({ description: "A group's name." }), {
        description: 'Filter by group names.',
      }),
    ]),
    created_at: Type.Object(
      {
        $and: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: Type.Optional(
          Type.Union([
            Type.String({ description: 'Filter by an exact match.' }),
            Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: Type.Optional(
          Type.String({ description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            Type.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            Type.Array(
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: Type.Optional(
          Type.String({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: Type.Optional(
          Type.String({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: Type.Optional(
          Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
        ),
        $re: Type.Optional(
          Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: Type.Optional(
          Type.String({
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: Type.Optional(
          Type.String({ description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: Type.Optional(
          Type.Boolean({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's creation date." },
    ),
    updated_at: Type.Object(
      {
        $and: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: Type.Optional(
          Type.Union([
            Type.String({ description: 'Filter by an exact match.' }),
            Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: Type.Optional(
          Type.String({ description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            Type.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            Type.Array(
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: Type.Optional(
          Type.String({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: Type.Optional(
          Type.String({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: Type.Optional(
          Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
        ),
        $re: Type.Optional(
          Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: Type.Optional(
          Type.String({
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: Type.Optional(
          Type.String({ description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: Type.Optional(
          Type.Boolean({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's update date." },
    ),
    deleted_at: Type.Object(
      {
        $and: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: Type.Optional(
          Type.Array(Type.Object({}), {
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: Type.Optional(
          Type.Union([
            Type.String({ description: 'Filter by an exact match.' }),
            Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
              description: 'Filter by exact matches.',
            }),
          ]),
        ),
        $ne: Type.Optional(
          Type.String({ description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
            description: 'Filter by values in this array.',
          }),
        ),
        $nin: Type.Optional(
          Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
            description: 'Filter by values not in this array.',
          }),
        ),
        $not: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            Type.Object(
              {},
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
            Type.Array(
              Type.String({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              { description: 'Filter by values not matching the conditions in this parameter.' },
            ),
          ]),
        ),
        $gt: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: Type.Optional(
          Type.String({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: Type.Optional(
          Type.String({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: Type.Optional(
          Type.String({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: Type.Optional(
          Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
        ),
        $re: Type.Optional(
          Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: Type.Optional(
          Type.String({
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: Type.Optional(
          Type.String({ description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
            { description: 'Filter arrays that have overlapping values with this parameter.' },
          ),
        ),
        $contains: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
            { description: 'Filter arrays that contain some of the values of this parameter.' },
          ),
        ),
        $contained: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Filter arrays that contain all values of this parameter.',
            }),
            { description: 'Filter arrays that contain all values of this parameter.' },
          ),
        ),
        $exists: Type.Optional(
          Type.Boolean({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      },
      { description: "Filter by the group's deletion date." },
    ),
  },
  {
    ref: 'CustomerGroupInCustomerFilters',
    description: 'Filter by customer groups to get their associated customers.',
  },
)

export type CustomerGroupInCustomerFilters = Static<typeof CustomerGroupInCustomerFiltersSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('invalid_state_error'),
          Type.Literal('invalid_request_error'),
          Type.Literal('api_error'),
          Type.Literal('unknown_error'),
        ],
        { description: 'A slug code to indicate the type of the error.' },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Description of the error that occurred.',
        examples: ['first_name must be a string'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('QueryRunnerAlreadyReleasedError'),
          Type.Literal('TransactionAlreadyStartedError'),
          Type.Literal('TransactionNotStartedError'),
          Type.Literal('conflict'),
          Type.Literal('unauthorized'),
          Type.Literal('payment_authorization_error'),
          Type.Literal('duplicate_error'),
          Type.Literal('not_allowed'),
          Type.Literal('invalid_data'),
          Type.Literal('not_found'),
          Type.Literal('database_error'),
          Type.Literal('unexpected_state'),
          Type.Literal('invalid_argument'),
          Type.Literal('unknown_error'),
        ],
        { description: 'A slug indicating the type of the error.' },
      ),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const InventoryLevelSchema = Type.Object(
  {
    id: Type.String({ description: "The inventory level's ID." }),
    inventory_item_id: Type.String({ description: 'The ID of the associated inventory item.' }),
    location_id: Type.String({ description: 'The ID of the associated location.' }),
    stocked_quantity: Type.Number({ description: "The inventory level's stocked quantity." }),
    reserved_quantity: Type.Number({ description: "The inventory level's reserved quantity." }),
    available_quantity: Type.Number({ description: "The inventory level's available quantity." }),
    incoming_quantity: Type.Number({ description: "The inventory level's incoming quantity." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The inventory level's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'InventoryLevel', description: "The inventory level's details" },
)

export type InventoryLevel = Static<typeof InventoryLevelSchema>

export const OrderReturnItemSchema = Type.Object(
  {
    id: Type.String({ description: "The return item's ID." }),
    quantity: Type.Number({ description: "The return item's quantity." }),
    received_quantity: Type.Optional(
      Type.Number({
        description:
          'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
      }),
    ),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the return reason associated with the item.' }),
    ),
    item_id: Type.String({ description: 'The ID of the associated order item.' }),
    return_id: Type.String({ description: 'The ID of the return this return item belongs to.' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    order_id: Type.String({ description: 'The ID of the order the return belongs to.' }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    ),
    damaged_quantity: Type.Optional(Type.Number({ description: "The item's damaged quantity." })),
  },
  { ref: 'OrderReturnItem', description: "The item's items." },
)

export type OrderReturnItem = Static<typeof OrderReturnItemSchema>

export const OrderClaimSchema = Type.Object(
  {
    id: Type.String({ description: "The claim's ID." }),
    order_id: Type.String({ description: 'The ID of the order associated with the claim.' }),
    claim_items: Type.Array(BaseClaimItemSchema, {
      description: 'The order items targetted by the claim.',
    }),
    additional_items: Type.Array(BaseClaimItemSchema, {
      description: 'The outbound or new items of the claim.',
    }),
    return: Type.Optional(Type.Object({})),
    return_id: Type.Optional(Type.String({ description: 'The ID of the associated return.' })),
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether the customer should be notified about changes in the claim.',
      }),
    ),
    refund_amount: Type.Optional(Type.Number({ description: 'The amount to be refunded.' })),
    display_id: Type.Number({ description: "The claim's display ID." }),
    shipping_methods: Type.Optional(
      Type.Array(OrderShippingMethodSchema, { description: "The claim's shipping methods." }),
    ),
    transactions: Type.Optional(
      Type.Array(OrderTransactionSchema, {
        description: "The claim's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
      }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The claim's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The claim's creation date." }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: "The claim's update date." }),
    ),
    type: Type.Union([Type.Literal('replace'), Type.Literal('refund')], {
      description: "The claim's type.",
    }),
    order: Type.Optional(OrderSchema),
    order_version: Type.Number({ description: "The claim's order version." }),
    raw_refund_amount: Type.Optional(
      Type.Union([
        Type.String({ description: "The claim's raw refund amount." }),
        Type.Number({ description: "The claim's raw refund amount." }),
        Type.String({ description: "The claim's raw refund amount." }),
        Type.Number({ description: "The claim's raw refund amount." }),
      ]),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the claim.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the claim was deleted.' }),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the claim was canceled.' }),
    ),
  },
  { ref: 'OrderClaim', description: "The order change's claim." },
)

export type OrderClaim = Static<typeof OrderClaimSchema>

export const ReturnSchema = Type.Object(
  {
    id: Type.String({ description: "The return's ID." }),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('requested'),
        Type.Literal('received'),
        Type.Literal('partially_received'),
      ],
      { description: "The return's status." },
    ),
    refund_amount: Type.Optional(
      Type.Number({ description: 'The amount refunded by this return.' }),
    ),
    order_id: Type.String({ description: 'The ID of the associated order.' }),
    items: Type.Array(OrderReturnItemSchema, { description: "The return's items." }),
    shipping_methods: Type.Optional(
      Type.Array(OrderShippingMethodSchema, { description: "The return's shipping methods." }),
    ),
    transactions: Type.Optional(
      Type.Array(OrderTransactionSchema, { description: "The return's transactions." }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was updated.' }),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was canceled.' }),
    ),
    raw_refund_amount: Type.Optional(
      Type.Union([
        Type.String({ description: "The return order's raw refund amount." }),
        Type.Number({ description: "The return order's raw refund amount." }),
        Type.String({ description: "The return order's raw refund amount." }),
        Type.Number({ description: "The return order's raw refund amount." }),
      ]),
    ),
    order: Type.Optional(OrderSchema),
    exchange_id: Type.Optional(
      Type.String({ description: 'The ID of the exchange this return belongs to, if any.' }),
    ),
    exchange: Type.Optional(Type.Object({})),
    claim_id: Type.Optional(
      Type.String({ description: 'The ID of the claim this return belongs to, if any.' }),
    ),
    claim: Type.Optional(OrderClaimSchema),
    display_id: Type.Number({ description: "The return order's display ID." }),
    location_id: Type.Optional(
      Type.String({ description: 'The ID of the stock location the items are returned to.' }),
    ),
    no_notification: Type.Optional(
      Type.Boolean({ description: 'Whether to notify the customer about changes in the return.' }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the return.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was deleted.' }),
    ),
    requested_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was requested.' }),
    ),
    received_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the return was received.' }),
    ),
  },
  { ref: 'Return', description: "The return's details." },
)

export type Return = Static<typeof ReturnSchema>

export const OrderExchangeSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order the exchange is created for.' }),
    additional_items: Type.Array(BaseExchangeItemSchema, {
      description: 'The new items (outbound) sent by the exchange.',
    }),
    no_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the customer notifications when the exchange is updated.',
      }),
    ),
    difference_due: Type.Optional(
      Type.Number({
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      }),
    ),
    return: Type.Optional(ReturnSchema),
    return_id: Type.Optional(Type.String({ description: 'The ID of the associated exchange.' })),
    id: Type.String({ description: "The exchange's ID." }),
    display_id: Type.Number({ description: "The exchange's display ID." }),
    shipping_methods: Type.Optional(
      Type.Array(OrderShippingMethodSchema, {
        description: 'The shipping methods used to send the new (outbound) items.',
      }),
    ),
    transactions: Type.Optional(
      Type.Array(OrderTransactionSchema, {
        description: "The exchange's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
      }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date that the exchange was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date that the exchange was updated.' }),
    ),
    order: Type.Optional(OrderSchema),
    order_version: Type.Number({
      description: 'The version of the order when the exchange is applied.',
    }),
    raw_difference_due: Type.Optional(
      Type.Union([
        Type.String({ description: "The exchange's raw difference due." }),
        Type.Number({ description: "The exchange's raw difference due." }),
        Type.String({ description: "The exchange's raw difference due." }),
        Type.Number({ description: "The exchange's raw difference due." }),
      ]),
    ),
    allow_backorder: Type.Optional(
      Type.Boolean({
        description:
          'Whether variants that are out of stock can be added to the exchange as outbound items.',
      }),
    ),
    created_by: Type.Optional(
      Type.String({ description: 'The ID of the user that created the exchange.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the exchange was deleted.' }),
    ),
    canceled_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the exchange was canceled.' }),
    ),
  },
  { ref: 'OrderExchange', description: "The order change's exchange." },
)

export type OrderExchange = Static<typeof OrderExchangeSchema>

export const OrderChangeActionSchema = Type.Object(
  {
    id: Type.String({ description: "The action's ID." }),
    order_change_id: Type.String({
      description: 'The ID of the order change that the action belongs to.',
    }),
    order_change: Type.Object({}),
    order_id: Type.String({ description: 'The ID of the order the associated change is for.' }),
    return_id: Type.String({ description: 'The ID of the associated return.' }),
    claim_id: Type.String({ description: 'The ID of the associated claim.' }),
    exchange_id: Type.String({ description: 'The ID of the associated exchange.' }),
    order: OrderSchema,
    reference: Type.Union(
      [
        Type.Literal('claim'),
        Type.Literal('exchange'),
        Type.Literal('return'),
        Type.Literal('order_shipping_method'),
      ],
      { description: 'The name of the table this action applies on.' },
    ),
    reference_id: Type.String({ description: 'The ID of the record in the referenced table.' }),
    action: Type.Union(
      [
        Type.Literal('CANCEL_RETURN_ITEM'),
        Type.Literal('FULFILL_ITEM'),
        Type.Literal('DELIVER_ITEM'),
        Type.Literal('CANCEL_ITEM_FULFILLMENT'),
        Type.Literal('ITEM_ADD'),
        Type.Literal('ITEM_REMOVE'),
        Type.Literal('ITEM_UPDATE'),
        Type.Literal('RECEIVE_DAMAGED_RETURN_ITEM'),
        Type.Literal('RECEIVE_RETURN_ITEM'),
        Type.Literal('RETURN_ITEM'),
        Type.Literal('SHIPPING_ADD'),
        Type.Literal('SHIPPING_REMOVE'),
        Type.Literal('SHIP_ITEM'),
        Type.Literal('WRITE_OFF_ITEM'),
        Type.Literal('REINSTATE_ITEM'),
      ],
      { description: 'The applied action.' },
    ),
    details: Type.Object(
      {},
      { description: "The action's details.", examples: [{ reference_id: 123, quantity: 1 }] },
    ),
    internal_note: Type.String({ description: "A note that's viewed only by admin users." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the action was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the action was updated.',
    }),
    ordering: Type.Number({
      description: "The action's ordering among other actions in the same order change.",
    }),
  },
  { ref: 'OrderChangeAction', description: "The order change action's details." },
)

export type OrderChangeAction = Static<typeof OrderChangeActionSchema>

export const OrderChangeSchema = Type.Object(
  {
    id: Type.String({ description: "The order change's ID." }),
    version: Type.Number({
      description:
        "The order change's version. This will be the order's version when the change is applied.",
    }),
    change_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('return'),
          Type.Literal('exchange'),
          Type.Literal('claim'),
          Type.Literal('edit'),
        ],
        { description: "The order change's type." },
      ),
    ),
    order_id: Type.String({ description: 'The ID of the order this change applies on.' }),
    return_id: Type.String({ description: 'The ID of the associated return.' }),
    exchange_id: Type.String({ description: 'The ID of the associated exchange.' }),
    claim_id: Type.String({ description: 'The ID of the associated claim.' }),
    order: Type.Object({}),
    return_order: Type.Object({}),
    exchange: OrderExchangeSchema,
    claim: OrderClaimSchema,
    actions: Type.Array(OrderChangeActionSchema, { description: "The order change's actions." }),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('requested'),
        Type.Literal('pending'),
        Type.Literal('confirmed'),
        Type.Literal('declined'),
      ],
      { description: "The order change's status." },
    ),
    requested_by: Type.String({ description: 'The ID of the user that requested the change.' }),
    requested_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was requested.',
    }),
    confirmed_by: Type.String({
      description: 'The ID of the user that confirmed the order change.',
    }),
    confirmed_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was confirmed.',
    }),
    declined_by: Type.String({ description: 'The ID of the user that declined the order change.' }),
    declined_reason: Type.String({ description: 'The reason the order change was declined.' }),
    metadata: Type.Object(
      {},
      {
        description: "The order change's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    declined_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was declined.',
    }),
    canceled_by: Type.String({ description: 'The ID of the user that canceled the order change.' }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was canceled.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order change was updated.',
    }),
    carry_over_promotions: Type.Optional(
      Type.Boolean({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      }),
    ),
    no_notification: Type.Optional(
      Type.Boolean({
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      }),
    ),
  },
  { ref: 'OrderChange', description: "The order change's details." },
)

export type OrderChange = Static<typeof OrderChangeSchema>

export const RefundReasonResponseSchema = Type.Object(
  { refund_reason: AdminRefundReasonSchema },
  { ref: 'RefundReasonResponse', description: "The refund reason's details." },
)

export type RefundReasonResponse = Static<typeof RefundReasonResponseSchema>

export const SearchHighlightOptionsSchema = Type.Object(
  {
    fields: Type.Array(Type.String({ description: "A field's dotted path." }), {
      description: 'The dotted paths of the fields to highlight.',
    }),
    pre_tag: Type.Optional(
      Type.String({ description: 'The tag inserted before a matched term. Defaults to `<mark>`.' }),
    ),
    post_tag: Type.Optional(
      Type.String({ description: 'The tag inserted after a matched term. Defaults to `</mark>`.' }),
    ),
    snippet: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
        }),
        Type.Object(
          { length: Type.Number({ description: 'The length of the cropped fragment.' }) },
          {
            description:
              "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          },
        ),
      ]),
    ),
  },
  {
    ref: 'SearchHighlightOptions',
    description: "How the matched terms are highlighted in a search result's hits.",
  },
)

export type SearchHighlightOptions = Static<typeof SearchHighlightOptionsSchema>

export const SearchVectorOptionsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
      }),
    ),
    value: Type.Optional(
      Type.Array(Type.Number({ description: 'A component of the embedding.' }), {
        description:
          "A pre-computed embedding to search with. It's mutually exclusive with `query`.",
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
      }),
    ),
    semantic_ratio: Type.Optional(
      Type.Number({
        description:
          "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
      }),
    ),
  },
  { ref: 'SearchVectorOptions', description: 'The options of a vector, or semantic, search.' },
)

export type SearchVectorOptions = Static<typeof SearchVectorOptionsSchema>

export const SearchOptionsSchema = Type.Object(
  {
    attributes_to_search_on: Type.Optional(
      Type.Array(Type.String({ description: "A field's dotted path." }), {
        description:
          'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
      }),
    ),
    match_strategy: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all'), Type.Literal('last')], {
        description:
          'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
      }),
    ),
    typo_tolerance: Type.Optional(
      Type.Boolean({
        description:
          "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
      }),
    ),
    facets: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String({ description: 'A facet to compute alongside the hits.' }),
          Type.Object(
            {
              field: Type.String({ description: 'The dotted path of the field to facet on.' }),
              type: Type.Optional(
                Type.Literal('value', {
                  description:
                    'Count the documents per distinct value of the field. This is the default\nfacet type.',
                }),
              ),
              limit: Type.Optional(
                Type.Number({ description: 'The maximum number of facet values to return.' }),
              ),
              sort: Type.Optional(
                Type.Union([Type.Literal('count'), Type.Literal('alpha')], {
                  description:
                    'Whether to order the returned values by their count or alphabetically.',
                }),
              ),
              query: Type.Optional(
                Type.String({
                  description: 'Restrict the returned facet values to those matching this string.',
                }),
              ),
            },
            { description: 'A facet to compute alongside the hits.' },
          ),
          Type.Object(
            {
              field: Type.String({ description: 'The dotted path of the field to facet on.' }),
              type: Type.String({
                description: 'Count the documents falling in each of the requested `ranges`.',
              }),
              ranges: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      key: Type.Optional(
                        Type.String({ description: 'A key identifying the range in the result.' }),
                      ),
                      from: Type.Optional(
                        Type.Union([
                          Type.String({ description: "The range's inclusive lower bound." }),
                          Type.Number({ description: "The range's inclusive lower bound." }),
                        ]),
                      ),
                      to: Type.Optional(
                        Type.Union([
                          Type.String({ description: "The range's exclusive upper bound." }),
                          Type.Number({ description: "The range's exclusive upper bound." }),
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
          Type.Object(
            {
              field: Type.String({ description: 'The dotted path of the field to facet on.' }),
              type: Type.String({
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
    disjunctive_facets: Type.Optional(
      Type.Boolean({
        description:
          'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
      }),
    ),
    highlight: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
        }),
        SearchHighlightOptionsSchema,
      ]),
    ),
    distinct: Type.Optional(
      Type.String({ description: 'Return at most one hit per distinct value of this field.' }),
    ),
    min_score: Type.Optional(
      Type.Number({ description: 'Discard the hits scoring below this threshold.' }),
    ),
    include_score: Type.Optional(
      Type.Boolean({ description: "Whether to return each hit's relevance score." }),
    ),
    locales: Type.Optional(
      Type.Array(Type.String({ description: 'A locale in BCP 47 format.' }), {
        description:
          'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
      }),
    ),
    vector: Type.Optional(SearchVectorOptionsSchema),
    count: Type.Optional(
      Type.Union([Type.Literal('estimated'), Type.Literal('exact'), Type.Literal('none')], {
        description:
          'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
      }),
    ),
  },
  {
    ref: 'SearchOptions',
    description: 'The options changing how a search query is matched, scored, and aggregated.',
  },
)

export type SearchOptions = Static<typeof SearchOptionsSchema>

export const SearchPaginationSchema = Type.Object(
  {
    skip: Type.Optional(
      Type.Number({
        description:
          "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
      }),
    ),
    take: Type.Optional(Type.Number({ description: 'The maximum number of hits to return.' })),
    order: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
        },
      ),
    ),
    cursor: Type.Optional(
      Type.String({
        description:
          "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
      }),
    ),
  },
  {
    ref: 'SearchPagination',
    description: "How a search query's results are paginated and sorted.",
  },
)

export type SearchPagination = Static<typeof SearchPaginationSchema>

export const SearchResultMetadataSchema = Type.Object(
  {
    skip: Type.Number({ description: 'The number of documents skipped before the returned hits.' }),
    take: Type.Number({ description: 'The maximum number of hits returned.' }),
    count: Type.Number({
      description:
        "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
    }),
    next_cursor: Type.Optional(
      Type.String({
        description:
          "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
      }),
    ),
    query: Type.Optional(
      Type.String({ description: 'The free-text query that the result was computed for.' }),
    ),
    processing_time_ms: Type.Optional(
      Type.Number({
        description: 'How long the search engine took to run the query, in milliseconds.',
      }),
    ),
  },
  {
    ref: 'SearchResultMetadata',
    description: 'The pagination and timing details of a search result.',
  },
)

export type SearchResultMetadata = Static<typeof SearchResultMetadataSchema>

export const StoreAcceptOrderTransferSchema = Type.Object(
  {
    token: Type.String({
      description: "The order transfer's token issued when the transfer was requested.",
    }),
  },
  { ref: 'StoreAcceptOrderTransfer', description: 'The details of accepting the order transfer.' },
)

export type StoreAcceptOrderTransfer = Static<typeof StoreAcceptOrderTransferSchema>

export const StoreAddCartShippingMethodsBaseSchema = Type.Object(
  {
    option_id: Type.String({ description: 'The ID of the shipping option to add to the cart.' }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping#data-request-body-parameter',
            description: 'Learn more about the data parameter.',
          },
        },
      ),
    ),
  },
  { ref: 'StoreAddCartShippingMethodsBase', description: "The shipping method's details." },
)

export type StoreAddCartShippingMethodsBase = Static<typeof StoreAddCartShippingMethodsBaseSchema>

export const StoreAddGiftCardToCartSchema = Type.Object(
  { code: Type.String({ description: "The gift card's code." }) },
  { ref: 'StoreAddGiftCardToCart', description: 'The details to add a gift card to the cart.' },
)

export type StoreAddGiftCardToCart = Static<typeof StoreAddGiftCardToCartSchema>

export const StoreAddStoreCreditsToCartSchema = Type.Object(
  { amount: Type.Number({ description: 'The amount of store credits to add to the cart.' }) },
  {
    ref: 'StoreAddStoreCreditsToCart',
    description: 'The details to add store credits to the cart.',
  },
)

export type StoreAddStoreCreditsToCart = Static<typeof StoreAddStoreCreditsToCartSchema>

export const StoreCalculatedPriceSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the price set from which the price was selected.' }),
    is_calculated_price_price_list: Type.Optional(
      Type.Boolean({ description: 'Whether the calculated price belongs to a price list.' }),
    ),
    is_calculated_price_tax_inclusive: Type.Optional(
      Type.Boolean({
        description: 'Whether the calculated price is tax inclusive.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
      }),
    ),
    calculated_amount: Type.Number({
      description:
        "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
    }),
    calculated_amount_with_tax: Type.Optional(
      Type.Number({ description: 'The `calculated_amount` with taxes applied.' }),
    ),
    calculated_amount_without_tax: Type.Optional(
      Type.Number({ description: 'The `calculated_amount` without taxes applied.' }),
    ),
    is_original_price_price_list: Type.Optional(
      Type.Boolean({ description: 'Whether the original price belongs to a price list.' }),
    ),
    is_original_price_tax_inclusive: Type.Optional(
      Type.Boolean({
        description: 'Whether the original price is tax inclusive.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
      }),
    ),
    original_amount: Type.Number({
      description:
        "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
    }),
    currency_code: Type.String({
      description:
        "The currency code of the calculated price, or `null` if there isn't a calculated price.",
    }),
    calculated_price: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'The ID of the price.' }),
          price_list_id: Type.String({ description: 'The ID of the associated price list.' }),
          price_list_type: Type.String({
            description: "The price list's type. For example, `sale` or `override`.",
          }),
          min_quantity: Type.Number({
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
          max_quantity: Type.Number({
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
        },
        { description: "The calculated price's details." },
      ),
    ),
    original_price: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'The ID of the price.' }),
          price_list_id: Type.String({ description: 'The ID of the associated price list.' }),
          price_list_type: Type.String({
            description: "The price list's type. For example, `sale` or `override`.",
          }),
          min_quantity: Type.Number({
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
          max_quantity: Type.Number({
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
        },
        { description: "The origin price's details." },
      ),
    ),
    original_amount_with_tax: Type.Number({
      description: 'The original amount with taxes applied.',
    }),
    original_amount_without_tax: Type.Number({ description: 'The original amount without taxes.' }),
  },
  { ref: 'StoreCalculatedPrice', description: "The shipping option's calculated price." },
)

export type StoreCalculatedPrice = Static<typeof StoreCalculatedPriceSchema>

export const StoreRegionSchema = Type.Object(
  {
    id: Type.String({ description: "The region's ID." }),
    name: Type.String({ description: "The region's name." }),
    currency_code: Type.String({ description: "The region's currency code.", examples: ['usd'] }),
    automatic_taxes: Type.Optional(
      Type.Boolean({
        description:
          'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
      }),
    ),
    countries: Type.Optional(
      Type.Array(BaseRegionCountrySchema, { description: "The region's countries." }),
    ),
    payment_providers: Type.Optional(
      Type.Array(AdminPaymentProviderSchema, { description: "The region's payment providers." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The region's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the region was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the region was updated.' }),
    ),
  },
  { ref: 'StoreRegion', description: "The region's details." },
)

export type StoreRegion = Static<typeof StoreRegionSchema>

export const StoreCartAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer the address belongs to.' }),
    ),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The address's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'StoreCartAddress', description: "The address's details." },
)

export type StoreCartAddress = Static<typeof StoreCartAddressSchema>

export const StoreProductTypeSchema = Type.Object(
  {
    id: Type.String({ description: "The product type's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product type's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the product type was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the product type was updated.',
    }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product type was deleted.' }),
    ),
    value: Type.String({ description: "The type's value." }),
    external_id: Type.Optional(
      Type.String({ description: "The type's external ID used to link it with external systems." }),
    ),
  },
  { ref: 'StoreProductType', description: "The product type's details." },
)

export type StoreProductType = Static<typeof StoreProductTypeSchema>

export const StoreProductOptionValueSchema = Type.Object(
  {
    id: Type.String({ description: "The value's ID." }),
    value: Type.String({ description: 'The value.' }),
    option: Type.Optional(Type.Object({})),
    option_id: Type.Optional(
      Type.String({ description: 'The ID of the option this value belongs to.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The value's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the value was deleted.' }),
    ),
    rank: Type.Optional(
      Type.Number({ description: 'The rank of the value among other option values.' }),
    ),
  },
  { ref: 'StoreProductOptionValue', description: "The product option value's details." },
)

export type StoreProductOptionValue = Static<typeof StoreProductOptionValueSchema>

export const StoreProductOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The option's ID." }),
    title: Type.String({ description: "The option's title." }),
    product: Type.Optional(Type.Object({})),
    values: Type.Optional(
      Type.Array(StoreProductOptionValueSchema, { description: "The option's values." }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The option's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the product option was deleted.' }),
    ),
    products: Type.Optional(
      Type.Array(BaseProductSchema, { description: 'The products that use the option.' }),
    ),
    is_exclusive: Type.Boolean({ description: 'Whether the option is exclusive to a product.' }),
  },
  { ref: 'StoreProductOption', description: "The product option's details." },
)

export type StoreProductOption = Static<typeof StoreProductOptionSchema>

export const StoreProductVariantSchema = Type.Object(
  {
    options: Type.Array(StoreProductOptionValueSchema, { description: "The variant's options." }),
    product: Type.Optional(Type.Object({})),
    length: Type.Number({ description: "The variant's length." }),
    title: Type.String({ description: "The variant's title." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The variant's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    id: Type.String({ description: "The variant's ID." }),
    width: Type.Number({ description: "The variant's width." }),
    weight: Type.Number({ description: "The variant's weight." }),
    height: Type.Number({ description: "The variant's height." }),
    origin_country: Type.String({ description: "The variant's origin country." }),
    hs_code: Type.String({ description: "The variant's HS code." }),
    mid_code: Type.String({ description: "The variant's MID code." }),
    material: Type.String({ description: "The variant's material." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the variant was deleted.',
    }),
    product_id: Type.Optional(
      Type.String({ description: 'The ID of the product this variant belongs to.' }),
    ),
    sku: Type.String({ description: "The variant's SKU." }),
    barcode: Type.String({ description: "The variant's barcode." }),
    ean: Type.String({ description: "The variant's EAN." }),
    upc: Type.String({ description: "The variant's UPC." }),
    allow_backorder: Type.Boolean({
      description: "Whether the variant can be ordered even if it's not in stock.",
    }),
    manage_inventory: Type.Boolean({
      description:
        "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
        description: "Storefront guide: How to retrieve a product variant's inventory details.",
      },
    }),
    inventory_quantity: Type.Optional(
      Type.Number({
        description:
          "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
          description: "Storefront guide: How to retrieve a product variant's inventory details.",
        },
      }),
    ),
    variant_rank: Type.Optional(
      Type.Number({ description: "The variant's rank among its siblings." }),
    ),
    calculated_price: Type.Optional(BaseCalculatedPriceSetSchema),
    thumbnail: Type.String({ description: "The variant's thumbnail." }),
    images: Type.Optional(
      Type.Array(BaseProductImageSchema, { description: "The variant's images." }),
    ),
  },
  { ref: 'StoreProductVariant', description: "The variant's details." },
)

export type StoreProductVariant = Static<typeof StoreProductVariantSchema>

export const StoreCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The collection's ID." }),
    title: Type.String({ description: "The collection's title." }),
    handle: Type.String({ description: "The collection's handle." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the collection was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the collection was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the collection was deleted.',
    }),
    products: Type.Optional(
      Type.Array(Type.Object({}), { description: "The collection's products." }),
    ),
    metadata: Type.Object(
      {},
      {
        description: "The collection's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    external_id: Type.Optional(
      Type.String({
        description: "The collection's external ID used to link it with external systems.",
      }),
    ),
  },
  { ref: 'StoreCollection', description: "The collection's details." },
)

export type StoreCollection = Static<typeof StoreCollectionSchema>

export const StoreProductTagSchema = Type.Object(
  {
    id: Type.String({ description: "The tag's ID." }),
    value: Type.String({ description: "The tag's value." }),
    created_at: Type.String({ format: 'date-time', description: 'The date the tag was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the tag was updated.' }),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the tag was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The tag's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({ description: "The tag's external ID used to link it with external systems." }),
    ),
  },
  { ref: 'StoreProductTag', description: "The tag's details." },
)

export type StoreProductTag = Static<typeof StoreProductTagSchema>

export const StoreProductImageSchema = Type.Object(
  {
    id: Type.String({ description: "The image's ID." }),
    url: Type.String({ description: "The image's URL." }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the image was deleted.' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The image's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    rank: Type.Number({ description: "The image's rank among its sibling images" }),
  },
  { ref: 'StoreProductImage', description: "The image's details." },
)

export type StoreProductImage = Static<typeof StoreProductImageSchema>

export const StoreProductSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.Object({}), { description: "The product's categories." }),
    ),
    type: Type.Optional(StoreProductTypeSchema),
    length: Type.Number({ description: "The product's length." }),
    title: Type.String({ description: "The product's title." }),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('proposed'),
        Type.Literal('published'),
        Type.Literal('rejected'),
      ],
      { description: "The product's status." },
    ),
    options: Type.Array(StoreProductOptionSchema, { description: "The product's options." }),
    description: Type.String({ description: "The product's description." }),
    id: Type.String({ description: "The product's ID." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The product's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the product was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the product was updated.',
    }),
    variants: Type.Array(StoreProductVariantSchema, { description: "The product's variants." }),
    handle: Type.String({ description: "The product's handle." }),
    subtitle: Type.String({ description: "The product's subtitle." }),
    is_giftcard: Type.Boolean({ description: 'Whether the product is a gift card.' }),
    thumbnail: Type.String({ description: "The product's thumbnail URL." }),
    width: Type.Number({ description: "The product's width." }),
    weight: Type.Number({ description: "The product's weight." }),
    height: Type.Number({ description: "The product's height." }),
    origin_country: Type.String({ description: "The product's origin country." }),
    hs_code: Type.String({ description: "The product's HS code." }),
    mid_code: Type.String({ description: "The product's MID code." }),
    material: Type.String({ description: "The product's material." }),
    collection: Type.Optional(StoreCollectionSchema),
    collection_id: Type.String({
      description: 'The ID of the collection that the product belongs to.',
    }),
    type_id: Type.String({ description: "The ID of the product's type." }),
    tags: Type.Optional(Type.Array(StoreProductTagSchema, { description: "The product's tags." })),
    images: Type.Array(StoreProductImageSchema, { description: "The product's images." }),
    discountable: Type.Boolean({ description: 'Whether the product can be discounted.' }),
    external_id: Type.String({
      description: 'The ID of the product in an external service or system.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the product was deleted.',
    }),
  },
  { ref: 'StoreProduct', description: "The product's details." },
)

export type StoreProduct = Static<typeof StoreProductSchema>

export const StoreCartLineItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    title: Type.String({ description: "The item's title." }),
    subtitle: Type.Optional(Type.String({ description: "The item's subtitle." })),
    thumbnail: Type.Optional(Type.String({ description: "The item's thumbnail URL." })),
    quantity: Type.Number({ description: "The item's quantity." }),
    product: Type.Optional(StoreProductSchema),
    product_id: Type.Optional(Type.String({ description: 'The ID of the associated product.' })),
    product_title: Type.Optional(Type.String({ description: "The item's product title." })),
    product_description: Type.Optional(
      Type.String({ description: "The item's product description." }),
    ),
    product_subtitle: Type.Optional(Type.String({ description: "The item's product subtitle." })),
    product_type: Type.Optional(
      Type.String({ description: "The ID of the associated product's type." }),
    ),
    product_collection: Type.Optional(
      Type.String({ description: "The ID of the associated product's collection." }),
    ),
    product_handle: Type.Optional(Type.String({ description: "The item's product handle." })),
    variant: Type.Optional(StoreProductVariantSchema),
    variant_id: Type.Optional(
      Type.String({ description: 'The ID of the associated product variant.' }),
    ),
    variant_sku: Type.Optional(Type.String({ description: "The item's variant SKU." })),
    variant_barcode: Type.Optional(Type.String({ description: "The item's variant barcode." })),
    variant_title: Type.Optional(Type.String({ description: "The item's variant title." })),
    variant_option_values: Type.Optional(
      Type.Object(
        {},
        {
          description: "The associated variant's value for the product's options.",
          examples: [{ Color: 'Red' }],
        },
      ),
    ),
    requires_shipping: Type.Boolean({ description: 'Whether the item requires shipping.' }),
    is_discountable: Type.Boolean({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: Type.Boolean({ description: "Whether the item's price includes taxes." }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: 'The original price of the item before a promotion or sale.' }),
    ),
    unit_price: Type.Number({ description: 'The price of a single quantity of the item.' }),
    tax_lines: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            BaseLineItemTaxLineSchema,
            Type.Object(
              {
                item: Type.Object(
                  {},
                  { description: 'The details of the item that the tax line belongs to.' },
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
    adjustments: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            BaseLineItemAdjustmentSchema,
            Type.Object(
              {
                item: Type.Object(
                  {},
                  { description: 'The details of the item that the adjustment belongs to.' },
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
    cart: Type.Object({}),
    cart_id: Type.String({ description: 'The ID of the cart that the line item belongs to.' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the item was deleted.' }),
    ),
    original_total: Type.Optional(
      Type.Number({
        description:
          "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    original_subtotal: Type.Optional(
      Type.Number({
        description:
          "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    original_tax_total: Type.Optional(
      Type.Number({
        description:
          "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_total: Type.Optional(
      Type.Number({
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_subtotal: Type.Optional(
      Type.Number({
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    item_tax_total: Type.Optional(
      Type.Number({
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    total: Type.Optional(
      Type.Number({
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    subtotal: Type.Optional(
      Type.Number({
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    tax_total: Type.Optional(
      Type.Number({
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
    discount_total: Type.Optional(
      Type.Number({
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
      }),
    ),
    discount_tax_total: Type.Optional(
      Type.Number({
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      }),
    ),
  },
  { ref: 'StoreCartLineItem', description: "The item's details." },
)

export type StoreCartLineItem = Static<typeof StoreCartLineItemSchema>

export const StoreCartShippingMethodSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping method's ID." }),
    cart_id: Type.String({ description: 'The ID of the cart this shipping method belongs to.' }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount is tax inclusive.",
    }),
    shipping_option_id: Type.Optional(
      Type.String({ description: 'The ID of the shipping option this method was created from.' }),
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "The shipping method's data, useful for fulfillment handling by third-party services.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
          },
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The shipping method's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    tax_lines: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            BaseShippingMethodTaxLineSchema,
            Type.Object(
              {
                shipping_method: Type.Object(
                  {},
                  { description: 'The details of the method that the tax line belongs to.' },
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
    adjustments: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            BaseShippingMethodAdjustmentSchema,
            Type.Object(
              {
                shipping_method: Type.Object(
                  {},
                  { description: 'The details of the method that the adjustment belongs to.' },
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
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
    original_total: Type.Optional(
      Type.Number({
        description:
          "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    original_subtotal: Type.Optional(
      Type.Number({
        description:
          "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    original_tax_total: Type.Optional(
      Type.Number({
        description:
          "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    total: Type.Optional(
      Type.Number({
        description:
          "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    subtotal: Type.Optional(
      Type.Number({
        description:
          "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    tax_total: Type.Optional(
      Type.Number({
        description:
          "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
    discount_total: Type.Optional(
      Type.Number({
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
      }),
    ),
    discount_tax_total: Type.Optional(
      Type.Number({
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      }),
    ),
  },
  { ref: 'StoreCartShippingMethod', description: "A cart's shipping method." },
)

export type StoreCartShippingMethod = Static<typeof StoreCartShippingMethodSchema>

export const StorePaymentProviderSchema = Type.Object(
  { id: Type.String({ description: "The payment provider's ID." }) },
  { ref: 'StorePaymentProvider', description: "The payment provider's details" },
)

export type StorePaymentProvider = Static<typeof StorePaymentProviderSchema>

export const StorePaymentSessionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment session's ID." }),
    amount: Type.Number({ description: "The payment session's amount." }),
    currency_code: Type.String({
      description: "The payment session's currency code.",
      examples: ['usd'],
    }),
    provider_id: Type.String({
      description: 'The ID of the payment provider processing this session.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      },
    ),
    context: Type.Optional(
      Type.Object(
        {},
        {
          description: "The context around the payment, such as the customer's details.",
          examples: [{ customer: { id: 'cus_123' } }],
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('authorized'),
        Type.Literal('captured'),
        Type.Literal('canceled'),
        Type.Literal('pending'),
        Type.Literal('requires_more'),
        Type.Literal('error'),
      ],
      { description: "The payment session's status." },
    ),
    authorized_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment session was authorized.',
      }),
    ),
    payment_collection: Type.Optional(Type.Object({})),
    payment: Type.Optional(BasePaymentSchema),
  },
  { ref: 'StorePaymentSession', description: "The payment session's details." },
)

export type StorePaymentSession = Static<typeof StorePaymentSessionSchema>

export const StorePaymentCollectionSchema = Type.Object(
  {
    id: Type.String({ description: "The payment collection's ID." }),
    currency_code: Type.String({ description: "The payment collection's currency code." }),
    amount: Type.Number({ description: 'The total amount to be paid.' }),
    authorized_amount: Type.Optional(
      Type.Number({ description: "The total authorized amount of the collection's payments." }),
    ),
    captured_amount: Type.Optional(
      Type.Number({ description: "The total captured amount of the collection's payments." }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: "The total refunded amount of the collection's payments." }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was completed.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was created.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payment collection was updated.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The payment collection's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
      ],
      { description: "The payment collection's status." },
    ),
    payment_providers: Type.Array(StorePaymentProviderSchema, {
      description: "The payment provider used to process the collection's payments and sessions.",
    }),
    payment_sessions: Type.Optional(
      Type.Array(StorePaymentSessionSchema, {
        description: "The payment collection's payment sessions.",
      }),
    ),
    payments: Type.Optional(
      Type.Array(BasePaymentSchema, { description: "The payment collection's payments." }),
    ),
  },
  { ref: 'StorePaymentCollection', description: "The payment collection's details." },
)

export type StorePaymentCollection = Static<typeof StorePaymentCollectionSchema>

export const StoreCartPromotionSchema = Type.Object(
  {
    id: Type.String({ description: "The promotion's ID." }),
    code: Type.Optional(Type.String({ description: "The promotion's code." })),
    is_automatic: Type.Optional(Type.Boolean({ description: "The promotion's is automatic." })),
    application_method: Type.Optional(
      Type.Object(
        {
          value: Type.String({ description: "The application method's value." }),
          type: Type.Union([Type.Literal('fixed'), Type.Literal('percentage')], {
            description: "The application method's type.",
          }),
          currency_code: Type.String({ description: "The application method's currency code." }),
        },
        { description: "The promotion's application method." },
      ),
    ),
  },
  { ref: 'StoreCartPromotion', description: "The promotion's promotions." },
)

export type StoreCartPromotion = Static<typeof StoreCartPromotionSchema>

export const StoreCartSchema = Type.Object(
  {
    id: Type.String({ description: "The cart's ID." }),
    region: Type.Optional(StoreRegionSchema),
    region_id: Type.Optional(
      Type.String({ description: 'The ID of the region the cart belongs to.' }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer the cart belongs to.' }),
    ),
    sales_channel_id: Type.Optional(
      Type.String({
        description:
          "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email of the customer the cart belongs to.',
      }),
    ),
    currency_code: Type.String({ description: "The cart's currency code.", examples: ['usd'] }),
    shipping_address: Type.Optional(StoreCartAddressSchema),
    billing_address: Type.Optional(StoreCartAddressSchema),
    items: Type.Optional(Type.Array(StoreCartLineItemSchema, { description: "The cart's items." })),
    shipping_methods: Type.Optional(
      Type.Array(StoreCartShippingMethodSchema, { description: "The cart's shipping methods." }),
    ),
    payment_collection: Type.Optional(StorePaymentCollectionSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The cart's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the cart was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the cart was updated.' }),
    ),
    original_item_total: Type.Number({
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: Type.Number({
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: Type.Number({
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: Type.Number({
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: Type.Number({
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: Type.Number({
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: Type.Number({
      description:
        "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: Type.Number({
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: Type.Number({
      description:
        "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: Type.Number({
      description: "The cart's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: Type.Number({
      description:
        "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: Type.Number({
      description:
        "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: Type.Number({
      description:
        'The total amount of discounts applied to the cart, including the tax portion of discounts.',
    }),
    discount_tax_total: Type.Number({
      description:
        "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: Type.Number({
      description: 'The total gift card amount applied on the cart.',
    }),
    gift_card_tax_total: Type.Number({
      description: 'The total taxes applied on the gift card amount.',
    }),
    shipping_total: Type.Number({
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: Type.Number({
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: Type.Number({
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: Type.Number({
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    promotions: Type.Array(StoreCartPromotionSchema, { description: "The cart's promotions." }),
    completed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the cart was completed.' }),
    ),
  },
  { ref: 'StoreCart', description: "The cart's details." },
)

export type StoreCart = Static<typeof StoreCartSchema>

export const StoreCartAddPromotionSchema = Type.Object(
  {
    promo_codes: Type.Array(Type.String({ description: 'A promotion code.' }), {
      description: 'Promotion codes to add to the cart.',
    }),
  },
  { ref: 'StoreCartAddPromotion', description: "The promotion's details." },
)

export type StoreCartAddPromotion = Static<typeof StoreCartAddPromotionSchema>

export const StoreCartRemovePromotionSchema = Type.Object(
  {
    promo_codes: Type.Array(
      Type.String({ description: 'A promotion code to remove from the cart.' }),
      { description: 'The promotion code to remove from the cart.' },
    ),
  },
  { ref: 'StoreCartRemovePromotion', description: 'The promotion code to remove from the cart.' },
)

export type StoreCartRemovePromotion = Static<typeof StoreCartRemovePromotionSchema>

export const StoreCartResponseSchema = Type.Object(
  { cart: StoreCartSchema },
  { ref: 'StoreCartResponse', description: "The cart's details." },
)

export type StoreCartResponse = Static<typeof StoreCartResponseSchema>

export const StorePriceRuleSchema = Type.Object(
  {
    id: Type.String({ description: "The price rule's ID." }),
    attribute: Type.String({ description: "The price rule's attribute." }),
    operator: Type.Union(
      [
        Type.Literal('gt'),
        Type.Literal('lt'),
        Type.Literal('eq'),
        Type.Literal('lte'),
        Type.Literal('gte'),
      ],
      { description: "The price rule's operator." },
    ),
    value: Type.String({ description: "The price rule's value." }),
  },
  { ref: 'StorePriceRule', description: "The price rule's details." },
)

export type StorePriceRule = Static<typeof StorePriceRuleSchema>

export const StorePriceSchema = Type.Object(
  {
    id: Type.String({ description: "The price's ID." }),
    currency_code: Type.String({
      description: "The price's ISO 2 currency code.",
      examples: ['usd'],
    }),
    amount: Type.Number({ description: "The price's amount." }),
    min_quantity: Type.Number({
      description: 'The minimum quantity required in the cart for the price to apply.',
    }),
    max_quantity: Type.Number({
      description: 'The maximum quantity required in the cart for the price to apply.',
    }),
    price_rules: Type.Optional(
      Type.Array(StorePriceRuleSchema, { description: "The price's rules." }),
    ),
  },
  { ref: 'StorePrice', description: "The price's details." },
)

export type StorePrice = Static<typeof StorePriceSchema>

export const StoreCartShippingOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option's ID." }),
    name: Type.String({ description: "The shipping option's name." }),
    price_type: Type.Union([Type.Literal('flat'), Type.Literal('calculated')], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
    }),
    service_zone_id: Type.String({
      description: 'The ID of the service zone the shipping option belongs to.',
    }),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider handling this option.',
    }),
    provider: Type.Object(
      {
        id: Type.String({ description: "The provider's ID." }),
        is_enabled: Type.Boolean({ description: 'Whether the provider is enabled.' }),
      },
      { description: "The fulfillment provider's details." },
    ),
    type: Type.Object(
      {
        id: Type.String({ description: "The type's ID." }),
        label: Type.String({ description: "The type's label." }),
        description: Type.String({ description: "The type's description." }),
        code: Type.String({ description: "The type's code." }),
      },
      { description: "The shipping option type's details." },
    ),
    shipping_profile_id: Type.String({ description: 'The ID of the associated shipping profile.' }),
    amount: Type.Number({
      description:
        "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
    }),
    data: Type.Object(
      {},
      {
        description: "The shipping option's data, useful for the provider handling fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    prices: Type.Array(StorePriceSchema, { description: "The shipping option's prices." }),
    calculated_price: StoreCalculatedPriceSchema,
    insufficient_inventory: Type.Boolean({
      description:
        "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
    }),
  },
  { ref: 'StoreCartShippingOption', description: "The shipping option's details." },
)

export type StoreCartShippingOption = Static<typeof StoreCartShippingOptionSchema>

export const StoreClaimStoreCreditAccountParamsSchema = Type.Object(
  { code: Type.String({ description: "The store credit account's code." }) },
  {
    ref: 'StoreClaimStoreCreditAccountParams',
    description: 'The parameters required to claim a store credit account.',
  },
)

export type StoreClaimStoreCreditAccountParams = Static<
  typeof StoreClaimStoreCreditAccountParamsSchema
>

export const StoreStoreCreditAccountSchema = Type.Object(
  {
    customer: StoreCustomerSchema,
    id: Type.String({ description: "The store credit account's ID." }),
    customer_id: Type.Optional(
      Type.String({
        description: 'The ID of the customer that the store credit account belongs to.',
      }),
    ),
    currency_code: Type.String({
      description: "The store credit account's currency code.",
      examples: ['usd'],
    }),
    credits: Type.Number({ description: "The account's credits." }),
    debits: Type.Number({ description: "The account's debits." }),
    balance: Type.Number({ description: "The store credit account's balance." }),
    metadata: Type.Object(
      {},
      {
        description: "The store credit account's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the store credit account was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the store credit account was updated.',
    }),
    code: Type.Optional(Type.String({ description: "The store credit account's code." })),
  },
  { ref: 'StoreStoreCreditAccount', description: "The store credit account's details." },
)

export type StoreStoreCreditAccount = Static<typeof StoreStoreCreditAccountSchema>

export const StoreClaimStoreCreditAccountResponseSchema = Type.Object(
  { store_credit_account: StoreStoreCreditAccountSchema },
  {
    ref: 'StoreClaimStoreCreditAccountResponse',
    description: 'The details of the claimed store credit account.',
  },
)

export type StoreClaimStoreCreditAccountResponse = Static<
  typeof StoreClaimStoreCreditAccountResponseSchema
>

export const StoreCollectionResponseSchema = Type.Object(
  { collection: StoreCollectionSchema },
  { ref: 'StoreCollectionResponse', description: "The collection's details." },
)

export type StoreCollectionResponse = Static<typeof StoreCollectionResponseSchema>

export const StoreCreateCartSchema = Type.Object(
  {
    region_id: Type.Optional(
      Type.String({
        description:
          "The ID of the cart's region. This affects the prices and currency of the cart.",
      }),
    ),
    shipping_address: Type.Optional(StoreCartAddressSchema),
    billing_address: Type.Optional(StoreCartAddressSchema),
    email: Type.Optional(
      Type.String({ format: 'email', description: "The email of the cart's customer." }),
    ),
    currency_code: Type.Optional(
      Type.String({
        description:
          "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
        examples: ['usd'],
      }),
    ),
    items: Type.Optional(Type.Array(StoreCartLineItemSchema, { description: "The cart's items." })),
    sales_channel_id: Type.Optional(
      Type.String({
        description:
          "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The cart's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'StoreCreateCart', description: 'The details of the cart to be created.' },
)

export type StoreCreateCart = Static<typeof StoreCreateCartSchema>

export const StoreCreateCustomerSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: "The customer's email." })),
    company_name: Type.Optional(Type.String({ description: "The customer's company name." })),
    first_name: Type.Optional(Type.String({ description: "The customer's first name." })),
    last_name: Type.Optional(Type.String({ description: "The customer's last name." })),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'StoreCreateCustomer', description: 'The details of the customer to create.' },
)

export type StoreCreateCustomer = Static<typeof StoreCreateCustomerSchema>

export const StoreCreateCustomerAddressSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: "The customer's first name." })),
    last_name: Type.Optional(Type.String({ description: "The customer's last name." })),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(Type.String({ description: "The address's country code." })),
    province: Type.Optional(
      Type.String({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    address_name: Type.Optional(Type.String({ description: "The address's name." })),
    is_default_shipping: Type.Optional(
      Type.Boolean({
        description: 'Whether the address is used by default for shipping during checkout.',
      }),
    ),
    is_default_billing: Type.Optional(
      Type.Boolean({
        description: 'Whether the address is used by default for billing during checkout.',
      }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Holds custom key-value pairs.' })),
  },
  { ref: 'StoreCreateCustomerAddress', description: "The address's details." },
)

export type StoreCreateCustomerAddress = Static<typeof StoreCreateCustomerAddressSchema>

export const StoreCreatePaymentCollectionSchema = Type.Object(
  { cart_id: Type.String({ description: 'The ID of the cart this payment collection is for.' }) },
  {
    ref: 'StoreCreatePaymentCollection',
    description: 'The details of the payment collection to create.',
  },
)

export type StoreCreatePaymentCollection = Static<typeof StoreCreatePaymentCollectionSchema>

export const StoreCreateReturnItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    reason_id: Type.Optional(
      Type.String({ description: 'The ID of the associated return reason.' }),
    ),
    note: Type.Optional(
      Type.String({ description: 'A note with more details about the returned item.' }),
    ),
  },
  { ref: 'StoreCreateReturnItem', description: 'The details of the line item to create.' },
)

export type StoreCreateReturnItem = Static<typeof StoreCreateReturnItemSchema>

export const StoreCreateReturnShippingSchema = Type.Object(
  {
    option_id: Type.String({ description: 'The ID of the shipping option to use.' }),
    price: Type.Optional(Type.Number({ description: "The shipping's price." })),
  },
  { ref: 'StoreCreateReturnShipping', description: "The return's shipping details." },
)

export type StoreCreateReturnShipping = Static<typeof StoreCreateReturnShippingSchema>

export const StoreCreateReturnSchema = Type.Object(
  {
    order_id: Type.String({ description: 'The ID of the order this return is created for.' }),
    items: Type.Array(StoreCreateReturnItemSchema, { description: "The return's items." }),
    return_shipping: StoreCreateReturnShippingSchema,
    note: Type.Optional(Type.String({ description: 'A note with more details about the return.' })),
    receive_now: Type.Optional(
      Type.Boolean({ description: 'Whether to mark the return as received.' }),
    ),
    location_id: Type.Optional(
      Type.String({ description: 'The ID of the location that items are returned to.' }),
    ),
  },
  { ref: 'StoreCreateReturn', description: 'The details of the return to create.' },
)

export type StoreCreateReturn = Static<typeof StoreCreateReturnSchema>

export const StoreCurrencySchema = Type.Object(
  {
    code: Type.String({ description: "The currency's code.", examples: ['usd'] }),
    symbol: Type.String({ description: "The currency's symbol." }),
    symbol_native: Type.String({ description: "The currency's symbol native." }),
    name: Type.String({ description: "The currency's name." }),
    decimal_digits: Type.Number({ description: "The currency's decimal digits." }),
    rounding: Type.Number({ description: "The currency's rounding." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the currency was deleted.',
    }),
  },
  { ref: 'StoreCurrency', description: "The currency's details." },
)

export type StoreCurrency = Static<typeof StoreCurrencySchema>

export const StoreCurrencyListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total count of items.' }),
    currencies: Type.Array(StoreCurrencySchema, { description: 'The list of currencies.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'StoreCurrencyListResponse', description: 'The paginated list of currencies.' },
)

export type StoreCurrencyListResponse = Static<typeof StoreCurrencyListResponseSchema>

export const StoreCurrencyResponseSchema = Type.Object(
  { currency: StoreCurrencySchema },
  { ref: 'StoreCurrencyResponse', description: "The currency's details." },
)

export type StoreCurrencyResponse = Static<typeof StoreCurrencyResponseSchema>

export const StoreCustomerAddressListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    addresses: Type.Array(StoreCustomerAddressSchema, { description: 'The list of addresses.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'StoreCustomerAddressListResponse',
    description: 'The paginated list of customer addresses.',
  },
)

export type StoreCustomerAddressListResponse = Static<typeof StoreCustomerAddressListResponseSchema>

export const StoreCustomerAddressResponseSchema = Type.Object(
  { address: StoreCustomerAddressSchema },
  { ref: 'StoreCustomerAddressResponse', description: "The address's details." },
)

export type StoreCustomerAddressResponse = Static<typeof StoreCustomerAddressResponseSchema>

export const StoreCustomerResponseSchema = Type.Object(
  { customer: StoreCustomerSchema },
  { ref: 'StoreCustomerResponse', description: "The customer's details." },
)

export type StoreCustomerResponse = Static<typeof StoreCustomerResponseSchema>

export const StoreDeclineOrderTransferSchema = Type.Object(
  {
    token: Type.String({
      description: "The order transfer's token issued when the transfer was requested.",
    }),
  },
  {
    ref: 'StoreDeclineOrderTransfer',
    description: 'The details of declining the order transfer request.',
  },
)

export type StoreDeclineOrderTransfer = Static<typeof StoreDeclineOrderTransferSchema>

export const StoreFulfillmentAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    company: Type.String({ description: "The address's company." }),
    address_1: Type.String({ description: 'The first line of the address.' }),
    address_2: Type.String({ description: 'The second line of the address.' }),
    city: Type.String({ description: "The address's city." }),
    country_code: Type.String({ description: "The address's country code.", examples: ['us'] }),
    province: Type.String({ description: "The address's province." }),
    postal_code: Type.String({ description: "The address's postal code." }),
    phone: Type.String({ description: "The address's phone." }),
    metadata: Type.Object(
      {},
      { description: "The address's metadata. Can hold custom key-value pairs." },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the address was deleted.',
    }),
  },
  { ref: 'StoreFulfillmentAddress', description: "The location's address details." },
)

export type StoreFulfillmentAddress = Static<typeof StoreFulfillmentAddressSchema>

export const StoreOrderLineItemSchema = Type.Object(
  {
    variant: Type.Optional(StoreProductVariantSchema),
    product: Type.Optional(StoreProductSchema),
    tax_lines: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderLineItemTaxLineSchema,
          Type.Object({ item: Type.Object({}) }, { description: "The tax line's tax lines." }),
        ]),
        { description: "The item's tax lines." },
      ),
    ),
    adjustments: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderLineItemAdjustmentSchema,
          Type.Object({ item: Type.Object({}) }, { description: "The adjustment's adjustments." }),
        ]),
        { description: "The item's adjustments." },
      ),
    ),
    detail: Type.Intersect([
      BaseOrderItemDetailSchema,
      Type.Object({ item: Type.Object({}) }, { description: "The item's detail." }),
    ]),
    title: Type.String({ description: "The item's title." }),
    id: Type.String({ description: "The item's ID." }),
    metadata: Type.Object(
      {},
      {
        description: 'Custom key-value pairs of the item.',
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({ format: 'date-time', description: 'The date the item was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the item was updated.' }),
    original_total: Type.Number({
      description: "The item's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: 'The total taxes of the item, excluding promotions.',
    }),
    item_total: Type.Number({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: Type.Number({
      description: "The item's total excluding taxes, including promotions.",
    }),
    item_tax_total: Type.Number({
      description: 'The total taxes of the item, including promotions.',
    }),
    total: Type.Number({ description: "The item's total, including taxes and promotions." }),
    subtotal: Type.Number({
      description: "The item's subtotal excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({ description: 'The tax total of the item including promotions.' }),
    discount_total: Type.Number({ description: 'The total discount amount of the item.' }),
    discount_tax_total: Type.Number({
      description: 'The total taxes applied on the discounted amount.',
    }),
    refundable_total: Type.Number({
      description: "The total refundable amount of the item's total.",
    }),
    refundable_total_per_unit: Type.Number({
      description: "The total refundable amount of the item's total for a single quantity.",
    }),
    subtitle: Type.String({ description: "The item's subtitle." }),
    thumbnail: Type.String({ description: "The item's thumbnail." }),
    variant_id: Type.String({ description: 'The ID of the associated variant.' }),
    product_id: Type.String({ description: 'The ID of the associated product.' }),
    product_title: Type.String({ description: 'The title of the associated product.' }),
    product_description: Type.String({ description: 'The description of the associated product.' }),
    product_subtitle: Type.String({ description: 'The subtitle of the associated product.' }),
    product_type: Type.String({ description: 'The type of the associated product.' }),
    product_collection: Type.String({
      description: "The ID of the associated product's collection.",
    }),
    product_handle: Type.String({ description: 'The handle of the associated product.' }),
    variant_sku: Type.String({ description: 'The SKU of the associated variant.' }),
    variant_barcode: Type.String({ description: 'The barcode of the associated variant.' }),
    variant_title: Type.String({ description: 'The title of the associated variant.' }),
    variant_option_values: Type.Object(
      {},
      {
        description:
          'The option values of the associated variant, where the key is the option name and the value is the option value.',
      },
    ),
    requires_shipping: Type.Boolean({
      description: 'Whether the associated variant requires shipping.',
    }),
    is_discountable: Type.Boolean({
      description: 'Whether the associated variant is discountable.',
    }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the associated variant's price includes taxes.",
    }),
    compare_at_unit_price: Type.Optional(
      Type.Number({ description: "The item's compare at unit price." }),
    ),
    unit_price: Type.Number({ description: 'The price of a single quantity of the item.' }),
    quantity: Type.Number({ description: "The item's quantity." }),
    product_type_id: Type.String({ description: "The ID of the associated product's type." }),
  },
  { ref: 'StoreOrderLineItem', description: "The item's details." },
)

export type StoreOrderLineItem = Static<typeof StoreOrderLineItemSchema>

export const StoreGiftCardSchema = Type.Object(
  {
    customer: StoreCustomerSchema,
    line_item: StoreOrderLineItemSchema,
    id: Type.String({ description: "The gift card's ID." }),
    code: Type.String({ description: "The gift card's code." }),
    status: Type.Union([Type.Literal('pending'), Type.Literal('redeemed')], {
      description: "The gift card's status.",
    }),
    value: Type.Number({ description: "The gift card's amount." }),
    currency_code: Type.String({
      description: "The gift card's currency code.",
      examples: ['usd'],
    }),
    customer_id: Type.String({
      description: 'The ID of the customer that the gift card belongs to.',
    }),
    reference_id: Type.String({ description: "The gift card's reference ID." }),
    note: Type.String({ description: 'A note with more information about the gift card.' }),
    reference: Type.String({ description: "The gift card's reference." }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'The date the gift card expires.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the gift card was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the gift card was updated.',
    }),
  },
  { ref: 'StoreGiftCard', description: "The gift card's details." },
)

export type StoreGiftCard = Static<typeof StoreGiftCardSchema>

export const StoreInitializePaymentSessionSchema = Type.Object(
  {
    provider_id: Type.String({
      description: 'The ID of the payment provider the customer chose.',
      examples: ['pp_stripe_stripe'],
    }),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Any data necessary for the payment provider to process the payment.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
        },
      ),
    ),
  },
  { ref: 'StoreInitializePaymentSession', description: "The payment session's details." },
)

export type StoreInitializePaymentSession = Static<typeof StoreInitializePaymentSessionSchema>

export const StoreLocaleSchema = Type.Object(
  {
    code: Type.String({
      description:
        "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
      examples: ['en-US'],
    }),
    name: Type.String({
      description: "The locale's display name.",
      examples: ['English (United States)'],
    }),
  },
  { ref: 'StoreLocale', description: "The store locale's details." },
)

export type StoreLocale = Static<typeof StoreLocaleSchema>

export const StoreLocaleListResponseSchema = Type.Object(
  {
    locales: Type.Array(StoreLocaleSchema, {
      description: 'The list of supported locales in the store.',
    }),
  },
  { ref: 'StoreLocaleListResponse', description: 'The list of supported locales in the store.' },
)

export type StoreLocaleListResponse = Static<typeof StoreLocaleListResponseSchema>

export const StoreRegionCountrySchema = Type.Object(
  {
    id: Type.String({ description: "The country's ID." }),
    iso_2: Type.Optional(Type.String({ description: "The country's ISO 2.", examples: ['us'] })),
    iso_3: Type.Optional(Type.String({ description: "The country's ISO 3.", examples: ['usa'] })),
    num_code: Type.Optional(
      Type.String({ description: "The country's num code.", examples: [840] }),
    ),
    name: Type.Optional(Type.String({ description: "The country's name." })),
    display_name: Type.Optional(Type.String({ description: "The country's display name." })),
  },
  { ref: 'StoreRegionCountry', description: "The country's details." },
)

export type StoreRegionCountry = Static<typeof StoreRegionCountrySchema>

export const StoreOrderAddressSchema = Type.Object(
  {
    id: Type.String({ description: "The address's ID." }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer this address belongs to.' }),
    ),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['us'] }),
    ),
    country: Type.Optional(StoreRegionCountrySchema),
    province: Type.Optional(
      Type.String({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    metadata: Type.Object(
      {},
      {
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the address was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the address was updated.',
    }),
  },
  { ref: 'StoreOrderAddress', description: 'An order address' },
)

export type StoreOrderAddress = Static<typeof StoreOrderAddressSchema>

export const StoreOrderShippingMethodSchema = Type.Object(
  {
    tax_lines: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderShippingMethodTaxLineSchema,
          Type.Object(
            { shipping_method: Type.Object({}) },
            { description: "The tax line's details." },
          ),
        ]),
        { description: "The shipping method's tax lines." },
      ),
    ),
    adjustments: Type.Optional(
      Type.Array(
        Type.Intersect([
          BaseOrderShippingMethodAdjustmentSchema,
          Type.Object(
            { shipping_method: Type.Object({}) },
            { description: "The adjustment's details." },
          ),
        ]),
        { description: "The shipping method's adjustments." },
      ),
    ),
    detail: Type.Optional(
      Type.Intersect([
        BaseOrderShippingDetailSchema,
        Type.Object(
          { shipping_method: Type.Object({}) },
          { description: "The shipping method's detail." },
        ),
      ]),
    ),
    id: Type.String({ description: "The shipping method's ID." }),
    order_id: Type.String({ description: 'The ID of the order the shipping method belongs to.' }),
    name: Type.String({ description: "The shipping method's name." }),
    description: Type.Optional(Type.String({ description: "The shipping method's description." })),
    amount: Type.Number({ description: "The shipping method's amount." }),
    is_tax_inclusive: Type.Boolean({
      description: "Whether the shipping method's amount includes applied taxes.",
    }),
    shipping_option_id: Type.String({
      description: 'The ID of the shipping option this method was created from.',
    }),
    data: Type.Object(
      {},
      {
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    original_total: Type.Number({
      description: "The shipping method's total including taxes, excluding promotions.",
    }),
    original_subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    original_tax_total: Type.Number({
      description: "The shipping method's total taxes excluding promotions.",
    }),
    total: Type.Number({
      description: "The shipping method's total including taxes and promotions.",
    }),
    subtotal: Type.Number({
      description: "The shipping method's total excluding taxes, including promotions.",
    }),
    tax_total: Type.Number({
      description: "The shipping method's tax total including promotions.",
    }),
    discount_total: Type.Number({
      description: 'The total discounts applied on the shipping method.',
    }),
    discount_tax_total: Type.Number({ description: 'The taxes applied on the discount amount.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the shipping method was updated.',
    }),
  },
  { ref: 'StoreOrderShippingMethod', description: "The shipping method's details." },
)

export type StoreOrderShippingMethod = Static<typeof StoreOrderShippingMethodSchema>

export const StoreOrderFulfillmentSchema = Type.Object(
  {
    id: Type.String({ description: "The fulfillment's ID." }),
    location_id: Type.String({
      description: 'The ID of the location the items are fulfilled from.',
    }),
    packed_at: Type.String({ format: 'date-time', description: 'The date the items were packed.' }),
    shipped_at: Type.String({
      format: 'date-time',
      description: 'The date the items were shipped.',
    }),
    delivered_at: Type.String({
      format: 'date-time',
      description: 'The date the items were delivered.',
    }),
    canceled_at: Type.String({
      format: 'date-time',
      description: 'The date the items were canceled.',
    }),
    data: Type.Object(
      {},
      {
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider used to handle the fulfillment.',
    }),
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    metadata: Type.Object(
      {},
      {
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the fulfillment was updated.',
    }),
    requires_shipping: Type.Boolean({ description: "The fulfillment's requires shipping." }),
    created_by: Type.String({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: Type.String({
      description: 'The ID of the user that marked the fulfillment as shipped.',
    }),
  },
  { ref: 'StoreOrderFulfillment', description: "The fulfillment's details." },
)

export type StoreOrderFulfillment = Static<typeof StoreOrderFulfillmentSchema>

export const StoreOrderSchema = Type.Object(
  {
    id: Type.String({ description: "The order's ID." }),
    region_id: Type.String({ description: 'The ID of the associated region.' }),
    customer_id: Type.String({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: Type.String({
      description: 'The ID of the sales channel the order was placed in.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email of the customer that placed the order.',
    }),
    currency_code: Type.String({ description: "The order's currency code.", examples: ['usd'] }),
    display_id: Type.Optional(Type.Number({ description: "The order's display ID." })),
    shipping_address: Type.Optional(StoreOrderAddressSchema),
    billing_address: Type.Optional(StoreOrderAddressSchema),
    items: Type.Array(StoreOrderLineItemSchema, { description: "The order's items." }),
    shipping_methods: Type.Array(StoreOrderShippingMethodSchema, {
      description: "The order's shipping methods.",
    }),
    payment_collections: Type.Optional(
      Type.Array(StorePaymentCollectionSchema, { description: "The order's payment collections." }),
    ),
    payment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_paid'),
        Type.Literal('awaiting'),
        Type.Literal('authorized'),
        Type.Literal('partially_authorized'),
        Type.Literal('captured'),
        Type.Literal('partially_captured'),
        Type.Literal('partially_refunded'),
        Type.Literal('refunded'),
        Type.Literal('requires_action'),
      ],
      { description: "The order's payment status." },
    ),
    fulfillments: Type.Optional(
      Type.Array(StoreOrderFulfillmentSchema, { description: "The order's fulfillments." }),
    ),
    fulfillment_status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('not_fulfilled'),
        Type.Literal('partially_fulfilled'),
        Type.Literal('fulfilled'),
        Type.Literal('partially_shipped'),
        Type.Literal('shipped'),
        Type.Literal('partially_delivered'),
        Type.Literal('delivered'),
      ],
      { description: "The order's fulfillment status." },
    ),
    summary: BaseOrderSummarySchema,
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The order's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the order was updated.',
    }),
    original_item_total: Type.Number({
      description: "The sum of all line items' original totals before discounts, including taxes.",
    }),
    original_item_subtotal: Type.Number({
      description:
        "The sum of all line items' original subtotals before discounts, excluding taxes.",
    }),
    original_item_tax_total: Type.Number({
      description: "The sum of all line items' original tax totals before discounts.",
    }),
    item_total: Type.Number({
      description: "The sum of all line items' totals after discounts, including taxes.",
    }),
    item_subtotal: Type.Number({
      description: "The sum of all line items' subtotals before discounts, excluding taxes.",
    }),
    item_tax_total: Type.Number({
      description: "The sum of all line items' tax totals after discounts.",
    }),
    original_total: Type.Number({
      description:
        "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
    }),
    original_subtotal: Type.Number({
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
    }),
    original_tax_total: Type.Number({
      description:
        "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
    }),
    total: Type.Number({
      description: "The order's final total after discounts and credit lines, including taxes.",
    }),
    subtotal: Type.Number({
      description:
        "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
    }),
    tax_total: Type.Number({
      description:
        "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
    }),
    discount_total: Type.Number({
      description:
        'The total amount of discounts applied to the order, including the tax portion of discounts.',
    }),
    discount_tax_total: Type.Number({
      description:
        "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
    }),
    gift_card_total: Type.Number({ description: "The order's gift card total." }),
    gift_card_tax_total: Type.Number({
      description: "The total taxes applied on the gift card's amount.",
    }),
    shipping_total: Type.Number({
      description: "The sum of all shipping methods' totals after discounts, including taxes.",
    }),
    shipping_subtotal: Type.Number({
      description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
    }),
    shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' tax totals after discounts.",
    }),
    original_shipping_total: Type.Number({
      description:
        "The sum of all shipping methods' original totals before discounts, including taxes.",
    }),
    original_shipping_subtotal: Type.Number({
      description:
        "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
    }),
    original_shipping_tax_total: Type.Number({
      description: "The sum of all shipping methods' original tax totals before discounts.",
    }),
    customer: Type.Optional(StoreCustomerSchema),
    transactions: Type.Optional(
      Type.Array(BaseOrderTransactionSchema, { description: "The order's transactions." }),
    ),
    status: Type.String({ description: "The order's status." }),
    credit_line_total: Type.Number({
      description:
        'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
    }),
    item_discount_total: Type.Number({
      description:
        'The sum of all discounts applied to line items, including the tax portion of discounts.',
    }),
    shipping_discount_total: Type.Number({
      description:
        'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
    }),
    custom_display_id: Type.Optional(
      Type.String({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      }),
    ),
  },
  { ref: 'StoreOrder', description: "The order's details." },
)

export type StoreOrder = Static<typeof StoreOrderSchema>

export const StoreOrderResponseSchema = Type.Object(
  { order: StoreOrderSchema },
  { ref: 'StoreOrderResponse', description: "The order's details." },
)

export type StoreOrderResponse = Static<typeof StoreOrderResponseSchema>

export const StorePaymentCollectionResponseSchema = Type.Object(
  { payment_collection: StorePaymentCollectionSchema },
  { ref: 'StorePaymentCollectionResponse', description: "The payment collection's details." },
)

export type StorePaymentCollectionResponse = Static<typeof StorePaymentCollectionResponseSchema>

export const StoreProductCategorySchema = Type.Object(
  {
    id: Type.String({ description: "The category's ID." }),
    name: Type.String({ description: "The category's name." }),
    description: Type.String({ description: "The category's description." }),
    handle: Type.String({ description: "The category's handle." }),
    rank: Type.Number({ description: "The category's rank." }),
    parent_category_id: Type.String({ description: "The ID of the category's parent." }),
    parent_category: Type.Object({}),
    category_children: Type.Array(Type.Object({}), { description: "The category's children." }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The category's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the category was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the category was updated.',
    }),
    deleted_at: Type.String({
      format: 'date-time',
      description: 'The date the category was deleted.',
    }),
    products: Type.Optional(
      Type.Array(StoreProductSchema, { description: "The category's products." }),
    ),
  },
  { ref: 'StoreProductCategory', description: "The category's details." },
)

export type StoreProductCategory = Static<typeof StoreProductCategorySchema>

export const StoreProductCategoryListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items.' }),
    product_categories: Type.Array(StoreProductCategorySchema, {
      description: 'The list of product categories.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'StoreProductCategoryListResponse',
    description: 'The paginated list of product categories.',
  },
)

export type StoreProductCategoryListResponse = Static<typeof StoreProductCategoryListResponseSchema>

export const StoreProductCategoryResponseSchema = Type.Object(
  { product_category: StoreProductCategorySchema },
  { ref: 'StoreProductCategoryResponse', description: "The product category's details." },
)

export type StoreProductCategoryResponse = Static<typeof StoreProductCategoryResponseSchema>

export const StoreProductListResponseSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Number({ description: 'The maximum number of items returned.' }),
        offset: Type.Number({
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: Type.Number({ description: 'The total count of items.' }),
        estimate_count: Type.Optional(
          Type.Number({
            description:
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          }),
        ),
      },
      { description: 'Pagination details' },
    ),
    Type.Object(
      { products: Type.Array(StoreProductSchema, { description: 'The list of products.' }) },
      { description: 'The list of products.' },
    ),
  ],
  { ref: 'StoreProductListResponse', description: 'The paginated list of products.' },
)

export type StoreProductListResponse = Static<typeof StoreProductListResponseSchema>

export const StoreProductOptionResponseSchema = Type.Object(
  { product_option: StoreProductOptionSchema },
  { ref: 'StoreProductOptionResponse', description: "The product option's details." },
)

export type StoreProductOptionResponse = Static<typeof StoreProductOptionResponseSchema>

export const StoreProductResponseSchema = Type.Object(
  { product: StoreProductSchema },
  { ref: 'StoreProductResponse', description: "The product's details." },
)

export type StoreProductResponse = Static<typeof StoreProductResponseSchema>

export const StoreProductTagListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items available.' }),
    product_tags: Type.Array(StoreProductTagSchema, { description: 'The list of product tags.' }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'StoreProductTagListResponse', description: 'The paginated list of product tags.' },
)

export type StoreProductTagListResponse = Static<typeof StoreProductTagListResponseSchema>

export const StoreProductTagResponseSchema = Type.Object(
  { product_tag: StoreProductTagSchema },
  { ref: 'StoreProductTagResponse', description: "The product tag's details." },
)

export type StoreProductTagResponse = Static<typeof StoreProductTagResponseSchema>

export const StoreProductTypeListResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of items returned.' }),
    offset: Type.Number({
      description: 'The number of items to skip before retrieving the returned items.',
    }),
    count: Type.Number({ description: 'The total number of items available.' }),
    product_types: Type.Array(StoreProductTypeSchema, {
      description: 'The list of product types.',
    }),
    estimate_count: Type.Optional(
      Type.Number({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'StoreProductTypeListResponse', description: 'The paginated list of product types.' },
)

export type StoreProductTypeListResponse = Static<typeof StoreProductTypeListResponseSchema>

export const StoreProductTypeResponseSchema = Type.Object(
  { product_type: StoreProductTypeSchema },
  { ref: 'StoreProductTypeResponse', description: "The product type's details." },
)

export type StoreProductTypeResponse = Static<typeof StoreProductTypeResponseSchema>

export const StoreRemoveGiftCardFromCartSchema = Type.Object(
  { code: Type.String({ description: 'The gift card code to remove from the cart.' }) },
  {
    ref: 'StoreRemoveGiftCardFromCart',
    description: 'The details to remove a gift card from the cart.',
  },
)

export type StoreRemoveGiftCardFromCart = Static<typeof StoreRemoveGiftCardFromCartSchema>

export const StoreRequestOrderTransferSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "The transfer's description, which can be shown to the other customer receiving the request.",
      }),
    ),
    update_order_email: Type.Optional(
      Type.Boolean({
        description:
          "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
        default: false,
      }),
    ),
  },
  {
    ref: 'StoreRequestOrderTransfer',
    description: 'The details of requesting the order transfer.',
  },
)

export type StoreRequestOrderTransfer = Static<typeof StoreRequestOrderTransferSchema>

export const StoreReturnItemSchema = Type.Object(
  {
    id: Type.String({ description: "The item's ID." }),
    quantity: Type.Number({ description: "The item's quantity." }),
    received_quantity: Type.Number({ description: "The item's received quantity." }),
    damaged_quantity: Type.Number({ description: "The item's damaged quantity." }),
    reason_id: Type.Optional(Type.String({ description: "The ID of the item's reason." })),
    note: Type.Optional(
      Type.String({ description: 'A note with more details on why the item is returned.' }),
    ),
    item_id: Type.String({ description: 'The ID of the item in the order.' }),
    return_id: Type.String({ description: 'The ID of the return this item belongs to.' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The item's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'StoreReturnItem', description: "The return item's details." },
)

export type StoreReturnItem = Static<typeof StoreReturnItemSchema>

export const StoreReturnSchema = Type.Object(
  {
    items: Type.Array(StoreReturnItemSchema, { description: "The return's items." }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('received'),
          Type.Literal('canceled'),
          Type.Literal('requested'),
          Type.Literal('open'),
          Type.Literal('partially_received'),
        ],
        { description: "The return's status." },
      ),
    ),
    id: Type.String({ description: "The return's ID." }),
    display_id: Type.Number({ description: "The return's display ID." }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the return was created.',
    }),
    order_id: Type.String({ description: 'The ID of the order this return belongs to.' }),
    location_id: Type.Optional(
      Type.String({
        description: 'The ID of the location the return items are being returned to.',
      }),
    ),
    canceled_at: Type.String({ description: 'The date the return was canceled.' }),
    exchange_id: Type.Optional(Type.String({ description: 'The ID of the associated exchange.' })),
    claim_id: Type.Optional(Type.String({ description: 'The ID of the associated claim.' })),
    refund_amount: Type.Optional(Type.Number({ description: 'The amount to be refunded.' })),
    received_at: Type.String({ description: 'The date the return items were received.' }),
    created_by: Type.String({ description: 'The ID of the user that created the return.' }),
    requested_at: Type.String({ description: 'The date the return was requested.' }),
  },
  { ref: 'StoreReturn', description: "The return's details." },
)

export type StoreReturn = Static<typeof StoreReturnSchema>

export const StoreReturnReasonSchema = Type.Object(
  {
    id: Type.String({ description: "The return reason's ID." }),
    value: Type.String({ description: "The return reason's value." }),
    label: Type.String({ description: "The return reason's label." }),
    description: Type.Optional(Type.String({ description: "The return reason's description." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The return reason's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date the return reason was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date the return reason was updated.',
    }),
  },
  { ref: 'StoreReturnReason', description: "The return reason's details." },
)

export type StoreReturnReason = Static<typeof StoreReturnReasonSchema>

export const StoreReturnReasonResponseSchema = Type.Object(
  { return_reason: StoreReturnReasonSchema },
  { ref: 'StoreReturnReasonResponse', description: "The return reason's details." },
)

export type StoreReturnReasonResponse = Static<typeof StoreReturnReasonResponseSchema>

export const StoreReturnResponseSchema = Type.Object(
  { return: StoreReturnSchema },
  { ref: 'StoreReturnResponse', description: "The return's details." },
)

export type StoreReturnResponse = Static<typeof StoreReturnResponseSchema>

export const StoreShippingOptionTypeSchema = Type.Object(
  {
    id: Type.String({ description: "The type's ID." }),
    label: Type.String({ description: "The type's label." }),
    description: Type.String({ description: "The type's description." }),
    code: Type.String({ description: "The type's code." }),
    shipping_option_id: Type.String({ description: 'The ID of the associated shipping option.' }),
    created_at: Type.String({ format: 'date-time', description: 'The date the type was created.' }),
    updated_at: Type.String({ format: 'date-time', description: 'The date the type was updated.' }),
    deleted_at: Type.String({ format: 'date-time', description: 'The date the type was deleted.' }),
  },
  { ref: 'StoreShippingOptionType', description: "The shipping option type's details." },
)

export type StoreShippingOptionType = Static<typeof StoreShippingOptionTypeSchema>

export const StoreShippingOptionSchema = Type.Object(
  {
    id: Type.String({ description: "The shipping option's ID." }),
    name: Type.String({ description: "The shipping option's name." }),
    price_type: Type.Union([Type.Literal('flat'), Type.Literal('calculated')], {
      description:
        "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
    }),
    service_zone_id: Type.String({
      description: 'The ID of the service zone the shipping option belongs to.',
    }),
    provider_id: Type.String({
      description: 'The ID of the fulfillment provider handling this option.',
    }),
    provider: BaseFulfillmentProviderSchema,
    shipping_option_type_id: Type.String({ description: "The ID of the shipping option's type." }),
    type: StoreShippingOptionTypeSchema,
    shipping_profile_id: Type.String({ description: 'The ID of the associated shipping profile.' }),
    amount: Type.Number({
      description:
        "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
    }),
    is_tax_inclusive: Type.Boolean({ description: 'Whether the amount includes taxes.' }),
    data: Type.Object(
      {},
      {
        description: "The shipping option's data, useful for the provider handling fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      },
    ),
    metadata: Type.Object(
      {},
      {
        description: "The shipping option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      },
    ),
  },
  { ref: 'StoreShippingOption', description: "The shipping option's details." },
)

export type StoreShippingOption = Static<typeof StoreShippingOptionSchema>

export const StoreShippingOptionListResponseSchema = Type.Object(
  {
    shipping_options: Type.Array(
      Type.Intersect(
        [
          StoreCartShippingOptionSchema,
          Type.Object(
            {
              service_zone: Type.Object(
                {
                  id: Type.String({ description: "The service zone's ID." }),
                  fulfillment_set_id: Type.String({
                    description: "The ID of the service zone's fulfillment set.",
                  }),
                  fulfillment_set: Type.Object(
                    {
                      id: Type.String({ description: "The fulfillment set's ID." }),
                      type: Type.String({ description: "The fulfillment set's type." }),
                      location: Type.Object(
                        {
                          id: Type.String({ description: "The location's ID." }),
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
  { ref: 'StoreShippingOptionListResponse', description: 'The list of shipping options.' },
)

export type StoreShippingOptionListResponse = Static<typeof StoreShippingOptionListResponseSchema>

export const StoreShippingOptionResponseSchema = Type.Object(
  { shipping_option: StoreCartShippingOptionSchema },
  { ref: 'StoreShippingOptionResponse', description: "The shipping option's details." },
)

export type StoreShippingOptionResponse = Static<typeof StoreShippingOptionResponseSchema>

export const StoreStoreCreditAccountResponseSchema = Type.Object(
  { store_credit_account: StoreStoreCreditAccountSchema },
  { ref: 'StoreStoreCreditAccountResponse', description: "The store credit account's details." },
)

export type StoreStoreCreditAccountResponse = Static<typeof StoreStoreCreditAccountResponseSchema>

export const StoreStoreCreditAccountsResponseSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of store credit accounts to return.' }),
    offset: Type.Number({
      description: 'The number of store credit accounts to skip before retrieving the results.',
    }),
    count: Type.Number({ description: 'The total number of store credit accounts available.' }),
    store_credit_accounts: Type.Array(StoreStoreCreditAccountSchema, {
      description: 'The list of store credit accounts.',
    }),
    estimate_count: Type.Optional(
      Type.Number({ description: "The store credit account's estimate count.", deprecated: true }),
    ),
  },
  {
    ref: 'StoreStoreCreditAccountsResponse',
    description: 'The paginated list of store credit accounts.',
  },
)

export type StoreStoreCreditAccountsResponse = Static<typeof StoreStoreCreditAccountsResponseSchema>

export const StoreUpdateCustomerSchema = Type.Object(
  {
    company_name: Type.Optional(Type.String({ description: "The customer's company name." })),
    first_name: Type.Optional(Type.String({ description: "The customer's first name." })),
    last_name: Type.Optional(Type.String({ description: "The customer's last name." })),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The customer's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'StoreUpdateCustomer', description: 'The details to update in the customer.' },
)

export type StoreUpdateCustomer = Static<typeof StoreUpdateCustomerSchema>

export const StoreUpdateCustomerAddressSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: "The customer's first name." })),
    last_name: Type.Optional(Type.String({ description: "The customer's last name." })),
    phone: Type.Optional(Type.String({ description: "The customer's phone." })),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(Type.String({ description: "The address's country code." })),
    province: Type.Optional(
      Type.String({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    address_name: Type.Optional(Type.String({ description: "The address's name." })),
    is_default_shipping: Type.Optional(
      Type.Boolean({
        description: 'Whether the address is used by default for shipping during checkout.',
      }),
    ),
    is_default_billing: Type.Optional(
      Type.Boolean({
        description: 'Whether the address is used by default for billing during checkout.',
      }),
    ),
    metadata: Type.Optional(Type.Object({}, { description: 'Holds custom key-value pairs.' })),
  },
  { ref: 'StoreUpdateCustomerAddress', description: 'The properties to update in the address.' },
)

export type StoreUpdateCustomerAddress = Static<typeof StoreUpdateCustomerAddressSchema>

export const StoreUpdatePaymentSessionSchema = Type.Object(
  {
    client_data: Type.Object(
      {},
      {
        description:
          "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
      },
    ),
  },
  {
    ref: 'StoreUpdatePaymentSession',
    description: 'The client data to merge into the payment session.',
  },
)

export type StoreUpdatePaymentSession = Static<typeof StoreUpdatePaymentSessionSchema>

export const UpdateAddressSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of an existing address to update.' }),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer that this address belongs to.' }),
    ),
    company: Type.Optional(Type.String({ description: "The address's company." })),
    first_name: Type.Optional(Type.String({ description: "The address's first name." })),
    last_name: Type.Optional(Type.String({ description: "The address's last name." })),
    address_1: Type.Optional(Type.String({ description: "The address's first line." })),
    address_2: Type.Optional(Type.String({ description: "The address's second line." })),
    city: Type.Optional(Type.String({ description: "The address's city." })),
    country_code: Type.Optional(
      Type.String({ description: "The address's country code.", examples: ['usd'] }),
    ),
    province: Type.Optional(
      Type.String({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    ),
    postal_code: Type.Optional(Type.String({ description: "The address's postal code." })),
    phone: Type.Optional(Type.String({ description: "The address's phone." })),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The address's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'UpdateAddress', description: 'The details to update in the address.' },
)

export type UpdateAddress = Static<typeof UpdateAddressSchema>

export const UpdateCartDataSchema = Type.Object(
  {
    region_id: Type.Optional(
      Type.String({
        description:
          'The ID of the associated region. This can affect the prices and currency code of the cart.',
      }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'The ID of the customer that the cart belongs to.' }),
    ),
    sales_channel_id: Type.Optional(
      Type.String({
        description:
          "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email of the customer that the cart belongs to.',
      }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: "The cart's currency code.", examples: ['usd'] }),
    ),
    shipping_address_id: Type.Optional(
      Type.String({ description: "The ID of the cart's shipping address." }),
    ),
    billing_address_id: Type.Optional(
      Type.String({ description: "The ID of the cart's billing address." }),
    ),
    billing_address: Type.Optional(Type.Union([CreateAddressSchema, UpdateAddressSchema])),
    shipping_address: Type.Optional(Type.Union([CreateAddressSchema, UpdateAddressSchema])),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: "The cart's metadata, ca hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        },
      ),
    ),
  },
  { ref: 'UpdateCartData', description: 'The details to update in a cart.' },
)

export type UpdateCartData = Static<typeof UpdateCartDataSchema>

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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { message: 'Entity with id 1 was not found', type: 'not_found' },
    },
  },
}
export const _400ErrorResponse = {
  description: 'Client Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
        toStandardSchemaV1(
          Type.Optional(Type.String({ examples: ['Unauthorized'], default: 'Unauthorized' })),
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
        toStandardSchemaV1(
          Type.Optional(Type.String({ examples: ['Unauthorized'], default: 'Unauthorized' })),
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
