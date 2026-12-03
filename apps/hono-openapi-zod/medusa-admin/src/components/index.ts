import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AdminAddClaimItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: "The ID of the order's item." }),
            quantity: z
              .number()
              .meta({ description: "The quantity of the order's item to add to the claim." }),
            reason: z
              .enum(['missing_item', 'wrong_item', 'production_failure', 'other'])
              .meta({ description: 'The reason the item is claimed.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: "The item's description." })
              .exactOptional(),
            internal_note: z
              .string()
              .meta({ description: "A note that's only viewed by admin users." })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({ description: 'Key-value pairs of custom data.' })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: "The item's details." })
      .exactOptional(),
  })
  .meta({ description: 'The details of the order items to add to the claim.' })
  .meta({ ref: 'AdminAddClaimItems' })

export type AdminAddClaimItems = z.infer<typeof AdminAddClaimItemsSchema>

export const AdminAddClaimOutboundItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            quantity: z.number().meta({ description: 'The quantity to send to the customer.' }),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({ description: 'Key-value pairs of custom data.' })
              .exactOptional(),
            variant_id: z
              .string()
              .meta({ description: 'The ID of the product variant to send to the customer.' }),
            unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: "The outbound item's details." })
      .exactOptional(),
  })
  .meta({ description: 'The details of the outbound items to add to the claim.' })
  .meta({ ref: 'AdminAddClaimOutboundItems' })

export type AdminAddClaimOutboundItems = z.infer<typeof AdminAddClaimOutboundItemsSchema>

export const AdminAddDraftOrderItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            quantity: z.number().meta({ description: "The item's quantity." }),
            variant_id: z
              .string()
              .meta({ description: 'The ID of the variant to add to the draft order.' })
              .exactOptional(),
            title: z.string().meta({ description: "The item's title." }).exactOptional(),
            unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
            compare_at_unit_price: z
              .number()
              .meta({ description: 'The original price of the item before a promotion or sale.' })
              .exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users about the item.' })
              .exactOptional(),
            allow_backorder: z
              .boolean()
              .meta({ description: "Whether the item can be purchased if it's out of stock." })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({
                description: "The item's metadata, can hold custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              })
              .exactOptional(),
          })
          .meta({ description: "The item's details" }),
      )
      .meta({ description: 'The items to add to the draft order.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the items to add to a draft order.' })
  .meta({ ref: 'AdminAddDraftOrderItems' })

export type AdminAddDraftOrderItems = z.infer<typeof AdminAddDraftOrderItemsSchema>

export const AdminAddDraftOrderPromotionsSchema = z
  .object({
    promo_codes: z
      .array(z.string().meta({ description: "A promotion's code." }))
      .meta({ description: 'The list promotion codes to add to the draft order.' }),
  })
  .meta({ description: 'The details of the promotions to add to a draft order.' })
  .meta({ ref: 'AdminAddDraftOrderPromotions' })

export type AdminAddDraftOrderPromotions = z.infer<typeof AdminAddDraftOrderPromotionsSchema>

export const AdminAddDraftOrderShippingMethodSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option that this method is created from.' }),
    custom_amount: z
      .number()
      .meta({
        description:
          "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users about the shipping method.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the shipping method to add to a draft order.' })
  .meta({ ref: 'AdminAddDraftOrderShippingMethod' })

export type AdminAddDraftOrderShippingMethod = z.infer<
  typeof AdminAddDraftOrderShippingMethodSchema
>

export const AdminAddExchangeInboundItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: "The ID of the order's item." }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            description: z
              .string()
              .meta({ description: "The item's description." })
              .exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
            reason_id: z
              .string()
              .meta({ description: 'The ID of the return reason to associate with the item.' })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({
                description: "The item's metadata, can hold custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: 'The details of the inbound (return) items.' })
      .exactOptional(),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location to which outbound items are sent from.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the inbound (return) items.' })
  .meta({ ref: 'AdminAddExchangeInboundItems' })

export type AdminAddExchangeInboundItems = z.infer<typeof AdminAddExchangeInboundItemsSchema>

export const AdminAddExchangeOutboundItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            variant_id: z
              .string()
              .meta({ description: 'The ID of the associated product variant.' }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
            allow_backorder: z
              .boolean()
              .meta({ description: "Whether the item can be added even if it's not in stock." })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({
                description: "The item's metadata, can hold custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: 'The details of outbound items.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of outbound items.' })
  .meta({ ref: 'AdminAddExchangeOutboundItems' })

export type AdminAddExchangeOutboundItems = z.infer<typeof AdminAddExchangeOutboundItemsSchema>

export const AdminAddReturnItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    description: z.string().meta({ description: "The item's description." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "An item's details." })
  .meta({ ref: 'AdminAddReturnItem' })

export type AdminAddReturnItem = z.infer<typeof AdminAddReturnItemSchema>

export const AdminAddReturnItemsSchema = z
  .object({ items: z.array(AdminAddReturnItemSchema).meta({ description: "The items' details." }) })
  .meta({ description: "The items' details." })
  .meta({ ref: 'AdminAddReturnItems' })

export type AdminAddReturnItems = z.infer<typeof AdminAddReturnItemsSchema>

export const AdminAddReturnShippingSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({ description: 'Set the price of the shipping method.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminAddReturnShipping' })

export type AdminAddReturnShipping = z.infer<typeof AdminAddReturnShippingSchema>

export const AdminApiKeySchema = z
  .object({
    id: z.string().meta({ description: "The api key's ID." }),
    token: z.string().meta({ description: "The api key's token." }),
    redacted: z
      .string()
      .meta({
        description:
          "The redacted form of the API key's token. This is useful when showing portion of the token.",
        examples: ['sk_...123'],
      }),
    title: z.string().meta({ description: "The api key's title." }),
    type: z
      .enum(['secret', 'publishable'])
      .meta({
        description:
          "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
      }),
    last_used_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the API key was last used.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the API key, if available.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the API key was created.' }),
    revoked_by: z
      .string()
      .meta({ description: 'The ID of the user that revoked the API key, if available.' }),
    revoked_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the API key was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the API key was deleted.' }),
  })
  .meta({ description: "The API key's details." })
  .meta({ ref: 'AdminApiKey' })

export type AdminApiKey = z.infer<typeof AdminApiKeySchema>

export const AdminApiKeyResponseSchema = z
  .object({ api_key: AdminApiKeySchema })
  .meta({ description: "The API key's details." })
  .meta({ ref: 'AdminApiKeyResponse' })

export type AdminApiKeyResponse = z.infer<typeof AdminApiKeyResponseSchema>

export const BasePromotionRuleValueSchema = z
  .object({
    id: z.string().meta({ description: "The value's ID." }),
    value: z.string().meta({ description: 'The value.' }).exactOptional(),
  })
  .meta({ description: "The rule value's details." })
  .meta({ ref: 'BasePromotionRuleValue' })

export type BasePromotionRuleValue = z.infer<typeof BasePromotionRuleValueSchema>

export const AdminPromotionRuleSchema = z
  .object({
    id: z.string().meta({ description: "The promotion rule's ID." }),
    description: z
      .string()
      .meta({ description: "The promotion rule's description." })
      .exactOptional(),
    attribute: z
      .string()
      .meta({ description: "The promotion rule's attribute.", examples: ['customer_group_id'] })
      .exactOptional(),
    operator: z
      .enum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte'])
      .meta({ description: "The rule's operator." })
      .exactOptional(),
    values: z
      .array(BasePromotionRuleValueSchema)
      .meta({ description: "The rule's values.", examples: [['cusgroup_123']] }),
  })
  .meta({ description: "The promotion rule's details." })
  .meta({ ref: 'AdminPromotionRule' })

export type AdminPromotionRule = z.infer<typeof AdminPromotionRuleSchema>

export const AdminApplicationMethodSchema = z
  .object({
    promotion: z.object({}).exactOptional(),
    target_rules: z
      .array(AdminPromotionRuleSchema)
      .meta({ description: "The application method's target rules." })
      .exactOptional(),
    buy_rules: z
      .array(AdminPromotionRuleSchema)
      .meta({ description: "The application method's buy rules." })
      .exactOptional(),
    id: z.string().meta({ description: "The application method's ID." }),
    type: z
      .enum(['fixed', 'percentage'])
      .meta({
        description:
          "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
      })
      .exactOptional(),
    target_type: z
      .enum(['items', 'shipping_methods', 'order'])
      .meta({
        description:
          "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
      })
      .exactOptional(),
    allocation: z
      .enum(['each', 'across'])
      .meta({
        description:
          'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
      })
      .exactOptional(),
    value: z.number().meta({ description: 'The amount to be discounted.' }).exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The application method's currency code.", examples: ['usd'] })
      .exactOptional(),
    max_quantity: z
      .number()
      .meta({
        description:
          'The max quantity allowed in the cart for the associated promotion to be applied.',
      })
      .exactOptional(),
    buy_rules_min_quantity: z
      .number()
      .meta({
        description:
          'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
      })
      .exactOptional(),
    apply_to_quantity: z
      .number()
      .meta({
        description:
          'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
      })
      .exactOptional(),
    target_selection_strategy: z
      .enum(['most_expensive_first', 'cheapest_first'])
      .meta({ description: "The application method's target selection strategy." })
      .exactOptional(),
  })
  .meta({ description: "The application method's details." })
  .meta({ ref: 'AdminApplicationMethod' })

export type AdminApplicationMethod = z.infer<typeof AdminApplicationMethodSchema>

export const AdminAssignUserRolesSchema = z
  .object({
    assignments: z
      .array(
        z
          .object({
            role_id: z.string().meta({ description: 'The ID of the role to assign to the user.' }),
            scope: z
              .string()
              .meta({
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              })
              .exactOptional(),
            scope_id: z
              .string()
              .meta({
                description:
                  "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
              })
              .exactOptional(),
          })
          .meta({ description: 'A role to assign to the user.' }),
      )
      .meta({ description: 'The roles to assign to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'The RBAC roles to assign to a user.' })
  .meta({ ref: 'AdminAssignUserRoles' })

export type AdminAssignUserRoles = z.infer<typeof AdminAssignUserRolesSchema>

export const AdminAuditLogRequestSchema = z
  .object({
    method: z.string().meta({ description: 'The HTTP method, such as `POST`.' }),
    route: z
      .string()
      .meta({ description: 'The route pattern, such as `/admin/orders/:id/cancel`.' }),
    path: z.string().meta({ description: 'The request path without the query string.' }),
    status_code: z.number().meta({ description: 'The response status code.' }),
    request_id: z
      .string()
      .meta({ description: 'The request ID, the same one that appears in the application logs.' }),
    ip_address: z.string().meta({ description: 'The client IP address.' }),
    user_agent: z.string().meta({ description: 'The client user agent.' }),
  })
  .meta({ description: 'The HTTP details of an audit log written for an API request.' })
  .meta({ ref: 'AdminAuditLogRequest' })

export type AdminAuditLogRequest = z.infer<typeof AdminAuditLogRequestSchema>

export const AdminAuditLogSchema = z
  .object({
    id: z.string().meta({ description: "The audit log's ID." }),
    started_at: z
      .string()
      .meta({ description: 'When the action started, such as when the request arrived.' }),
    ended_at: z
      .string()
      .meta({ description: 'When the action ended, such as when the response was sent.' }),
    actor_type: z.string().meta({ description: 'The type of actor that performed the action.' }),
    actor_id: z
      .string()
      .meta({ description: 'The ID of the user, API key, or customer that performed the action.' }),
    impersonator_id: z
      .string()
      .meta({
        description:
          'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
      }),
    action: z
      .string()
      .meta({
        description:
          'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
      }),
    resource_type: z
      .string()
      .meta({ description: 'The type of resource acted on, such as `order`.' }),
    resource_id: z
      .string()
      .meta({
        description:
          "The ID of the resource acted on. It's `null` when the action acts on several resources.",
      }),
    outcome: z
      .enum(['succeeded', 'denied', 'failed'])
      .meta({
        description:
          'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
      }),
    request: AdminAuditLogRequestSchema,
    request_data: z
      .object({})
      .meta({ description: 'The request fields that the route chose to keep.' }),
    response_data: z
      .object({})
      .meta({ description: 'The response fields that the route chose to keep.' }),
    metadata: z.object({}).meta({ description: 'Any other data attached to the audit log.' }),
  })
  .meta({
    description: 'An audit log: one action, who performed it, on which resource, and how it ended.',
  })
  .meta({ ref: 'AdminAuditLog' })

export type AdminAuditLog = z.infer<typeof AdminAuditLogSchema>

export const AdminAuditLogDateRangeSchema = z
  .object({
    $gt: z
      .string()
      .meta({
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      })
      .exactOptional(),
    $gte: z
      .string()
      .meta({
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      })
      .exactOptional(),
    $lt: z
      .string()
      .meta({
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      })
      .exactOptional(),
    $lte: z
      .string()
      .meta({
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A date range filter, with dates as ISO 8601 strings.' })
  .meta({ ref: 'AdminAuditLogDateRange' })

export type AdminAuditLogDateRange = z.infer<typeof AdminAuditLogDateRangeSchema>

export const AdminAuditLogResponseSchema = z
  .object({ audit_log: AdminAuditLogSchema })
  .meta({ description: "The audit log's details." })
  .meta({ ref: 'AdminAuditLogResponse' })

export type AdminAuditLogResponse = z.infer<typeof AdminAuditLogResponseSchema>

export const AdminAuthorizeOrderPaymentSessionSchema = z
  .object({ payment_session_id: z.string().meta({ description: "The payment session's ID." }) })
  .meta({ description: 'The details for authorizing a payment session for an order.' })
  .meta({ ref: 'AdminAuthorizeOrderPaymentSession' })

export type AdminAuthorizeOrderPaymentSession = z.infer<
  typeof AdminAuthorizeOrderPaymentSessionSchema
>

export const AdminPaymentProviderSchema = z
  .object({
    id: z.string().meta({ description: "The payment provider's ID." }),
    is_enabled: z.boolean().meta({ description: 'Whether the payment provider is enabled.' }),
  })
  .meta({ description: "The payment provider's details." })
  .meta({ ref: 'AdminPaymentProvider' })

export type AdminPaymentProvider = z.infer<typeof AdminPaymentProviderSchema>

export const BaseCaptureSchema = z
  .object({
    id: z.string().meta({ description: "The payment capture's ID." }),
    amount: z.number().meta({ description: 'The captured amount.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the capture was created.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that captured the payment.' })
      .exactOptional(),
    payment: z.object({}),
  })
  .meta({ description: 'The details of a captured payment.' })
  .meta({ ref: 'BaseCapture' })

export type BaseCapture = z.infer<typeof BaseCaptureSchema>

export const BaseRefundReasonSchema = z
  .object({
    id: z.string().meta({ description: "The refund reason's ID." }),
    label: z.string().meta({ description: "The refund reason's label." }),
    description: z
      .string()
      .meta({ description: "The refund reason's description." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The refund reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund reason was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund reason was updated.' }),
    code: z.string().meta({ description: "The refund reason's code." }),
  })
  .meta({ description: "The refund reason's details." })
  .meta({ ref: 'BaseRefundReason' })

export type BaseRefundReason = z.infer<typeof BaseRefundReasonSchema>

export const BaseRefundSchema = z
  .object({
    id: z.string().meta({ description: "The refund's ID." }),
    amount: z.number().meta({ description: "The refund's amount." }),
    refund_reason_id: z
      .string()
      .meta({ description: 'The ID of the refund reason.' })
      .exactOptional(),
    note: z.string().meta({ description: 'More details about the refund.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund was created.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the refund.' })
      .exactOptional(),
    payment: z.object({}),
    refund_reason: BaseRefundReasonSchema.exactOptional(),
    idempotency_key: z
      .string()
      .meta({ description: "The refund's idempotency key." })
      .exactOptional(),
  })
  .meta({ description: "The refund's details." })
  .meta({ ref: 'BaseRefund' })

export type BaseRefund = z.infer<typeof BaseRefundSchema>

export const BasePaymentSchema = z
  .object({
    id: z.string().meta({ description: "The payment's ID." }),
    amount: z.number().meta({ description: "The payment's amount." }),
    authorized_amount: z
      .number()
      .meta({ description: 'The amount authorized of the payment.' })
      .exactOptional(),
    currency_code: z.string().meta({ description: "The payment's currency code." }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the payment provider used to process this payment.' }),
    data: z
      .object({})
      .meta({
        description: "The payment's data, useful for processing by the payment provider.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was updated.' })
      .exactOptional(),
    captured_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was captured.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was canceled.' })
      .exactOptional(),
    captured_amount: z
      .number()
      .meta({ description: 'The captured amount of the payment.' })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: 'The refunded amount of the payment.' })
      .exactOptional(),
    captures: z
      .array(BaseCaptureSchema)
      .meta({ description: 'The details of payment captures.' })
      .exactOptional(),
    refunds: z
      .array(BaseRefundSchema)
      .meta({ description: 'The details of payment refunds.' })
      .exactOptional(),
    payment_collection: z.object({}).exactOptional(),
    payment_session: z.object({}).exactOptional(),
  })
  .meta({ description: "The payment's details." })
  .meta({ ref: 'BasePayment' })

export type BasePayment = z.infer<typeof BasePaymentSchema>

export const AdminPaymentSessionSchema = z
  .object({
    id: z.string().meta({ description: "The payment session's ID." }),
    amount: z.number().meta({ description: "The payment session's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The payment session's currency code.", examples: ['usd'] }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the payment provider processing this session.' }),
    data: z
      .object({})
      .meta({
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    context: z
      .object({})
      .meta({
        description: "The context around the payment, such as the customer's details.",
        examples: [{ customer: { id: 'cus_123' } }],
      })
      .exactOptional(),
    status: z
      .enum(['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error'])
      .meta({ description: "The payment session's status." }),
    authorized_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment session was authorized.' })
      .exactOptional(),
    payment_collection: z.object({}).exactOptional(),
    payment: BasePaymentSchema.exactOptional(),
  })
  .meta({ description: "The payment session's details." })
  .meta({ ref: 'AdminPaymentSession' })

export type AdminPaymentSession = z.infer<typeof AdminPaymentSessionSchema>

export const AdminRefundSchema = z
  .object({
    id: z.string().meta({ description: "The refund's ID." }),
    amount: z.number().meta({ description: "The refund's amount." }),
    refund_reason_id: z
      .string()
      .meta({ description: 'The ID of the refund reason.' })
      .exactOptional(),
    note: z.string().meta({ description: 'More details about the refund.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund was created.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the refund.' })
      .exactOptional(),
    payment: BasePaymentSchema,
    refund_reason: BaseRefundReasonSchema.exactOptional(),
    idempotency_key: z
      .string()
      .meta({ description: "The refund's idempotency key." })
      .exactOptional(),
  })
  .meta({ description: "The refund's details." })
  .meta({ ref: 'AdminRefund' })

export type AdminRefund = z.infer<typeof AdminRefundSchema>

export const AdminPaymentSchema = z
  .object({
    id: z.string().meta({ description: "The payment's ID." }),
    amount: z.number().meta({ description: "The payment's amount." }),
    authorized_amount: z
      .number()
      .meta({ description: 'The amount authorized of the payment.' })
      .exactOptional(),
    currency_code: z.string().meta({ description: "The payment's currency code." }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the payment provider used to process this payment.' }),
    data: z
      .object({})
      .meta({
        description: "The payment's data, useful for processing by the payment provider.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was updated.' })
      .exactOptional(),
    captured_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was captured.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment was canceled.' })
      .exactOptional(),
    captured_amount: z
      .number()
      .meta({ description: 'The captured amount of the payment.' })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: 'The refunded amount of the payment.' })
      .exactOptional(),
    captures: z
      .array(BaseCaptureSchema)
      .meta({ description: 'The details of payment captures.' })
      .exactOptional(),
    refunds: z
      .array(AdminRefundSchema)
      .meta({ description: 'The details of payment refunds.' })
      .exactOptional(),
    payment_collection: z.object({}).exactOptional(),
    payment_session: AdminPaymentSessionSchema.exactOptional(),
  })
  .meta({ description: "The payment's details." })
  .meta({ ref: 'AdminPayment' })

export type AdminPayment = z.infer<typeof AdminPaymentSchema>

export const AdminPaymentCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The payment collection's ID." }),
    currency_code: z.string().meta({ description: "The payment collection's currency code." }),
    amount: z.number().meta({ description: 'The total amount to be paid.' }),
    authorized_amount: z
      .number()
      .meta({ description: "The total authorized amount of the collection's payments." })
      .exactOptional(),
    captured_amount: z
      .number()
      .meta({ description: "The total captured amount of the collection's payments." })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: "The total refunded amount of the collection's payments." })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was completed.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was updated.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The payment collection's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    status: z
      .enum(['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized'])
      .meta({ description: "The payment collection's status." }),
    payment_providers: z
      .array(AdminPaymentProviderSchema)
      .meta({
        description: "The payment provider used to process the collection's payments and sessions.",
      }),
    payment_sessions: z
      .array(AdminPaymentSessionSchema)
      .meta({ description: "The payment collection's payment sessions." })
      .exactOptional(),
    payments: z
      .array(AdminPaymentSchema)
      .meta({ description: "The payment collection's payments." })
      .exactOptional(),
  })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'AdminPaymentCollection' })

export type AdminPaymentCollection = z.infer<typeof AdminPaymentCollectionSchema>

export const AdminOrderFulfillmentSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment's ID." }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the items are fulfilled from.' }),
    packed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were packed.' }),
    shipped_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were shipped.' }),
    delivered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were delivered.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were canceled.' }),
    data: z
      .object({})
      .meta({
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider used to handle the fulfillment.' }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    metadata: z
      .object({})
      .meta({
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was updated.' }),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the fulfillment requires shipping.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: z
      .string()
      .meta({ description: 'The ID of the user that marked the fulfillment as shipped.' }),
  })
  .meta({ description: "The fulfillment's details." })
  .meta({ ref: 'AdminOrderFulfillment' })

export type AdminOrderFulfillment = z.infer<typeof AdminOrderFulfillmentSchema>

export const AdminSalesChannelSchema = z
  .object({
    id: z.string().meta({ description: "The sales channel's ID." }),
    name: z.string().meta({ description: "The sales channel's name." }),
    description: z.string().meta({ description: "The sales channel's description." }),
    is_disabled: z.boolean().meta({ description: 'Whether the sales channel is disabled.' }),
    metadata: z
      .object({})
      .meta({
        description: "The sales channel's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the sales channel was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the sales channel was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the sales channel was deleted.' }),
  })
  .meta({ description: "The sales channel's details." })
  .meta({ ref: 'AdminSalesChannel' })

export type AdminSalesChannel = z.infer<typeof AdminSalesChannelSchema>

export const AdminCustomerGroupSchema = z
  .object({
    id: z.string().meta({ description: "The customer group's ID." }),
    name: z.string().meta({ description: "The customer group's name." }),
    customers: z.array(z.object({})).meta({ description: "The customer group's customers." }),
    metadata: z
      .object({})
      .meta({
        description: "The customer group's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The customer group's creation date." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The customer group's update date." }),
  })
  .meta({ description: "The customer group's details." })
  .meta({ ref: 'AdminCustomerGroup' })

export type AdminCustomerGroup = z.infer<typeof AdminCustomerGroupSchema>

export const AdminCustomerAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    address_name: z.string().meta({ description: "The address's name." }),
    is_default_shipping: z
      .boolean()
      .meta({ description: 'Whether the address is the default shipping address.' }),
    is_default_billing: z
      .boolean()
      .meta({ description: 'Whether the address is the default billing address.' }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that this address belongs to.' }),
    company: z.string().meta({ description: "The customer's company." }),
    first_name: z.string().meta({ description: "The customer's first name." }),
    last_name: z.string().meta({ description: "The customer's last name." }),
    address_1: z.string().meta({ description: "The address's first line." }),
    address_2: z.string().meta({ description: "The address's second line." }),
    city: z.string().meta({ description: "The address's city." }),
    country_code: z.string().meta({ description: "The address's country code.", examples: ['us'] }),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    postal_code: z.string().meta({ description: "The address's postal code." }),
    phone: z.string().meta({ description: "The address's phone." }),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The address's creation date." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The address's update date." }),
  })
  .meta({ description: "The customer's address." })
  .meta({ ref: 'AdminCustomerAddress' })

export type AdminCustomerAddress = z.infer<typeof AdminCustomerAddressSchema>

export const AdminCustomerSchema = z
  .object({
    id: z.string().meta({ description: "The customer's ID." }),
    has_account: z.boolean().meta({ description: 'Whether the customer is registered.' }),
    groups: z
      .array(AdminCustomerGroupSchema)
      .meta({ description: "The customer's groups." })
      .exactOptional(),
    email: z.email().meta({ description: "The customer's email." }),
    default_billing_address_id: z
      .string()
      .meta({ description: 'The ID of the address used as the default billing address.' }),
    default_shipping_address_id: z
      .string()
      .meta({ description: 'The ID of the address used as the default shipping address.' }),
    company_name: z.string().meta({ description: "The customer's company name." }),
    first_name: z.string().meta({ description: "The customer's first name." }),
    last_name: z.string().meta({ description: "The customer's last name." }),
    addresses: z
      .array(AdminCustomerAddressSchema)
      .meta({ description: "The customer's addresses." }),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The customer's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created this customer, if available.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The customer's creation date." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The customer's update date." })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The customer's deletion date." })
      .exactOptional(),
  })
  .meta({ description: "The customer's details." })
  .meta({ ref: 'AdminCustomer' })

export type AdminCustomer = z.infer<typeof AdminCustomerSchema>

export const AdminRegionCountrySchema = z
  .object({
    id: z.string().meta({ description: "The country's ID." }),
    iso_2: z
      .string()
      .meta({ description: "The country's iso 2.", examples: ['us'] })
      .exactOptional(),
    iso_3: z
      .string()
      .meta({ description: "The country's iso 3.", examples: ['usa'] })
      .exactOptional(),
    num_code: z
      .string()
      .meta({ description: "The country's num code.", examples: [840] })
      .exactOptional(),
    name: z.string().meta({ description: "The country's name." }).exactOptional(),
    display_name: z.string().meta({ description: "The country's display name." }).exactOptional(),
  })
  .meta({ description: "The country's details." })
  .meta({ ref: 'AdminRegionCountry' })

export type AdminRegionCountry = z.infer<typeof AdminRegionCountrySchema>

export const AdminOrderAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer this address belongs to.' })
      .exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    country: AdminRegionCountrySchema.exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: 'An order address.' })
  .meta({ ref: 'AdminOrderAddress' })

export type AdminOrderAddress = z.infer<typeof AdminOrderAddressSchema>

export const AdminPriceSchema = z
  .object({
    id: z.string().meta({ description: "The price's ID." }),
    title: z.string().meta({ description: "The price's title." }),
    currency_code: z
      .string()
      .meta({ description: "The price's currency code.", examples: ['usd'] }),
    amount: z.number().meta({ description: "The price's amount." }),
    raw_amount: z.object({}).meta({ description: "The price's raw amount." }),
    min_quantity: z
      .number()
      .meta({
        description:
          'The minimum quantity that must be available in the cart for the price to be applied.',
      }),
    max_quantity: z
      .number()
      .meta({
        description:
          'The maximum quantity allowed to be available in the cart for the price to be applied.',
      }),
    price_set_id: z.string().meta({ description: 'The ID of the associated price set.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was deleted.' }),
  })
  .meta({ description: "The price's details." })
  .meta({ ref: 'AdminPrice' })

export type AdminPrice = z.infer<typeof AdminPriceSchema>

export const AdminProductOptionSchema = z
  .object({
    id: z.string().meta({ description: "The product option's ID." }),
    title: z.string().meta({ description: "The product option's title." }),
    values: z
      .array(z.object({}))
      .meta({ description: "The product option's values." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was deleted.' })
      .exactOptional(),
    products: z
      .array(z.object({}))
      .meta({ description: 'The products that use the option.' })
      .exactOptional(),
    is_exclusive: z
      .boolean()
      .meta({ description: 'Whether the option is exclusive to a product.' }),
  })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'AdminProductOption' })

export type AdminProductOption = z.infer<typeof AdminProductOptionSchema>

export const AdminProductOptionValueSchema = z
  .object({
    id: z.string().meta({ description: "The value's ID." }),
    value: z.string().meta({ description: 'The value.' }),
    option: AdminProductOptionSchema.exactOptional(),
    option_id: z
      .string()
      .meta({ description: 'The ID of the option this value belongs to.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The value's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was deleted.' })
      .exactOptional(),
    rank: z
      .number()
      .meta({ description: 'The rank of the value among other option values.' })
      .exactOptional(),
  })
  .meta({ description: "The product option value's details." })
  .meta({ ref: 'AdminProductOptionValue' })

export type AdminProductOptionValue = z.infer<typeof AdminProductOptionValueSchema>

export const BaseCalculatedPriceSetSchema = z
  .object({
    id: z.string().meta({ description: "The calculated price's ID." }),
    is_calculated_price_price_list: z
      .boolean()
      .meta({ description: 'Whether the calculated price belongs to a price list.' })
      .exactOptional(),
    is_calculated_price_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether the calculated price is tax inclusive.' })
      .exactOptional(),
    calculated_amount: z
      .number()
      .meta({
        description:
          "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
      }),
    calculated_amount_with_tax: z
      .number()
      .meta({ description: "The calculated price's amount with taxes applied." })
      .exactOptional(),
    calculated_amount_without_tax: z
      .number()
      .meta({ description: "The calculated price's amount without taxes applied." })
      .exactOptional(),
    is_original_price_price_list: z
      .boolean()
      .meta({ description: 'Whether the original price belongs to a price list.' })
      .exactOptional(),
    is_original_price_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether the original price is tax inclusive.' })
      .exactOptional(),
    original_amount: z
      .number()
      .meta({
        description:
          "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
      }),
    currency_code: z
      .string()
      .meta({ description: "The calculated price's currency code.", examples: ['usd'] }),
    calculated_price: z
      .object({})
      .meta({ description: "The calculated price's details." })
      .exactOptional(),
    original_price: z
      .object({})
      .meta({ description: "The original price's details." })
      .exactOptional(),
    original_amount_with_tax: z
      .number()
      .meta({ description: 'The amount of the original price with taxes applied.' }),
    original_amount_without_tax: z
      .number()
      .meta({ description: 'The amount of the original price without taxes.' }),
  })
  .meta({ description: "The calculated price's details." })
  .meta({ ref: 'BaseCalculatedPriceSet' })

export type BaseCalculatedPriceSet = z.infer<typeof BaseCalculatedPriceSetSchema>

export const AdminInventoryLevelSchema = z
  .object({
    id: z.string().meta({ description: "The location level's ID." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The location level's created at." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The location level's updated at." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The location level's deleted at." }),
    inventory_item_id: z.string().meta({ description: "The location level's inventory item id." }),
    location_id: z.string().meta({ description: "The location level's location id." }),
    stocked_quantity: z.number().meta({ description: "The location level's stocked quantity." }),
    reserved_quantity: z.number().meta({ description: "The location level's reserved quantity." }),
    incoming_quantity: z.number().meta({ description: "The location level's incoming quantity." }),
    metadata: z
      .object({})
      .meta({
        description: "The location level's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    inventory_item: z.object({}).exactOptional(),
    available_quantity: z
      .number()
      .meta({ description: "The location level's available quantity." }),
  })
  .meta({ description: "The location level's location levels." })
  .meta({ ref: 'AdminInventoryLevel' })

export type AdminInventoryLevel = z.infer<typeof AdminInventoryLevelSchema>

export const AdminInventoryItemSchema = z
  .object({
    id: z.string().meta({ description: "The inventory item's ID." }),
    sku: z.string().meta({ description: "The inventory item's sku." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The inventory item's origin country." })
      .exactOptional(),
    hs_code: z.string().meta({ description: "The inventory item's HS code." }).exactOptional(),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the inventory item requires shipping.' }),
    mid_code: z.string().meta({ description: "The inventory item's MID code." }).exactOptional(),
    material: z.string().meta({ description: "The inventory item's material." }).exactOptional(),
    weight: z.number().meta({ description: "The inventory item's weight." }).exactOptional(),
    length: z.number().meta({ description: "The inventory item's length." }).exactOptional(),
    height: z.number().meta({ description: "The inventory item's height." }).exactOptional(),
    width: z.number().meta({ description: "The inventory item's width." }).exactOptional(),
    title: z.string().meta({ description: "The inventory item's title." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The inventory item's description." })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'The thumbnail URL of the inventory item.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'Custom key-value pairs, used to store additional information about the inventory item.',
      })
      .exactOptional(),
    location_levels: z
      .array(AdminInventoryLevelSchema)
      .meta({ description: "The inventory item's location levels." })
      .exactOptional(),
    stocked_quantity: z.number().meta({ description: "The inventory item's stocked quantity." }),
    reserved_quantity: z.number().meta({ description: "The inventory item's reserved quantity." }),
    unit_of_measure: z
      .string()
      .meta({ description: "The inventory's unit of measure.", examples: ['kg'] })
      .exactOptional(),
  })
  .meta({ description: "The inventory item's details." })
  .meta({ ref: 'AdminInventoryItem' })

export type AdminInventoryItem = z.infer<typeof AdminInventoryItemSchema>

export const AdminProductVariantInventoryItemLinkSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the association.' }),
    variant_id: z.string().meta({ description: "The associated product variant's ID." }),
    variant: z.object({}).exactOptional(),
    inventory_item_id: z.string().meta({ description: "The associated inventory item's ID." }),
    inventory: AdminInventoryItemSchema.exactOptional(),
    required_quantity: z
      .number()
      .meta({ description: "The inventory item's required quantity." })
      .exactOptional(),
  })
  .meta({ description: 'An association between a product variant and an inventory item.' })
  .meta({ ref: 'AdminProductVariantInventoryItemLink' })

export type AdminProductVariantInventoryItemLink = z.infer<
  typeof AdminProductVariantInventoryItemLinkSchema
>

export const BaseProductImageSchema = z
  .object({
    id: z.string().meta({ description: "The image's ID." }),
    url: z.string().meta({ description: "The image's URL." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The image's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    rank: z.number().meta({ description: "The image's rank among its sibling images." }),
  })
  .meta({ description: "The image's details." })
  .meta({ ref: 'BaseProductImage' })

export type BaseProductImage = z.infer<typeof BaseProductImageSchema>

export const AdminTranslationSchema = z
  .object({
    id: z.string().meta({ description: "The translation's ID." }),
    reference_id: z
      .string()
      .meta({
        description:
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
        examples: ['prod_123'],
      }),
    reference: z
      .string()
      .meta({
        description: 'The resource that the translation belongs to.',
        examples: ['product'],
      }),
    locale_code: z
      .string()
      .meta({
        description: "The translation's locale code in BCP 47 format.",
        examples: ['fr-FR'],
      }),
    translations: z
      .object({})
      .meta({
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the translation was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the translation was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the translation was deleted.' }),
  })
  .meta({ description: "The translation's details." })
  .meta({ ref: 'AdminTranslation' })

export type AdminTranslation = z.infer<typeof AdminTranslationSchema>

export const AdminProductVariantSchema = z
  .object({
    prices: z.array(AdminPriceSchema).meta({ description: "The variant's prices." }),
    id: z.string().meta({ description: "The variant's ID." }),
    title: z.string().meta({ description: "The variant's title." }),
    sku: z.string().meta({ description: "The variant's SKU." }),
    barcode: z.string().meta({ description: "The variant's barcode." }),
    ean: z.string().meta({ description: "The variant's EAN code." }),
    upc: z.string().meta({ description: "The variant's UPC." }),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether the variant can be ordered even if it's out of stock." }),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
      }),
    inventory_quantity: z
      .number()
      .meta({
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      })
      .exactOptional(),
    hs_code: z.string().meta({ description: "The variant's HS code." }),
    origin_country: z.string().meta({ description: "The variant's origin country." }),
    mid_code: z.string().meta({ description: "The variant's MID code." }),
    material: z.string().meta({ description: "The variant's material." }),
    weight: z.number().meta({ description: "The variant's weight." }),
    length: z.number().meta({ description: "The variant's length." }),
    height: z.number().meta({ description: "The variant's height." }),
    width: z.number().meta({ description: "The variant's width." }),
    variant_rank: z
      .number()
      .meta({ description: "The variant's rank among its sibling variants." })
      .exactOptional(),
    options: z
      .array(AdminProductOptionValueSchema)
      .meta({ description: "The variant's option values." }),
    product: z.object({}).exactOptional(),
    product_id: z
      .string()
      .meta({ description: 'The ID of the product that the variant belongs to.' })
      .exactOptional(),
    calculated_price: BaseCalculatedPriceSetSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was deleted.' }),
    metadata: z
      .object({})
      .meta({
        description: "The variant's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    inventory_items: z
      .array(AdminProductVariantInventoryItemLinkSchema)
      .meta({ description: "The variant's inventory items." })
      .exactOptional(),
    images: z
      .array(BaseProductImageSchema)
      .meta({ description: "The variant's images." })
      .exactOptional(),
    thumbnail: z.string().meta({ description: "The variant's thumbnail." }),
    translations: z
      .array(AdminTranslationSchema)
      .meta({ description: "The variant's translations." })
      .exactOptional(),
  })
  .meta({ description: "The product variant's details." })
  .meta({ ref: 'AdminProductVariant' })

export type AdminProductVariant = z.infer<typeof AdminProductVariantSchema>

export const BaseCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The collection's ID." }),
    title: z.string().meta({ description: "The collection's title." }),
    handle: z.string().meta({ description: "The collection's handle." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's creation date." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's update date." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's deletion date." }),
    products: z
      .array(z.object({}))
      .meta({ description: "The collection's products." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The collection's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    external_id: z
      .string()
      .meta({ description: "The collection's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The product collection's details." })
  .meta({ ref: 'BaseCollection' })

export type BaseCollection = z.infer<typeof BaseCollectionSchema>

export const AdminProductCategorySchema = z
  .object({
    category_children: z.array(z.object({})).meta({ description: "The category's children." }),
    parent_category: z.object({}),
    products: z
      .array(z.object({}))
      .meta({ description: "The category's products." })
      .exactOptional(),
    name: z.string().meta({ description: "The category's name." }),
    description: z.string().meta({ description: "The category's description." }),
    id: z.string().meta({ description: "The category's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The category's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was updated.' }),
    handle: z.string().meta({ description: "The category's unique handle." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was deleted.' }),
    is_active: z
      .boolean()
      .meta({
        description:
          "Whether the category is active. If disabled, the category isn't shown in the storefront.",
      }),
    is_internal: z
      .boolean()
      .meta({
        description:
          'Whether the category is internal. If enabled, the category is only seen by admin users.',
      }),
    rank: z.number().meta({ description: "The category's rank among sibling categories." }),
    parent_category_id: z.string().meta({ description: "The ID of the category's parent." }),
  })
  .meta({ description: "The product category's details." })
  .meta({ ref: 'AdminProductCategory' })

export type AdminProductCategory = z.infer<typeof AdminProductCategorySchema>

export const BaseProductCategorySchema = z
  .object({
    category_children: z
      .array(AdminProductCategorySchema)
      .meta({ description: "The category's children." }),
    parent_category: AdminProductCategorySchema,
    products: z
      .array(z.object({}))
      .meta({ description: "The category's products." })
      .exactOptional(),
    name: z.string().meta({ description: "The category's name." }),
    description: z.string().meta({ description: "The category's description." }),
    id: z.string().meta({ description: "The category's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The category's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was updated.' }),
    handle: z.string().meta({ description: "The category's unique handle." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was deleted.' }),
    is_active: z
      .boolean()
      .meta({
        description:
          "Whether the category is active. If disabled, the category isn't shown in the storefront.",
      }),
    is_internal: z
      .boolean()
      .meta({
        description:
          'Whether the category is internal. If enabled, the category is only seen by admin users.',
      }),
    rank: z.number().meta({ description: "The category's rank among sibling categories." }),
    parent_category_id: z.string().meta({ description: "The ID of the category's parent." }),
  })
  .meta({ description: "The product category's details." })
  .meta({ ref: 'BaseProductCategory' })

export type BaseProductCategory = z.infer<typeof BaseProductCategorySchema>

export const BaseProductTypeSchema = z
  .object({
    id: z.string().meta({ description: "The type's ID." }),
    value: z.string().meta({ description: "The type's value." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The type's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: "The type's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The product type's details." })
  .meta({ ref: 'BaseProductType' })

export type BaseProductType = z.infer<typeof BaseProductTypeSchema>

export const BaseProductTagSchema = z
  .object({
    id: z.string().meta({ description: "The tag's ID." }),
    value: z.string().meta({ description: "The tag's value." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tag's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: "The tag's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The product tag's details." })
  .meta({ ref: 'BaseProductTag' })

export type BaseProductTag = z.infer<typeof BaseProductTagSchema>

export const BaseProductOptionValueSchema = z
  .object({
    id: z.string().meta({ description: "The value's ID." }),
    value: z.string().meta({ description: 'The value.' }),
    option: z.object({}).exactOptional(),
    option_id: z
      .string()
      .meta({ description: 'The ID of the option this value belongs to.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The value's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was deleted.' })
      .exactOptional(),
    rank: z
      .number()
      .meta({ description: 'The rank of the value among other option values.' })
      .exactOptional(),
  })
  .meta({ description: "The product option value's details." })
  .meta({ ref: 'BaseProductOptionValue' })

export type BaseProductOptionValue = z.infer<typeof BaseProductOptionValueSchema>

export const BaseProductOptionSchema = z
  .object({
    id: z.string().meta({ description: "The product option's ID." }),
    title: z.string().meta({ description: "The product option's title." }),
    values: z
      .array(BaseProductOptionValueSchema)
      .meta({ description: "The product option's values." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was deleted.' })
      .exactOptional(),
    is_exclusive: z
      .boolean()
      .meta({ description: 'Whether the option is exclusive to a product.' }),
    products: z
      .array(z.object({}))
      .meta({ description: 'The products that use the option.' })
      .exactOptional(),
  })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'BaseProductOption' })

export type BaseProductOption = z.infer<typeof BaseProductOptionSchema>

export const BaseProductSchema = z
  .object({
    collection: BaseCollectionSchema.exactOptional(),
    categories: z
      .array(BaseProductCategorySchema)
      .meta({ description: "The product's categories." })
      .exactOptional(),
    variants: z.array(z.object({})).meta({ description: "The product's variants." }),
    type: BaseProductTypeSchema.exactOptional(),
    tags: z
      .array(BaseProductTagSchema)
      .meta({ description: "The product's tags." })
      .exactOptional(),
    length: z.number().meta({ description: "The product's length." }),
    title: z.string().meta({ description: "The product's title." }),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." }),
    options: z.array(BaseProductOptionSchema).meta({ description: "The product's options." }),
    description: z.string().meta({ description: "The product's description." }),
    id: z.string().meta({ description: "The product's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was updated.' }),
    handle: z.string().meta({ description: "The product's unique handle." }),
    subtitle: z.string().meta({ description: "The product's subtitle." }),
    is_giftcard: z.boolean().meta({ description: 'Whether the product is a gift card.' }),
    thumbnail: z.string().meta({ description: "The product's thumbnail." }),
    width: z.number().meta({ description: "The product's width." }),
    weight: z.number().meta({ description: "The product's weight." }),
    height: z.number().meta({ description: "The product's height." }),
    origin_country: z.string().meta({ description: "The product's origin country." }),
    hs_code: z.string().meta({ description: "The product's HS code." }),
    mid_code: z.string().meta({ description: "The product's MID code." }),
    material: z.string().meta({ description: "The product's material." }),
    collection_id: z
      .string()
      .meta({ description: 'The ID of the collection that the product belongs to.' }),
    type_id: z.string().meta({ description: "The ID of the product's type." }),
    images: z.array(BaseProductImageSchema).meta({ description: "The product's images." }),
    discountable: z
      .boolean()
      .meta({ description: 'Whether discounts can be applied on the product.' }),
    external_id: z
      .string()
      .meta({ description: 'The ID of a product in an external system, such as an ERP or CMS.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was deleted.' }),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'BaseProduct' })

export type BaseProduct = z.infer<typeof BaseProductSchema>

export const AdminCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The collection's ID." }),
    title: z.string().meta({ description: "The collection's title." }),
    handle: z.string().meta({ description: "The collection's handle." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's creation date." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's update date." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The collection's deletion date." }),
    products: z
      .array(BaseProductSchema)
      .meta({ description: "The collection's products." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The collection's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    translations: z
      .array(AdminTranslationSchema)
      .meta({ description: "The collection's translations." })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          "The collection's external ID, which can be used to link the collection to an external system or database.",
      })
      .exactOptional(),
  })
  .meta({ description: "The product collection's details." })
  .meta({ ref: 'AdminCollection' })

export type AdminCollection = z.infer<typeof AdminCollectionSchema>

export const AdminProductTypeSchema = z
  .object({
    id: z.string().meta({ description: "The type's ID." }),
    value: z.string().meta({ description: "The type's value." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The type's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    translations: z
      .array(AdminTranslationSchema)
      .meta({ description: "The type's translations." })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description: "The type's external ID used for integration with third-party systems.",
      })
      .exactOptional(),
  })
  .meta({ description: "The product type's details." })
  .meta({ ref: 'AdminProductType' })

export type AdminProductType = z.infer<typeof AdminProductTypeSchema>

export const AdminProductTagSchema = z
  .object({
    id: z.string().meta({ description: "The tag's ID." }),
    value: z.string().meta({ description: "The tag's value." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tag's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    translations: z
      .array(AdminTranslationSchema)
      .meta({ description: "The tag's translations." })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: "The tag's external ID used for integration with third-party systems." })
      .exactOptional(),
  })
  .meta({ description: "The product tag's details." })
  .meta({ ref: 'AdminProductTag' })

export type AdminProductTag = z.infer<typeof AdminProductTagSchema>

export const AdminProductImageSchema = z
  .object({
    id: z.string().meta({ description: "The image's ID." }),
    url: z.string().meta({ description: "The image's URL." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The image's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    rank: z.number().meta({ description: "The image's rank among sibling images." }),
    product: z.object({}).exactOptional(),
    variants: z
      .array(z.object({}))
      .meta({ description: 'The variants associated with the image.' })
      .exactOptional(),
  })
  .meta({ description: "The image's details." })
  .meta({ ref: 'AdminProductImage' })

export type AdminProductImage = z.infer<typeof AdminProductImageSchema>

export const AdminShippingProfileSchema = z
  .object({
    id: z.string().meta({ description: "The shipping profile's ID." }),
    name: z.string().meta({ description: "The shipping profile's name." }),
    type: z.string().meta({ description: "The shipping profile's type." }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping profile's metadata, holds custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping profile was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping profile was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping profile was deleted.' }),
  })
  .meta({ description: "The shipping profile's details.." })
  .meta({ ref: 'AdminShippingProfile' })

export type AdminShippingProfile = z.infer<typeof AdminShippingProfileSchema>

export const AdminProductSchema = z
  .object({
    collection: AdminCollectionSchema.exactOptional(),
    categories: z
      .array(AdminProductCategorySchema)
      .meta({ description: "The product's categories." })
      .exactOptional(),
    sales_channels: z
      .array(AdminSalesChannelSchema)
      .meta({ description: 'The sales channels that the product is available in.' })
      .exactOptional(),
    variants: z.array(AdminProductVariantSchema).meta({ description: "The product's variants." }),
    type: AdminProductTypeSchema,
    tags: z
      .array(AdminProductTagSchema)
      .meta({ description: "The product's tags." })
      .exactOptional(),
    length: z.number().meta({ description: "The product's length." }),
    title: z.string().meta({ description: "The product's title." }),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." }),
    options: z.array(AdminProductOptionSchema).meta({ description: "The product's options." }),
    description: z.string().meta({ description: "The product's description." }),
    id: z.string().meta({ description: "The product's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was updated.' }),
    handle: z.string().meta({ description: "The product's unique handle." }),
    subtitle: z.string().meta({ description: "The product's subtitle." }),
    is_giftcard: z.boolean().meta({ description: 'Whether the product is a gift card.' }),
    thumbnail: z.string().meta({ description: "The product's thumbnail." }),
    width: z.number().meta({ description: "The product's width." }),
    weight: z.number().meta({ description: "The product's weight." }),
    height: z.number().meta({ description: "The product's height." }),
    origin_country: z.string().meta({ description: "The product's origin country." }),
    hs_code: z.string().meta({ description: "The product's HS code." }),
    mid_code: z.string().meta({ description: "The product's MID code." }),
    material: z.string().meta({ description: "The product's material." }),
    collection_id: z
      .string()
      .meta({ description: 'The ID of the collection that the product belongs to.' }),
    type_id: z.string().meta({ description: "The ID of the product's type." }),
    images: z.array(AdminProductImageSchema).meta({ description: "The product's images." }),
    discountable: z
      .boolean()
      .meta({ description: 'Whether discounts can be applied on the product.' }),
    external_id: z
      .string()
      .meta({ description: 'The ID of a product in an external system, such as an ERP or CMS.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was deleted.' }),
    shipping_profile: AdminShippingProfileSchema.exactOptional(),
    translations: z
      .array(AdminTranslationSchema)
      .meta({ description: "The product's translations." })
      .exactOptional(),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'AdminProduct' })

export type AdminProduct = z.infer<typeof AdminProductSchema>

export const BaseOrderLineItemTaxLineSchema = z
  .object({
    item: z.object({}),
    item_id: z.string().meta({ description: 'The ID of the associated line item.' }),
    total: z.number().meta({ description: "The tax line's total including promotions." }),
    subtotal: z.number().meta({ description: "The tax line's subtotal excluding promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The rate to charge.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider used to calculate the tax line.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
  })
  .meta({ description: "The tax line's tax lines." })
  .meta({ ref: 'BaseOrderLineItemTaxLine' })

export type BaseOrderLineItemTaxLine = z.infer<typeof BaseOrderLineItemTaxLineSchema>

export const BaseOrderLineItemAdjustmentSchema = z
  .object({
    item: z.object({}),
    item_id: z.string().meta({ description: 'The ID of the item this adjustment applies to.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: "The ID of the promotion that this applies on the order's item." })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
  })
  .meta({ description: "The adjustment's details." })
  .meta({ ref: 'BaseOrderLineItemAdjustment' })

export type BaseOrderLineItemAdjustment = z.infer<typeof BaseOrderLineItemAdjustmentSchema>

export const AdminOrderLineItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    subtitle: z.string().meta({ description: "The item's subtitle." }),
    thumbnail: z.string().meta({ description: "The URL of the item's thumbnail." }),
    variant: AdminProductVariantSchema.exactOptional(),
    variant_id: z.string().meta({ description: 'The ID of the associated variant.' }),
    product: AdminProductSchema.exactOptional(),
    product_id: z.string().meta({ description: 'The ID of the associated product.' }),
    product_title: z.string().meta({ description: "The item's product title." }),
    product_description: z.string().meta({ description: "The item's product description." }),
    product_subtitle: z.string().meta({ description: "The item's product subtitle." }),
    product_type: z.string().meta({ description: "The item's product type." }),
    product_collection: z
      .string()
      .meta({ description: "The ID of the collection the item's product belongs to." }),
    product_handle: z.string().meta({ description: "The item's product handle." }),
    variant_sku: z.string().meta({ description: "The item's variant SKU." }),
    variant_barcode: z.string().meta({ description: "The item's variant barcode." }),
    variant_title: z.string().meta({ description: "The item's variant title." }),
    variant_option_values: z
      .object({})
      .meta({
        description: "The values of the item variant's options.",
        examples: [{ Color: 'Blue' }],
      }),
    requires_shipping: z.boolean().meta({ description: 'Whether the item requires shipping.' }),
    is_discountable: z.boolean().meta({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: z.boolean().meta({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    tax_lines: z
      .array(BaseOrderLineItemTaxLineSchema)
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseOrderLineItemAdjustmentSchema)
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    detail: z.object({}),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    original_total: z
      .number()
      .meta({ description: "The item's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, excluding promotions.' }),
    item_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    item_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    total: z.number().meta({ description: "The item's total, including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's subtotal excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: 'The tax total of the item including promotions.' }),
    discount_total: z.number().meta({ description: 'The total discount amount of the item.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The total taxes applied on the discounted amount.' }),
    refundable_total: z
      .number()
      .meta({ description: "The total refundable amount of the item's total." }),
    refundable_total_per_unit: z
      .number()
      .meta({
        description: "The total refundable amount of the item's total for a single quantity.",
      }),
    product_type_id: z.string().meta({ description: "The ID of the associated product's type." }),
  })
  .meta({ description: "The item's details." })
  .meta({ ref: 'AdminOrderLineItem' })

export type AdminOrderLineItem = z.infer<typeof AdminOrderLineItemSchema>

export const BaseOrderShippingMethodTaxLineSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method this tax line belongs to.' }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The rate to charge.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider handling the tax calculation.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
  })
  .meta({ description: "The tax line's details." })
  .meta({ ref: 'BaseOrderShippingMethodTaxLine' })

export type BaseOrderShippingMethodTaxLine = z.infer<typeof BaseOrderShippingMethodTaxLineSchema>

export const BaseOrderShippingMethodAdjustmentSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method this adjustment applies on.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: 'The ID of the promotion applied by this adjustment.' })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
  })
  .meta({ description: "The adjustment's adjustments." })
  .meta({ ref: 'BaseOrderShippingMethodAdjustment' })

export type BaseOrderShippingMethodAdjustment = z.infer<
  typeof BaseOrderShippingMethodAdjustmentSchema
>

export const BaseOrderShippingDetailSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the new changes to the shipping method.' }),
    shipping_method_id: z.string().meta({ description: 'The ID of the shipping method.' }),
    shipping_method: z.object({}),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }).exactOptional(),
    exchange_id: z
      .string()
      .meta({ description: 'The ID of the associated exchange.' })
      .exactOptional(),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method change was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method change was updated.' }),
  })
  .meta({ description: 'Details of changes to a shipping method.' })
  .meta({ ref: 'BaseOrderShippingDetail' })

export type BaseOrderShippingDetail = z.infer<typeof BaseOrderShippingDetailSchema>

export const AdminOrderShippingMethodSchema = z
  .object({
    id: z.string().meta({ description: "The shipping method's ID." }),
    order_id: z
      .string()
      .meta({ description: 'The ID of the order the shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount includes applied taxes." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' }),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    tax_lines: z
      .array(BaseOrderShippingMethodTaxLineSchema)
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseOrderShippingMethodAdjustmentSchema)
      .meta({ description: "The shipping method's adjustments." })
      .exactOptional(),
    original_total: z
      .number()
      .meta({ description: "The shipping method's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The shipping method's total taxes excluding promotions." }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: "The shipping method's tax total including promotions." }),
    discount_total: z
      .number()
      .meta({ description: 'The total discounts applied on the shipping method.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The taxes applied on the discount amount.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
    detail: BaseOrderShippingDetailSchema.exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminOrderShippingMethod' })

export type AdminOrderShippingMethod = z.infer<typeof AdminOrderShippingMethodSchema>

export const BaseOrderTransactionSchema = z
  .object({
    id: z.string().meta({ description: "The transaction's ID." }),
    order_id: z.string().meta({ description: 'The ID of the order this transaction belongs to.' }),
    amount: z.number().meta({ description: "The transaction's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The transaction's currency code.", examples: ['usd'] }),
    reference: z
      .enum(['capture', 'refund'])
      .meta({
        description:
          'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      }),
    reference_id: z
      .string()
      .meta({ description: 'The ID of the referenced record in the referenced table.' }),
    metadata: z
      .object({})
      .meta({
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the transaction was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the transaction was updated.' }),
  })
  .meta({ description: "An order transaction's details." })
  .meta({ ref: 'BaseOrderTransaction' })

export type BaseOrderTransaction = z.infer<typeof BaseOrderTransactionSchema>

export const BaseOrderSummarySchema = z
  .object({
    paid_total: z.number().meta({ description: 'The total amount paid.' }),
    refunded_total: z.number().meta({ description: 'The total amount refunded.' }),
    pending_difference: z
      .number()
      .meta({
        description:
          'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
      }),
    current_order_total: z
      .number()
      .meta({
        description: "The order's current total, could be the total after a change in the order.",
      }),
    original_order_total: z.number().meta({ description: "The order's original total." }),
    transaction_total: z
      .number()
      .meta({ description: 'The total of the transactions made on the order.' }),
    accounting_total: z
      .number()
      .meta({ description: "The order's total without the credit-line total." }),
  })
  .meta({ description: "The order's summary details." })
  .meta({ ref: 'BaseOrderSummary' })

export type BaseOrderSummary = z.infer<typeof BaseOrderSummarySchema>

export const AdminRegionSchema = z
  .object({
    id: z.string().meta({ description: "The region's ID." }),
    name: z.string().meta({ description: "The region's name." }),
    currency_code: z
      .string()
      .meta({ description: "The region's currency code.", examples: ['usd'] }),
    automatic_taxes: z
      .boolean()
      .meta({ description: 'Whether taxes are applied automatically during checkout.' })
      .exactOptional(),
    countries: z
      .array(AdminRegionCountrySchema)
      .meta({ description: "The region's countries." })
      .exactOptional(),
    payment_providers: z
      .array(AdminPaymentProviderSchema)
      .meta({ description: "The region's payment providers." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The region's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the region was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the region was updated.' })
      .exactOptional(),
  })
  .meta({ description: "The region's details." })
  .meta({ ref: 'AdminRegion' })

export type AdminRegion = z.infer<typeof AdminRegionSchema>

export const OrderCreditLineSchema = z
  .object({
    id: z.string().meta({ description: "The credit line's ID." }),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    order: z.object({}),
    reference: z
      .string()
      .meta({
        description:
          'The table that this credit line references. For example, `payment_collection`.',
      }),
    reference_id: z
      .string()
      .meta({
        description: 'The ID of the record in the referenced table. For example, `paycol_123`.',
      }),
    metadata: z
      .object({})
      .meta({
        description: "The credit line's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the credit line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the credit line was updated.' }),
    amount: z.number().meta({ description: "The credit line's amount." }),
  })
  .meta({ description: "The credit line's details." })
  .meta({ ref: 'OrderCreditLine' })

export type OrderCreditLine = z.infer<typeof OrderCreditLineSchema>

export const AdminOrderSchema = z
  .object({
    payment_collections: z
      .array(AdminPaymentCollectionSchema)
      .meta({ description: "The order's payment collections." }),
    fulfillments: z
      .array(AdminOrderFulfillmentSchema)
      .meta({ description: "The order's fulfillments." })
      .exactOptional(),
    sales_channel: AdminSalesChannelSchema.exactOptional(),
    customer: AdminCustomerSchema.exactOptional(),
    shipping_address: AdminOrderAddressSchema.exactOptional(),
    billing_address: AdminOrderAddressSchema.exactOptional(),
    id: z.string().meta({ description: "The order's ID." }),
    version: z.number().meta({ description: "The order's version." }),
    region_id: z.string().meta({ description: 'The ID of the region associated with the order.' }),
    customer_id: z.string().meta({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel the order is placed in.' }),
    email: z.email().meta({ description: 'The email of the customer that placed the order.' }),
    currency_code: z.string().meta({ description: "The order's currency code." }),
    display_id: z.number().meta({ description: "The order's display ID." }).exactOptional(),
    items: z.array(AdminOrderLineItemSchema).meta({ description: "The order's items." }),
    shipping_methods: z
      .array(AdminOrderShippingMethodSchema)
      .meta({ description: "The order's shipping methods." }),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The order's payment status." }),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The order's fulfillment status." }),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description: "The total of the order's items including taxes, excluding promotions.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items excluding promotions." }),
    item_total: z
      .number()
      .meta({ description: "The total of the order's items including taxes and promotions." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items including promotions." }),
    original_total: z
      .number()
      .meta({ description: "The order's total excluding promotions, including taxes." }),
    original_subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The order's tax total, excluding promotions." }),
    total: z.number().meta({ description: "The order's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: "The order's tax total including promotions." }),
    discount_total: z.number().meta({ description: "The order's discount or promotions total." }),
    discount_tax_total: z
      .number()
      .meta({ description: "The tax total of order's discount or promotion." }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's gift card." }),
    shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes and promotions." }),
    shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    shipping_tax_total: z.number().meta({ description: "The tax total of the order's shipping." }),
    original_shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes, excluding promotions." }),
    original_shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    original_shipping_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's shipping excluding promotions." }),
    status: z.string().meta({ description: "The order's status." }),
    region: AdminRegionSchema.exactOptional(),
    credit_lines: z
      .array(OrderCreditLineSchema)
      .meta({ description: "The order's credit lines." })
      .exactOptional(),
    credit_line_total: z.number().meta({ description: "The order's credit line total." }),
    item_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's items." }),
    shipping_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's shipping." }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The order's details." })
  .meta({ ref: 'AdminOrder' })

export type AdminOrder = z.infer<typeof AdminOrderSchema>

export const AdminAuthorizeOrderPaymentSessionResponseSchema = z
  .object({
    order: AdminOrderSchema,
    is_authorized: z
      .boolean()
      .meta({ description: 'Whether the payment session was successfully authorized.' }),
  })
  .meta({
    description: 'The details of the response after authorizing a payment session for an order.',
  })
  .meta({ ref: 'AdminAuthorizeOrderPaymentSessionResponse' })

export type AdminAuthorizeOrderPaymentSessionResponse = z.infer<
  typeof AdminAuthorizeOrderPaymentSessionResponseSchema
>

export const AdminBatchCreateInventoryItemLocationLevelsSchema = z
  .object({
    location_id: z.string().meta({ description: 'The ID of the associated location.' }),
    stocked_quantity: z
      .number()
      .meta({ description: "The inventory level's stocked quantity." })
      .exactOptional(),
    incoming_quantity: z
      .number()
      .meta({ description: "The inventory level's incoming quantity." })
      .exactOptional(),
  })
  .meta({ description: "The inventory level's details." })
  .meta({ ref: 'AdminBatchCreateInventoryItemLocationLevels' })

export type AdminBatchCreateInventoryItemLocationLevels = z.infer<
  typeof AdminBatchCreateInventoryItemLocationLevelsSchema
>

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = z
  .object({
    location_id: z.string().meta({ description: 'The ID of the associated stock location.' }),
    inventory_item_id: z.string().meta({ description: 'The ID of the associated inventory item.' }),
    stocked_quantity: z.number().meta({ description: 'The stocked quantity.' }).exactOptional(),
    incoming_quantity: z
      .number()
      .meta({ description: 'The incoming quantity to be added to stock.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of an inventory level to create.' })
  .meta({ ref: 'AdminBatchCreateInventoryItemsLocationLevels' })

export type AdminBatchCreateInventoryItemsLocationLevels = z.infer<
  typeof AdminBatchCreateInventoryItemsLocationLevelsSchema
>

export const AdminBatchCreateVariantInventoryItemSchema = z
  .object({
    required_quantity: z
      .number()
      .meta({
        description:
          'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      }),
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item to associate the variant with.' }),
    variant_id: z.string().meta({ description: 'The ID of the variant.' }),
  })
  .meta({
    description: 'The associations to create between a product variant and an inventory item.',
  })
  .meta({ ref: 'AdminBatchCreateVariantInventoryItem' })

export type AdminBatchCreateVariantInventoryItem = z.infer<
  typeof AdminBatchCreateVariantInventoryItemSchema
>

export const AdminBatchDeleteVariantInventoryItemSchema = z
  .object({
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item associated with the variant.' }),
    variant_id: z.string().meta({ description: 'The ID of the variant.' }),
  })
  .meta({ description: "Delete a product variant's association with an inventory item." })
  .meta({ ref: 'AdminBatchDeleteVariantInventoryItem' })

export type AdminBatchDeleteVariantInventoryItem = z.infer<
  typeof AdminBatchDeleteVariantInventoryItemSchema
>

export const AdminBatchImageVariantRequestSchema = z
  .object({
    add: z
      .array(z.string().meta({ description: 'The ID of the variant to add.' }))
      .meta({ description: 'The IDs of product variants to add the image to.' })
      .exactOptional(),
    remove: z
      .array(z.string().meta({ description: 'The ID of the variant to remove.' }))
      .meta({ description: 'The IDs of product variants to remove the image from.' })
      .exactOptional(),
  })
  .meta({
    description: 'Details of the associations between variants and a product image to manage.',
  })
  .meta({ ref: 'AdminBatchImageVariantRequest' })

export type AdminBatchImageVariantRequest = z.infer<typeof AdminBatchImageVariantRequestSchema>

export const AdminBatchImageVariantResponseSchema = z
  .object({
    added: z
      .array(z.string().meta({ description: 'The ID of the variant added.' }))
      .meta({ description: 'The IDs of product variants added the image to.' }),
    removed: z
      .array(z.string().meta({ description: 'The ID of the variant removed.' }))
      .meta({ description: 'The IDs of product variants removed the image from.' }),
  })
  .meta({
    description: 'Result of managing the associations between variants and a product image.',
  })
  .meta({ ref: 'AdminBatchImageVariantResponse' })

export type AdminBatchImageVariantResponse = z.infer<typeof AdminBatchImageVariantResponseSchema>

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = z
  .object({
    stocked_quantity: z
      .number()
      .meta({ description: "The inventory level's stocked quantity." })
      .exactOptional(),
    incoming_quantity: z
      .number()
      .meta({ description: "The inventory level's incoming quantity." })
      .exactOptional(),
    location_id: z.string().meta({ description: "The associated stock location's ID." }),
    id: z.string().meta({ description: 'The ID of the location level.' }).exactOptional(),
  })
  .meta({ description: "The inventory level's details." })
  .meta({ ref: 'AdminBatchUpdateInventoryItemLocationLevels' })

export type AdminBatchUpdateInventoryItemLocationLevels = z.infer<
  typeof AdminBatchUpdateInventoryItemLocationLevelsSchema
>

export const AdminBatchInventoryItemLocationLevelsSchema = z
  .object({
    create: z
      .array(AdminBatchCreateInventoryItemLocationLevelsSchema)
      .meta({ description: 'The inventory levels to create.' })
      .exactOptional(),
    update: z
      .array(AdminBatchUpdateInventoryItemLocationLevelsSchema)
      .meta({ description: 'The inventory levels to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: 'The ID of the inventory level to delete.' }))
      .meta({ description: 'The inventory levels to delete.' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inventory levels to create, update, or delete.' })
  .meta({ ref: 'AdminBatchInventoryItemLocationLevels' })

export type AdminBatchInventoryItemLocationLevels = z.infer<
  typeof AdminBatchInventoryItemLocationLevelsSchema
>

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = z
  .object({
    location_id: z.string().meta({ description: 'The ID of the associated stock location.' }),
    inventory_item_id: z.string().meta({ description: 'The ID of the associated inventory item.' }),
    stocked_quantity: z.number().meta({ description: 'The stocked quantity.' }).exactOptional(),
    incoming_quantity: z
      .number()
      .meta({ description: 'The incoming quantity to be added to stock.' })
      .exactOptional(),
    id: z.string().meta({ description: "The update's ID." }).exactOptional(),
  })
  .meta({ description: 'The details of an inventory level to update.' })
  .meta({ ref: 'AdminBatchUpdateInventoryItemsLocationLevels' })

export type AdminBatchUpdateInventoryItemsLocationLevels = z.infer<
  typeof AdminBatchUpdateInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsSchema = z
  .object({
    create: z
      .array(AdminBatchCreateInventoryItemsLocationLevelsSchema)
      .meta({ description: 'The inventory levels to create.' })
      .exactOptional(),
    update: z
      .array(AdminBatchUpdateInventoryItemsLocationLevelsSchema)
      .meta({ description: 'The inventory levels to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: 'The ID of the inventory level to delete.' }))
      .meta({ description: 'The IDs of the inventory levels to delete.' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inventory levels to manage.' })
  .meta({ ref: 'AdminBatchInventoryItemsLocationLevels' })

export type AdminBatchInventoryItemsLocationLevels = z.infer<
  typeof AdminBatchInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = z
  .object({
    created: z
      .array(AdminInventoryLevelSchema)
      .meta({ description: 'The created inventory levels.' })
      .exactOptional(),
    updated: z
      .array(AdminInventoryLevelSchema)
      .meta({ description: 'The updated inventory levels.' })
      .exactOptional(),
    deleted: z
      .array(z.string().meta({ description: 'The ID of a deleted inventory level.' }))
      .meta({ description: 'The IDs of deleted inventory levels.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of managing inventory levels.' })
  .meta({ ref: 'AdminBatchInventoryItemsLocationLevelsResponse' })

export type AdminBatchInventoryItemsLocationLevelsResponse = z.infer<
  typeof AdminBatchInventoryItemsLocationLevelsResponseSchema
>

export const AdminBatchLinkSchema = z
  .object({
    add: z
      .array(z.string().meta({ description: "The entity's ID." }))
      .meta({ description: 'The IDs of an entity to add to the other.' })
      .exactOptional(),
    remove: z
      .array(z.string().meta({ description: "The entity's ID." }))
      .meta({ description: 'The IDs of an entity to remove from the other.' })
      .exactOptional(),
  })
  .meta({ description: 'A batch operation to manage the associations between two entities.' })
  .meta({ ref: 'AdminBatchLink' })

export type AdminBatchLink = z.infer<typeof AdminBatchLinkSchema>

export const AdminCreateProductOptionSchema = z
  .object({
    title: z.string().meta({ description: "The product option's title." }),
    values: z
      .array(z.string().meta({ description: 'An option value.', examples: ['Red'] }))
      .meta({ description: "The product option's values." }),
    ranks: z
      .object({})
      .meta({
        description:
          "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
        examples: [{ Small: 1, Medium: 2, Large: 3 }],
      })
      .exactOptional(),
    is_exclusive: z
      .boolean()
      .meta({ description: 'Whether the option is exclusive to the product.' })
      .exactOptional(),
  })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'AdminCreateProductOption' })

export type AdminCreateProductOption = z.infer<typeof AdminCreateProductOptionSchema>

export const AdminCreateProductVariantPriceSchema = z
  .object({
    currency_code: z.string().meta({ description: "The price's currency code." }),
    amount: z.number().meta({ description: "The price's amount." }),
    min_quantity: z
      .number()
      .meta({
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      })
      .exactOptional(),
    max_quantity: z
      .number()
      .meta({
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      })
      .exactOptional(),
    rules: z
      .object({})
      .meta({ description: "The price's rules.", examples: [{ region_id: 'reg_123' }] })
      .exactOptional(),
  })
  .meta({ description: "The details of a variant's price." })
  .meta({ ref: 'AdminCreateProductVariantPrice' })

export type AdminCreateProductVariantPrice = z.infer<typeof AdminCreateProductVariantPriceSchema>

export const AdminCreateProductVariantInventoryKitSchema = z
  .object({
    inventory_item_id: z.string().meta({ description: "The inventory item's ID." }),
    required_quantity: z
      .number()
      .meta({
        description:
          'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      }),
  })
  .meta({ description: "The details of a variant's inventory item." })
  .meta({ ref: 'AdminCreateProductVariantInventoryKit' })

export type AdminCreateProductVariantInventoryKit = z.infer<
  typeof AdminCreateProductVariantInventoryKitSchema
>

export const AdminCreateProductVariantSchema = z
  .object({
    title: z.string().meta({ description: "The variant's title." }),
    sku: z.string().meta({ description: "The variant's SKU." }).exactOptional(),
    ean: z.string().meta({ description: "The variant's EAN." }).exactOptional(),
    upc: z.string().meta({ description: "The variant's UPC." }).exactOptional(),
    barcode: z.string().meta({ description: "The variant's barcode." }).exactOptional(),
    hs_code: z.string().meta({ description: "The variant's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The variant's MID code." }).exactOptional(),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether it's allowed to order this variant when it's out of stock." })
      .exactOptional(),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
      })
      .exactOptional(),
    variant_rank: z
      .number()
      .meta({
        description: 'The sorting order of the variant among other variants in the product.',
      })
      .exactOptional(),
    weight: z.number().meta({ description: "The variant's weight." }).exactOptional(),
    length: z.number().meta({ description: "The variant's length." }).exactOptional(),
    height: z.number().meta({ description: "The variant's height." }).exactOptional(),
    width: z.number().meta({ description: "The variant's width." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The variant's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The variant's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The variant's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    prices: z
      .array(AdminCreateProductVariantPriceSchema)
      .meta({ description: "The variant's prices." }),
    options: z
      .object({})
      .meta({
        description:
          "The variant's options, where the key is an option's name, and the value is the option's value.",
        examples: [{ Color: 'Black' }],
      })
      .exactOptional(),
    inventory_items: z
      .array(AdminCreateProductVariantInventoryKitSchema)
      .meta({ description: "The variant's inventory items to create." })
      .exactOptional(),
  })
  .meta({ description: "The product variant's details." })
  .meta({ ref: 'AdminCreateProductVariant' })

export type AdminCreateProductVariant = z.infer<typeof AdminCreateProductVariantSchema>

export const AdminCreateProductSchema = z
  .object({
    title: z.string().meta({ description: "The product's title." }),
    subtitle: z.string().meta({ description: "The product's subtitle." }).exactOptional(),
    description: z.string().meta({ description: "The product's description." }).exactOptional(),
    is_giftcard: z
      .boolean()
      .meta({ description: 'Whether the product is a gift card.' })
      .exactOptional(),
    discountable: z
      .boolean()
      .meta({ description: 'Whether the product is discountable.' })
      .exactOptional(),
    images: z
      .array(
        z
          .object({ url: z.string().meta({ description: "The image's URL." }) })
          .meta({ description: "A product's image details." }),
      )
      .meta({ description: "The product's images." })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: "The URL of the product's thumbnail." })
      .exactOptional(),
    handle: z.string().meta({ description: "The product's handle." }).exactOptional(),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." })
      .exactOptional(),
    type_id: z
      .string()
      .meta({ description: 'The ID of the type the product belongs to.' })
      .exactOptional(),
    collection_id: z
      .string()
      .meta({ description: 'The ID of the collection the product belongs to.' })
      .exactOptional(),
    categories: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The category's ID." }) })
          .meta({ description: "A category's details." }),
      )
      .meta({ description: 'The categories the product belongs to.' })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The tag's ID." }) })
          .meta({ description: "A tag's details." }),
      )
      .meta({ description: "The product's tags." })
      .exactOptional(),
    options: z
      .array(
        z
          .xor([
            AdminCreateProductOptionSchema,
            z
              .object({
                id: z.string().meta({ description: "The option's ID." }),
                value_ids: z
                  .array(z.string().meta({ description: "The value's ID." }))
                  .meta({
                    description:
                      'The IDs of the option values to associate with the product. This is useful to associate specific values from a global option.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Existing global options to associate with the product.' }),
          ])
          .meta({ description: "The product option's details." }),
      )
      .meta({ description: "The product's options." })
      .exactOptional(),
    variants: z
      .array(AdminCreateProductVariantSchema)
      .meta({ description: "The product's variants." })
      .exactOptional(),
    sales_channels: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The sales channel's ID." }) })
          .meta({ description: "A sales channel's details." }),
      )
      .meta({ description: 'The sales channels the product is available in.' })
      .exactOptional(),
    weight: z.number().meta({ description: "The product's weight." }).exactOptional(),
    length: z.number().meta({ description: "The product's length." }).exactOptional(),
    height: z.number().meta({ description: "The product's height." }).exactOptional(),
    width: z.number().meta({ description: "The product's width." }).exactOptional(),
    hs_code: z.string().meta({ description: "The product's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The product's MID code." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The product's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The product's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product in an external or third-party system.' })
      .exactOptional(),
    shipping_profile_id: z
      .string()
      .meta({ description: "The ID of the product's shipping profile." })
      .exactOptional(),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'AdminCreateProduct' })

export type AdminCreateProduct = z.infer<typeof AdminCreateProductSchema>

export const AdminUpdateProductVariantSchema = z
  .object({
    title: z.string().meta({ description: "The product variant's title." }).exactOptional(),
    sku: z.string().meta({ description: "The product variant's SKU." }).exactOptional(),
    ean: z.string().meta({ description: "The product variant's EAN." }).exactOptional(),
    upc: z.string().meta({ description: "The product variant's UPC." }).exactOptional(),
    barcode: z.string().meta({ description: "The product variant's barcode." }).exactOptional(),
    hs_code: z.string().meta({ description: "The product variant's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The product variant's MID code." }).exactOptional(),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether customers can order the variant even if it's not in stock." })
      .exactOptional(),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      })
      .exactOptional(),
    variant_rank: z
      .number()
      .meta({ description: "The product variant's rank among its siblings." })
      .exactOptional(),
    weight: z.number().meta({ description: "The product variant's weight." }).exactOptional(),
    length: z.number().meta({ description: "The product variant's length." }).exactOptional(),
    height: z.number().meta({ description: "The product variant's height." }).exactOptional(),
    width: z.number().meta({ description: "The product variant's width." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The product variant's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The product variant's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product variant's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    prices: z
      .array(AdminCreateProductVariantPriceSchema)
      .meta({ description: "The product variant's prices." })
      .exactOptional(),
    options: z.object({}).meta({ description: "The product variant's options." }).exactOptional(),
  })
  .meta({ description: 'The properties to update of a product variant.' })
  .meta({ ref: 'AdminUpdateProductVariant' })

export type AdminUpdateProductVariant = z.infer<typeof AdminUpdateProductVariantSchema>

export const AdminBatchUpdateProductSchema = z
  .object({
    title: z.string().meta({ description: "The product's title." }).exactOptional(),
    subtitle: z.string().meta({ description: "The product's subtitle." }).exactOptional(),
    description: z.string().meta({ description: "The product's description." }).exactOptional(),
    is_giftcard: z
      .boolean()
      .meta({ description: 'Whether the product is a gift card.' })
      .exactOptional(),
    discountable: z
      .boolean()
      .meta({ description: 'Whether discounts can be applied on the product.' })
      .exactOptional(),
    images: z
      .array(
        z
          .object({
            url: z.string().meta({ description: "The image's URL." }),
            id: z.string().meta({ description: "The image's ID." }).exactOptional(),
          })
          .meta({ description: "The image's details." }),
      )
      .meta({ description: "The product's images." })
      .exactOptional(),
    thumbnail: z.string().meta({ description: "The product's thumbnail URL." }).exactOptional(),
    handle: z.string().meta({ description: "The product's unique handle." }).exactOptional(),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." })
      .exactOptional(),
    type_id: z.string().meta({ description: "The ID of the product's type." }).exactOptional(),
    collection_id: z
      .string()
      .meta({ description: "The ID of the product's collection." })
      .exactOptional(),
    categories: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The category's ID." }) })
          .meta({ description: "The product's category." }),
      )
      .meta({ description: "The product's categories." })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The tag's ID." }) })
          .meta({ description: "The product's tag." }),
      )
      .meta({ description: "The product's tags." })
      .exactOptional(),
    variants: z
      .array(z.xor([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]))
      .meta({
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      })
      .exactOptional(),
    sales_channels: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The sales channel's ID." }) })
          .meta({ description: "The sales channel's details." }),
      )
      .meta({ description: 'The sales channels that the product is available in.' })
      .exactOptional(),
    weight: z.number().meta({ description: "The product's weight." }).exactOptional(),
    length: z.number().meta({ description: "The product's length." }).exactOptional(),
    height: z.number().meta({ description: "The product's height." }).exactOptional(),
    width: z.number().meta({ description: "The product's width." }).exactOptional(),
    hs_code: z.string().meta({ description: "The product's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The product's MID code." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The product's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The product's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product in an external or third-party system.' })
      .exactOptional(),
    id: z.string().meta({ description: "The product's ID." }),
    shipping_profile_id: z
      .string()
      .meta({ description: "The ID of the product's shipping profile." })
      .exactOptional(),
    option_ids: z
      .array(z.string().meta({ description: "The product option's ID." }))
      .meta({ description: "The ID of the product's options." })
      .exactOptional(),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'AdminBatchUpdateProduct' })

export type AdminBatchUpdateProduct = z.infer<typeof AdminBatchUpdateProductSchema>

export const AdminBatchProductRequestSchema = z
  .object({
    create: z
      .array(AdminCreateProductSchema)
      .meta({ description: 'The products to create.' })
      .exactOptional(),
    update: z
      .array(AdminBatchUpdateProductSchema)
      .meta({ description: 'The products to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: "A product's ID." }))
      .meta({ description: 'The products to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The products to create, update, or delete.' })
  .meta({ ref: 'AdminBatchProductRequest' })

export type AdminBatchProductRequest = z.infer<typeof AdminBatchProductRequestSchema>

export const AdminBatchProductResponseSchema = z
  .object({
    created: z.array(AdminProductSchema).meta({ description: 'The created products' }),
    updated: z.array(AdminProductSchema).meta({ description: 'The updated products.' }),
    deleted: z
      .object({
        ids: z
          .array(z.string().meta({ description: 'The ID of a deleted product.' }))
          .meta({ description: 'The IDs of deleted products.' }),
        object: z
          .string()
          .default('product')
          .meta({ description: 'The name of the deleted objects.' }),
        deleted: z.boolean().meta({ description: 'Whether the products were deleted.' }),
      })
      .meta({ description: "The deleted products' details." }),
  })
  .meta({ description: 'The details of the products created, updated, or deleted.' })
  .meta({ ref: 'AdminBatchProductResponse' })

export type AdminBatchProductResponse = z.infer<typeof AdminBatchProductResponseSchema>

export const AdminUpdateProductVariantPriceSchema = z
  .object({
    currency_code: z.string().meta({ description: "The price's currency code." }).exactOptional(),
    amount: z.number().meta({ description: "The price's amount." }).exactOptional(),
    min_quantity: z
      .number()
      .meta({
        description:
          'The minimum quantity that must be available in the cart for this price to apply.',
      })
      .exactOptional(),
    max_quantity: z
      .number()
      .meta({
        description:
          'The maximum quantity that must not be surpassed in the cart for this price to apply.',
      })
      .exactOptional(),
    rules: z
      .object({})
      .meta({ description: "The price's rules.", examples: [{ region_id: 'reg_123' }] })
      .exactOptional(),
    id: z.string().meta({ description: "The price's ID." }).exactOptional(),
  })
  .meta({ description: "The details of a variant's price." })
  .meta({ ref: 'AdminUpdateProductVariantPrice' })

export type AdminUpdateProductVariantPrice = z.infer<typeof AdminUpdateProductVariantPriceSchema>

export const AdminBatchUpdateProductVariantSchema = z
  .object({
    title: z.string().meta({ description: "The product variant's title." }).exactOptional(),
    sku: z.string().meta({ description: "The product variant's SKU." }).exactOptional(),
    ean: z.string().meta({ description: "The product variant's EAN." }).exactOptional(),
    upc: z.string().meta({ description: "The product variant's UPC." }).exactOptional(),
    barcode: z.string().meta({ description: "The product variant's barcode." }).exactOptional(),
    hs_code: z.string().meta({ description: "The product variant's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The product variant's MID code." }).exactOptional(),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether customers can order the variant even if it's not in stock." })
      .exactOptional(),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
      })
      .exactOptional(),
    variant_rank: z
      .number()
      .meta({ description: "The product variant's rank among its siblings." })
      .exactOptional(),
    weight: z.number().meta({ description: "The product variant's weight." }).exactOptional(),
    length: z.number().meta({ description: "The product variant's length." }).exactOptional(),
    height: z.number().meta({ description: "The product variant's height." }).exactOptional(),
    width: z.number().meta({ description: "The product variant's width." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The product variant's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The product variant's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product variant's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    prices: z
      .array(AdminUpdateProductVariantPriceSchema)
      .meta({ description: "The product variant's prices." })
      .exactOptional(),
    options: z.object({}).meta({ description: "The product variant's options." }).exactOptional(),
    id: z.string().meta({ description: "The update's ID." }),
    thumbnail: z.string().meta({ description: "The variant's thumbnail." }).exactOptional(),
  })
  .meta({ description: 'The properties to update of a product variant.' })
  .meta({ ref: 'AdminBatchUpdateProductVariant' })

export type AdminBatchUpdateProductVariant = z.infer<typeof AdminBatchUpdateProductVariantSchema>

export const AdminBatchProductVariantRequestSchema = z
  .object({
    create: z
      .array(AdminCreateProductVariantSchema)
      .meta({ description: 'The product variants to create.' })
      .exactOptional(),
    update: z
      .array(AdminBatchUpdateProductVariantSchema)
      .meta({ description: 'The product variants to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: "A product variant's ID." }))
      .meta({ description: 'The product variants to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The product variants to create, update, or delete.' })
  .meta({ ref: 'AdminBatchProductVariantRequest' })

export type AdminBatchProductVariantRequest = z.infer<typeof AdminBatchProductVariantRequestSchema>

export const AdminBatchProductVariantResponseSchema = z
  .object({
    created: z
      .array(AdminProductVariantSchema)
      .meta({ description: 'The created product variants.' }),
    updated: z
      .array(AdminProductVariantSchema)
      .meta({ description: 'The updated product variants.' }),
    deleted: z
      .object({
        ids: z
          .array(z.string().meta({ description: 'The ID of a deleted variant.' }))
          .meta({ description: 'The IDs of the deleted product variants.' }),
        object: z
          .string()
          .default('variant')
          .meta({ description: 'The name of the deleted objects.' }),
        deleted: z.boolean().meta({ description: 'Whether the product variants were deleted.' }),
      })
      .meta({ description: 'The details of the deleted product variants.' }),
  })
  .meta({ description: 'The details of the product variants created, updated, or deleted.' })
  .meta({ ref: 'AdminBatchProductVariantResponse' })

export type AdminBatchProductVariantResponse = z.infer<
  typeof AdminBatchProductVariantResponseSchema
>

export const AdminPropertyLabelSchema = z
  .object({
    id: z.string().meta({ description: "The property label's ID." }),
    entity: z.string().meta({ description: 'The entity the property label belongs to.' }),
    property: z.string().meta({ description: 'The property the label is associated with.' }),
    label: z.string().meta({ description: 'The label for the property.' }),
    description: z
      .string()
      .meta({ description: "The property label's description." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the property label was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the property label was last updated.' }),
  })
  .meta({ description: "The property label's details." })
  .meta({ ref: 'AdminPropertyLabel' })

export type AdminPropertyLabel = z.infer<typeof AdminPropertyLabelSchema>

export const AdminBatchPropertyLabelResponseSchema = z
  .object({
    created: z
      .array(AdminPropertyLabelSchema)
      .meta({ description: 'The created property labels.' }),
    updated: z
      .array(AdminPropertyLabelSchema)
      .meta({ description: 'The updated property labels.' }),
    deleted: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the deleted property label.' }),
            object: z.string().meta({ description: 'The type of the deleted object.' }),
            deleted: z
              .boolean()
              .meta({ description: 'Indicates if the property label was deleted.' }),
          })
          .meta({ description: 'Details of a deleted property label.' }),
      )
      .meta({ description: 'The deleted property labels.' }),
  })
  .meta({ description: 'The response of managing property labels.' })
  .meta({ ref: 'AdminBatchPropertyLabelResponse' })

export type AdminBatchPropertyLabelResponse = z.infer<typeof AdminBatchPropertyLabelResponseSchema>

export const AdminBatchPropertyLabelsSchema = z
  .object({
    create: z
      .array(
        z
          .object({
            entity: z
              .string()
              .meta({ description: 'The name of the entity the property label belongs to.' }),
            property: z.string().meta({ description: 'The property the label is for.' }),
            label: z.string().meta({ description: 'The label to use for the property.' }),
            description: z
              .string()
              .meta({ description: 'The description of the property label.' })
              .exactOptional(),
          })
          .meta({ description: 'The details of a property label to create.' }),
      )
      .meta({ description: 'The property labels to create.' })
      .exactOptional(),
    update: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the property label to update.' }),
            label: z
              .string()
              .meta({ description: 'The updated label of the property label.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The updated description of the property label.' })
              .exactOptional(),
          })
          .meta({ description: 'The details of a property label to update.' }),
      )
      .meta({ description: 'The property labels to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: 'The ID of the property label to delete.' }))
      .meta({ description: 'The property labels to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The property labels to manage.' })
  .meta({ ref: 'AdminBatchPropertyLabels' })

export type AdminBatchPropertyLabels = z.infer<typeof AdminBatchPropertyLabelsSchema>

export const AdminCreateTranslationSettingsSchema = z
  .object({
    entity_type: z
      .string()
      .meta({
        description: 'The entity type to create the translation settings for.',
        examples: ['product'],
      }),
    fields: z
      .array(
        z
          .string()
          .meta({ description: 'A field to support translations for.', examples: ['title'] }),
      )
      .meta({ description: 'The fields to support translations for.' }),
    is_active: z
      .boolean()
      .meta({ description: 'Whether translations are active for the given entity type.' })
      .exactOptional(),
  })
  .meta({ description: 'The translation settings to create.' })
  .meta({ ref: 'AdminCreateTranslationSettings' })

export type AdminCreateTranslationSettings = z.infer<typeof AdminCreateTranslationSettingsSchema>

export const AdminUpdateTranslationSettingsSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the translation settings to update.' }),
    entity_type: z
      .string()
      .meta({ description: 'The entity type to update the translation settings for.' })
      .exactOptional(),
    fields: z
      .array(z.string().meta({ description: 'A field to update translations for.' }))
      .meta({ description: 'The fields to update translations for.' })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'Whether translations are active for the given entity type.' })
      .exactOptional(),
  })
  .meta({ description: 'The translation settings to update.' })
  .meta({ ref: 'AdminUpdateTranslationSettings' })

export type AdminUpdateTranslationSettings = z.infer<typeof AdminUpdateTranslationSettingsSchema>

export const AdminBatchTranslationSettingsSchema = z
  .object({
    create: z
      .array(AdminCreateTranslationSettingsSchema)
      .meta({ description: 'The translation settings to create.' })
      .exactOptional(),
    update: z
      .array(AdminUpdateTranslationSettingsSchema)
      .meta({ description: 'The translation settings to update.' })
      .exactOptional(),
    delete: z
      .array(z.string().meta({ description: 'The IDs of the translation settings to delete.' }))
      .meta({ description: 'The translation settings to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The translation settings to create, update, or delete in batch.' })
  .meta({ ref: 'AdminBatchTranslationSettings' })

export type AdminBatchTranslationSettings = z.infer<typeof AdminBatchTranslationSettingsSchema>

export const AdminTranslationSettingsSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the translation settings.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the translation settings was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the translation settings was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the translation settings was deleted.' }),
    entity_type: z
      .string()
      .meta({
        description: 'The entity type the translation settings are for.',
        examples: ['product'],
      }),
    fields: z
      .array(z.string().meta({ description: 'A field supported for translations.' }))
      .meta({ description: 'The fields supported for translations.' }),
    is_active: z
      .boolean()
      .meta({ description: 'Whether translations are active for the given entity type.' }),
  })
  .meta({ description: 'The translation settings details.' })
  .meta({ ref: 'AdminTranslationSettings' })

export type AdminTranslationSettings = z.infer<typeof AdminTranslationSettingsSchema>

export const AdminBatchTranslationSettingsResponseSchema = z
  .object({
    created: z
      .array(AdminTranslationSettingsSchema)
      .meta({ description: 'The created translation settings.' }),
    updated: z
      .array(AdminTranslationSettingsSchema)
      .meta({ description: 'The updated translation settings.' }),
    deleted: z
      .object({
        ids: z
          .array(z.string().meta({ description: 'The ID of a deleted translation settings.' }))
          .meta({ description: 'The IDs of the deleted translation settings.' }),
        object: z.string().meta({ description: 'The type of object deleted.' }),
        deleted: z.boolean().meta({ description: 'Whether the deletion was successful.' }),
      })
      .meta({ description: 'The deletion result.' }),
  })
  .meta({ description: 'The result of managing the translation settings in batch.' })
  .meta({ ref: 'AdminBatchTranslationSettingsResponse' })

export type AdminBatchTranslationSettingsResponse = z.infer<
  typeof AdminBatchTranslationSettingsResponseSchema
>

export const AdminBatchUpdateVariantInventoryItemSchema = z
  .object({
    required_quantity: z
      .number()
      .meta({
        description:
          'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      }),
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item the variant is associated with.' }),
    variant_id: z.string().meta({ description: 'The ID of the variant.' }),
  })
  .meta({ description: "Update a product variant's association with an inventory item." })
  .meta({ ref: 'AdminBatchUpdateVariantInventoryItem' })

export type AdminBatchUpdateVariantInventoryItem = z.infer<
  typeof AdminBatchUpdateVariantInventoryItemSchema
>

export const AdminBatchVariantImagesRequestSchema = z
  .object({
    add: z
      .array(z.string().meta({ description: 'The ID of the image to add.' }))
      .meta({ description: 'The IDs of product images to add to the variant.' })
      .exactOptional(),
    remove: z
      .array(z.string().meta({ description: 'The ID of the image to remove.' }))
      .meta({ description: 'The IDs of product images to remove from the variant.' })
      .exactOptional(),
  })
  .meta({
    description: 'Details of the associations between images and a product variant to manage.',
  })
  .meta({ ref: 'AdminBatchVariantImagesRequest' })

export type AdminBatchVariantImagesRequest = z.infer<typeof AdminBatchVariantImagesRequestSchema>

export const AdminBatchVariantImagesResponseSchema = z
  .object({
    added: z
      .array(z.string().meta({ description: 'The ID of the image added.' }))
      .meta({ description: 'The IDs of product images added to the variant.' }),
    removed: z
      .array(z.string().meta({ description: 'The ID of the image removed.' }))
      .meta({ description: 'The IDs of product images removed from the variant.' }),
  })
  .meta({
    description: 'Result of managing the associations between images and a product variant.',
  })
  .meta({ ref: 'AdminBatchVariantImagesResponse' })

export type AdminBatchVariantImagesResponse = z.infer<typeof AdminBatchVariantImagesResponseSchema>

export const AdminBatchVariantInventoryItemsSchema = z
  .object({
    create: z
      .array(AdminBatchCreateVariantInventoryItemSchema)
      .meta({
        description: 'The associations to create between product variants and inventory items.',
      })
      .exactOptional(),
    update: z
      .array(AdminBatchUpdateVariantInventoryItemSchema)
      .meta({
        description: 'The product variants to update their association with inventory items.',
      })
      .exactOptional(),
    delete: z
      .array(AdminBatchDeleteVariantInventoryItemSchema)
      .meta({
        description: 'The product variants to delete their association with inventory items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The product variant inventories to manage.' })
  .meta({ ref: 'AdminBatchVariantInventoryItems' })

export type AdminBatchVariantInventoryItems = z.infer<typeof AdminBatchVariantInventoryItemsSchema>

export const AdminCampaignSchema = z
  .object({
    id: z.string().meta({ description: "The campaign's ID." }),
    name: z.string().meta({ description: "The campaign's name." }),
    description: z.string().meta({ description: "The campaign's description." }),
    currency: z.string().meta({ description: "The campaign's currency." }),
    campaign_identifier: z.string().meta({ description: "The campaign's identifier." }),
    starts_at: z.string().meta({ description: 'The date and time that the campaign starts.' }),
    ends_at: z.string().meta({ description: 'The date and time that the campaign ends.' }),
    budget: z
      .object({
        id: z.string().meta({ description: "The budget's ID." }),
        type: z
          .enum(['spend', 'usage'])
          .meta({
            description:
              "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
          }),
        currency_code: z.string().meta({ description: "The budget's currency code." }),
        limit: z.number().meta({ description: "The budget's limit." }),
        used: z
          .number()
          .meta({
            description:
              "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
          }),
        attribute: z
          .string()
          .meta({
            description: 'The cart attribute to limit the budget by.',
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/promotion/campaign#attribute-based-budgets',
            },
          }),
      })
      .meta({ description: "The campaign's budget." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the campaign was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the campaign was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the campaign was deleted.' }),
  })
  .meta({ description: "The campaign's details." })
  .meta({ ref: 'AdminCampaign' })

export type AdminCampaign = z.infer<typeof AdminCampaignSchema>

export const AdminCampaignResponseSchema = z
  .object({ campaign: AdminCampaignSchema })
  .meta({ description: "The campaign's details." })
  .meta({ ref: 'AdminCampaignResponse' })

export type AdminCampaignResponse = z.infer<typeof AdminCampaignResponseSchema>

export const AdminCapturePaymentSchema = z
  .object({ amount: z.number().meta({ description: 'The amount to capture.' }).exactOptional() })
  .meta({ description: "The payment's details." })
  .meta({ ref: 'AdminCapturePayment' })

export type AdminCapturePayment = z.infer<typeof AdminCapturePaymentSchema>

export const BaseClaimItemSchema = z
  .object({
    id: z.string().meta({ description: "The claim item's ID." }),
    claim_id: z.string().meta({ description: 'The ID of the claim this item belongs to.' }),
    order_id: z.string().meta({ description: 'The ID of the order this item belongs to.' }),
    item_id: z.string().meta({ description: 'The ID of the item in the order.' }),
    quantity: z.number().meta({ description: 'The quantity claimed.' }),
    reason: z
      .enum(['missing_item', 'wrong_item', 'production_failure', 'other'])
      .meta({ description: "The claim's reason." }),
    raw_quantity: z
      .object({
        value: z.xor([
          z.string().meta({ description: "The raw quantity's value." }),
          z.number().meta({ description: "The raw quantity's value." }),
        ]),
      })
      .meta({ description: 'The quantity claimed.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was updated.' })
      .exactOptional(),
    item: AdminOrderLineItemSchema.exactOptional(),
  })
  .meta({ description: "The claim item's details." })
  .meta({ ref: 'BaseClaimItem' })

export type BaseClaimItem = z.infer<typeof BaseClaimItemSchema>

export const AdminReturnItemSchema = z
  .object({
    id: z.string().meta({ description: "The return item's ID." }),
    quantity: z.number().meta({ description: "The return item's quantity." }),
    received_quantity: z
      .number()
      .meta({
        description:
          'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
      }),
    damaged_quantity: z
      .number()
      .meta({
        description:
          "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
      }),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the return reason associated with the item.' })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'A note about why the item was returned.' })
      .exactOptional(),
    item_id: z.string().meta({ description: 'The ID of the associated order item.' }),
    return_id: z
      .string()
      .meta({ description: 'The ID of the return this return item belongs to.' }),
    metadata: z
      .object({})
      .meta({
        description: "The return item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The return item's details." })
  .meta({ ref: 'AdminReturnItem' })

export type AdminReturnItem = z.infer<typeof AdminReturnItemSchema>

export const AdminReturnSchema = z
  .object({
    id: z.string().meta({ description: "The return's ID." }),
    status: z
      .enum(['canceled', 'requested', 'received', 'partially_received'])
      .meta({ description: "The return's status." })
      .exactOptional(),
    refund_amount: z
      .number()
      .meta({ description: 'The amount refunded by this return.' })
      .exactOptional(),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    items: z.array(AdminReturnItemSchema).meta({ description: "The return's items." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was created.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was canceled.' }),
    exchange_id: z.string().meta({ description: "The return's exchange id." }).exactOptional(),
    location_id: z.string().meta({ description: "The return's location id." }).exactOptional(),
    claim_id: z.string().meta({ description: "The return's claim id." }).exactOptional(),
    order_version: z.number().meta({ description: "The return's order version." }),
    display_id: z.number().meta({ description: "The return's display id." }),
    no_notification: z
      .boolean()
      .meta({
        description:
          "Whether the customer should receive notifications about the return's updates.",
      })
      .exactOptional(),
    received_at: z.string().meta({ description: 'The date the return was received.' }),
    created_by: z.string().meta({ description: 'The ID of the user that created the return.' }),
    requested_at: z.string().meta({ description: 'The date the return was requested.' }),
  })
  .meta({ description: "The return's details." })
  .meta({ ref: 'AdminReturn' })

export type AdminReturn = z.infer<typeof AdminReturnSchema>

export const AdminClaimSchema = z
  .object({
    id: z.string().meta({ description: "The claim's ID." }),
    order_id: z.string().meta({ description: 'The ID of the order associated with the claim.' }),
    claim_items: z
      .array(BaseClaimItemSchema)
      .meta({ description: 'The order items targetted by the claim.' }),
    additional_items: z
      .array(BaseClaimItemSchema)
      .meta({ description: 'The outbound or new items of the claim.' }),
    return: AdminReturnSchema,
    return_id: z.string().meta({ description: 'The ID of the associated return.' }).exactOptional(),
    no_notification: z
      .boolean()
      .meta({ description: 'Whether the customer should be notified about changes in the claim.' })
      .exactOptional(),
    refund_amount: z.number().meta({ description: 'The amount to be refunded.' }).exactOptional(),
    display_id: z.number().meta({ description: "The claim's display ID." }),
    shipping_methods: z
      .array(AdminOrderShippingMethodSchema)
      .meta({ description: "The claim's shipping methods." })
      .exactOptional(),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({
        description: "The claim's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The claim's creation date." }),
    updated_at: z.iso.datetime({ offset: true }).meta({ description: "The claim's update date." }),
    order: AdminOrderSchema,
    type: z.enum(['replace', 'refund']).meta({ description: "The claim's type." }),
    order_version: z
      .string()
      .meta({ description: 'The version of the order when the claim is applied.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the claim.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was canceled.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was deleted.' })
      .exactOptional(),
  })
  .meta({ description: "The claim's details." })
  .meta({ ref: 'AdminClaim' })

export type AdminClaim = z.infer<typeof AdminClaimSchema>

export const AdminClaimAddOutboundShippingSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({ description: 'Set a custom price for the shipping method.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note only viewed by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the shipping method used to ship outbound items.' })
  .meta({ ref: 'AdminClaimAddOutboundShipping' })

export type AdminClaimAddOutboundShipping = z.infer<typeof AdminClaimAddOutboundShippingSchema>

export const AdminClaimDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The claim's ID." }),
    object: z.string().default('claim').meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the claim was deleted.' }),
  })
  .meta({ description: 'The details of the deleted claim.' })
  .meta({ ref: 'AdminClaimDeleteResponse' })

export type AdminClaimDeleteResponse = z.infer<typeof AdminClaimDeleteResponseSchema>

export const AdminClaimListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    claims: z.array(AdminClaimSchema).meta({ description: 'The list of claims.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of claims.' })
  .meta({ ref: 'AdminClaimListResponse' })

export type AdminClaimListResponse = z.infer<typeof AdminClaimListResponseSchema>

export const OrderAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer the address belongs to.' })
      .exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: "The address's details." })
  .meta({ ref: 'OrderAddress' })

export type OrderAddress = z.infer<typeof OrderAddressSchema>

export const OrderLineItemTaxLineSchema = z
  .object({
    item: z.object({}),
    item_id: z
      .string()
      .meta({ description: 'The ID of the line item that the tax line belongs to.' }),
    total: z.number().meta({ description: "The item's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The rate to charge.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider used to calculate the tax lines.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
    data: z.object({}).meta({ description: "The tax line's data." }).exactOptional(),
    metadata: z
      .object({})
      .meta({ description: "The tax line's metadata, can hold custom key-value pairs." })
      .exactOptional(),
  })
  .meta({ description: "The line item tax line's details." })
  .meta({ ref: 'OrderLineItemTaxLine' })

export type OrderLineItemTaxLine = z.infer<typeof OrderLineItemTaxLineSchema>

export const OrderLineItemAdjustmentSchema = z
  .object({
    item: z.object({}),
    item_id: z.string().meta({ description: 'The ID of the item this adjustment is for.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: 'The ID of the promotion applied by this adjustment.' })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
    version: z.number().meta({ description: "The adjustment's version." }),
  })
  .meta({ description: "The line item adjustment's details." })
  .meta({ ref: 'OrderLineItemAdjustment' })

export type OrderLineItemAdjustment = z.infer<typeof OrderLineItemAdjustmentSchema>

export const OrderItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    item_id: z.string().meta({ description: 'The ID of the associated line item.' }),
    item: z.object({}),
    quantity: z.number().meta({ description: "The item's quantity." }),
    fulfilled_quantity: z.number().meta({ description: "The item's fulfilled quantity." }),
    delivered_quantity: z.number().meta({ description: "The item's delivered quantity." }),
    shipped_quantity: z.number().meta({ description: "The item's shipped quantity." }),
    return_requested_quantity: z
      .number()
      .meta({ description: "The item's quantity that's requested to be returned." }),
    return_received_quantity: z
      .number()
      .meta({ description: "The item's quantity that's received through a return." }),
    return_dismissed_quantity: z
      .number()
      .meta({
        description: "The item's quantity that's returned but dismissed because it's damaged.",
      }),
    written_off_quantity: z
      .number()
      .meta({ description: "The item's quantity that's removed due to an order change." }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
  })
  .meta({ description: "The order item's detail." })
  .meta({ ref: 'OrderItem' })

export type OrderItem = z.infer<typeof OrderItemSchema>

export const OrderLineItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    subtitle: z.string().meta({ description: "The item's subtitle." }).exactOptional(),
    thumbnail: z.string().meta({ description: "The item's thumbnail URL." }).exactOptional(),
    variant_id: z
      .string()
      .meta({ description: 'The ID of the associated variant.' })
      .exactOptional(),
    product_id: z
      .string()
      .meta({ description: 'The ID of the associated product.' })
      .exactOptional(),
    product_title: z.string().meta({ description: "The item's product title." }).exactOptional(),
    product_description: z
      .string()
      .meta({ description: "The item's product description." })
      .exactOptional(),
    product_subtitle: z
      .string()
      .meta({ description: "The item's product subtitle." })
      .exactOptional(),
    product_type: z
      .string()
      .meta({ description: "The ID of the associated product's type." })
      .exactOptional(),
    product_collection: z
      .string()
      .meta({ description: "The ID of the associated product's collection." })
      .exactOptional(),
    product_handle: z.string().meta({ description: "The item's product handle." }).exactOptional(),
    variant_sku: z.string().meta({ description: "The item's variant SKU." }).exactOptional(),
    variant_barcode: z
      .string()
      .meta({ description: "The item's variant barcode." })
      .exactOptional(),
    variant_title: z.string().meta({ description: "The item's variant title." }).exactOptional(),
    variant_option_values: z
      .object({})
      .meta({
        description: "The associated variant's values for the associated product's options.",
        examples: [{ Color: 'Red' }],
      })
      .exactOptional(),
    requires_shipping: z.boolean().meta({ description: 'Whether the item requires shipping.' }),
    is_discountable: z.boolean().meta({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: z.boolean().meta({ description: "Whether the item's price includes taxes." }),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's price for a single quantity." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    tax_lines: z
      .array(OrderLineItemTaxLineSchema)
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(OrderLineItemAdjustmentSchema)
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    detail: OrderItemSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    original_total: z
      .number()
      .meta({ description: "The item's total including taxes and promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item excluding promotions.' }),
    item_total: z
      .number()
      .meta({
        description: "The item's total for a single quantity, including taxes and promotions.",
      }),
    item_subtotal: z
      .number()
      .meta({
        description:
          "The item's total for a single quantity, excluding taxes and including promotions.",
      }),
    item_tax_total: z
      .number()
      .meta({
        description: 'The total taxes of a single quantity of the item, including promotions.',
      }),
    total: z.number().meta({ description: "The item's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    discount_total: z.number().meta({ description: "The item's discount total." }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The total taxes on the discounted amount.' }),
    refundable_total: z
      .number()
      .meta({ description: 'The total amount of the item that can be refunded.' }),
    refundable_total_per_unit: z
      .number()
      .meta({
        description: 'The total amount that can be refunded of a single quantity of the item.',
      }),
    product_type_id: z
      .string()
      .meta({ description: "The ID of the associated product's type." })
      .exactOptional(),
    is_giftcard: z.boolean().meta({ description: 'Whether the item is a gift card.' }),
    line_item_metadata: z
      .object({})
      .meta({ description: "Custom key-value pairs on the order's line items." })
      .exactOptional(),
    is_custom_price: z
      .boolean()
      .meta({ description: "Indicates whether the line item's unit price is a custom price." }),
  })
  .meta({ description: "The order line item's details." })
  .meta({ ref: 'OrderLineItem' })

export type OrderLineItem = z.infer<typeof OrderLineItemSchema>

export const OrderShippingMethodTaxLineSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method that this tax line is for.' }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The rate to charge.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider used to calculate taxes.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
    data: z.object({}).meta({ description: "The tax line's data." }).exactOptional(),
    metadata: z
      .object({})
      .meta({ description: "The tax line's metadata. Can hold custom key-value pairs." })
      .exactOptional(),
  })
  .meta({ description: "The shipping method tax line's details." })
  .meta({ ref: 'OrderShippingMethodTaxLine' })

export type OrderShippingMethodTaxLine = z.infer<typeof OrderShippingMethodTaxLineSchema>

export const OrderShippingMethodAdjustmentSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method this adjustment is for.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: 'The ID of the promotion this adjustment applies.' })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
    version: z.number().meta({ description: "The adjustment's version." }),
  })
  .meta({ description: "The shipping method adjustment's details." })
  .meta({ ref: 'OrderShippingMethodAdjustment' })

export type OrderShippingMethodAdjustment = z.infer<typeof OrderShippingMethodAdjustmentSchema>

export const OrderShippingMethodSchema = z
  .object({
    id: z.string().meta({ description: "The shipping method's ID." }),
    order_id: z
      .string()
      .meta({ description: 'The ID of the order that the shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount includes taxes." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/concepts#data-property',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    tax_lines: z
      .array(OrderShippingMethodTaxLineSchema)
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(OrderShippingMethodAdjustmentSchema)
      .meta({ description: "The shipping method's adjustments." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
    original_total: z
      .number()
      .meta({ description: "The shipping method's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({
        description: "The shipping method's subtotal excluding taxes, including promotions.",
      }),
    original_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the shipping method excluding promotions.' }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: 'The total taxes of the shipping method, including promotions.' }),
    discount_total: z.number().meta({ description: "The shipping method's discount total." }),
    discount_tax_total: z.number().meta({ description: 'The total taxes of the discount amount.' }),
    is_custom_amount: z
      .boolean()
      .meta({ description: 'Whether the shipping method price is custom amount or not.' }),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'OrderShippingMethod' })

export type OrderShippingMethod = z.infer<typeof OrderShippingMethodSchema>

export const OrderTransactionSchema = z
  .object({
    id: z.string().meta({ description: "The transaction's ID." }),
    order_id: z.string().meta({ description: 'The ID of the order this transaction belongs to.' }),
    amount: z.number().meta({ description: "The transaction's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The transaction's currency code.", examples: ['usd'] }),
    reference: z
      .enum(['capture', 'refund'])
      .meta({
        description:
          'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
      }),
    reference_id: z
      .string()
      .meta({ description: 'The ID of the referenced record in the referenced table.' }),
    metadata: z
      .object({})
      .meta({
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the transaction was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the transaction was updated.' }),
    order: z.object({}),
    version: z.number().meta({ description: 'The order version that the transaction belongs to.' }),
  })
  .meta({ description: "The transaction's details." })
  .meta({ ref: 'OrderTransaction' })

export type OrderTransaction = z.infer<typeof OrderTransactionSchema>

export const OrderSchema = z
  .object({
    id: z.string().meta({ description: "The order's ID." }),
    version: z.number().meta({ description: "The order's version." }),
    order_change: z.object({}).exactOptional(),
    status: z
      .enum(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'])
      .meta({ description: "The order's status." }),
    region_id: z
      .string()
      .meta({ description: 'The ID of the region the order belongs to.' })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that placed the order.' })
      .exactOptional(),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel the order was placed in.' })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the customer that placed the order.' })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The order's currency code.", examples: ['usd'] }),
    shipping_address: OrderAddressSchema.exactOptional(),
    billing_address: OrderAddressSchema.exactOptional(),
    items: z.array(OrderLineItemSchema).meta({ description: "The order's items." }).exactOptional(),
    shipping_methods: z
      .array(OrderShippingMethodSchema)
      .meta({ description: "The order's shipping methods." })
      .exactOptional(),
    transactions: z
      .array(OrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    summary: z
      .object({
        pending_difference: z
          .number()
          .meta({ description: 'The remaining amount to be paid or refunded.' }),
        current_order_total: z.number().meta({ description: "The order's current total." }),
        original_order_total: z
          .number()
          .meta({ description: "The order's total before any changes." }),
        transaction_total: z
          .number()
          .meta({
            description: 'The total of the transactions (payments and refunds) made on the order.',
          }),
        paid_total: z.number().meta({ description: 'The total paid amount.' }),
        refunded_total: z.number().meta({ description: 'The total refunded amount.' }),
        credit_line_total: z.number().meta({ description: 'The total credit line amount.' }),
        accounting_total: z
          .number()
          .meta({ description: 'The total amount for accounting purposes.' }),
        raw_pending_difference: z
          .object({})
          .meta({ description: "The summary's raw pending difference." }),
        raw_current_order_total: z
          .object({})
          .meta({ description: "The summary's raw current order total." }),
        raw_original_order_total: z
          .object({})
          .meta({ description: "The summary's raw original order total." }),
        raw_transaction_total: z
          .object({})
          .meta({ description: "The summary's raw transaction total." }),
        raw_paid_total: z.object({}).meta({ description: "The summary's raw paid total." }),
        raw_refunded_total: z.object({}).meta({ description: "The summary's raw refunded total." }),
        raw_credit_line_total: z
          .object({})
          .meta({ description: "The summary's raw credit line total." }),
        raw_accounting_total: z
          .object({})
          .meta({ description: "The summary's raw accounting total." }),
      })
      .meta({ description: "The order's summary." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was canceled.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({ description: "The order items' total including taxes, excluding promotions." }),
    original_item_subtotal: z
      .number()
      .meta({ description: "The order items' total excluding taxes, including promotions." }),
    original_item_tax_total: z
      .number()
      .meta({ description: 'The taxes total for order items, excluding promotions.' }),
    item_total: z
      .number()
      .meta({ description: "The order items' total including taxes and promotions." }),
    item_subtotal: z
      .number()
      .meta({ description: "The order items' total excluding taxes, including promotions." }),
    item_tax_total: z
      .number()
      .meta({ description: 'The tax total of the order items including promotions.' }),
    original_total: z
      .number()
      .meta({ description: "The order's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: 'The tax total of the order excluding promotions.' }),
    total: z.number().meta({ description: "The order's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The order's subtotal excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: 'The tax total of the order including promotions.' }),
    discount_subtotal: z.number().meta({ description: 'The total discount excluding taxes.' }),
    discount_total: z.number().meta({ description: 'The total discount including taxes.' }),
    discount_tax_total: z.number().meta({ description: 'The tax total applied on the discount.' }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z.number().meta({ description: "The order's gift card tax total." }),
    shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes and promotions." }),
    shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The total taxes of the order's shipping including taxes." }),
    original_shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes, excluding promotions." }),
    original_shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    original_shipping_tax_total: z
      .number()
      .meta({ description: "The total taxes of the order's shipping excluding promotions." }),
    display_id: z.number().meta({ description: "The order's display ID." }),
    credit_lines: z
      .array(OrderCreditLineSchema)
      .meta({
        description:
          "The order's credit lines, useful to add additional payment amounts for an order.",
      })
      .exactOptional(),
    is_draft_order: z
      .boolean()
      .meta({ description: 'Whether the order is a draft order.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was deleted.' })
      .exactOptional(),
    credit_line_total: z.number().meta({ description: "The order's credit line total." }),
    item_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's items." }),
    shipping_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's shipping." }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        examples: ['en-US'],
      })
      .exactOptional(),
  })
  .meta({ description: "The order change's order." })
  .meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const AdminClaimOrderResponseSchema = z
  .object({ order: OrderSchema, claim: AdminClaimSchema })
  .meta({ description: "The created claim's details." })
  .meta({ ref: 'AdminClaimOrderResponse' })

export type AdminClaimOrderResponse = z.infer<typeof AdminClaimOrderResponseSchema>

export const BaseExchangeItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    exchange_id: z.string().meta({ description: 'The ID of the exchange this item belongs to.' }),
    order_id: z.string().meta({ description: 'The ID of the order this item belongs to.' }),
    item_id: z.string().meta({ description: 'The ID of the item in the order.' }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    item: AdminOrderLineItemSchema.exactOptional(),
  })
  .meta({ description: "The item's details." })
  .meta({ ref: 'BaseExchangeItem' })

export type BaseExchangeItem = z.infer<typeof BaseExchangeItemSchema>

export const BaseOrderShippingMethodSchema = z
  .object({
    id: z.string().meta({ description: "The shipping method's ID." }),
    order_id: z
      .string()
      .meta({ description: 'The ID of the order the shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount includes applied taxes." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' }),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    tax_lines: z
      .array(BaseOrderShippingMethodTaxLineSchema)
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseOrderShippingMethodAdjustmentSchema)
      .meta({ description: "The shipping method's adjustments." })
      .exactOptional(),
    original_total: z
      .number()
      .meta({ description: "The shipping method's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The shipping method's total taxes excluding promotions." }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: "The shipping method's tax total including promotions." }),
    discount_total: z
      .number()
      .meta({ description: 'The total discounts applied on the shipping method.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The taxes applied on the discount amount.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
    detail: BaseOrderShippingDetailSchema.exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'BaseOrderShippingMethod' })

export type BaseOrderShippingMethod = z.infer<typeof BaseOrderShippingMethodSchema>

export const BasePaymentProviderSchema = z
  .object({ id: z.string().meta({ description: "The payment provider's ID." }) })
  .meta({ description: "The payment provider's details." })
  .meta({ ref: 'BasePaymentProvider' })

export type BasePaymentProvider = z.infer<typeof BasePaymentProviderSchema>

export const BasePaymentSessionSchema = z
  .object({
    id: z.string().meta({ description: "The payment session's ID." }),
    amount: z.number().meta({ description: "The payment session's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The payment session's currency code.", examples: ['usd'] }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the payment provider processing this session.' }),
    data: z
      .object({})
      .meta({
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    context: z
      .object({})
      .meta({
        description: "The context around the payment, such as the customer's details.",
        examples: [{ customer: { id: 'cus_123' } }],
      })
      .exactOptional(),
    status: z
      .enum(['error', 'authorized', 'canceled', 'captured', 'pending', 'requires_more'])
      .meta({ description: "The payment session's status." }),
    authorized_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment session was authorized.' })
      .exactOptional(),
    payment_collection: z.object({}).exactOptional(),
    payment: BasePaymentSchema.exactOptional(),
  })
  .meta({ description: "The payment session's details." })
  .meta({ ref: 'BasePaymentSession' })

export type BasePaymentSession = z.infer<typeof BasePaymentSessionSchema>

export const BasePaymentCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The payment collection's ID." }),
    currency_code: z.string().meta({ description: "The payment collection's currency code." }),
    amount: z.number().meta({ description: 'The total amount to be paid.' }),
    authorized_amount: z
      .number()
      .meta({ description: "The total authorized amount of the collection's payments." })
      .exactOptional(),
    captured_amount: z
      .number()
      .meta({ description: "The total captured amount of the collection's payments." })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: "The total refunded amount of the collection's payments." })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was completed.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was updated.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The payment collection's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    status: z
      .enum([
        'canceled',
        'not_paid',
        'awaiting',
        'authorized',
        'partially_authorized',
        'completed',
        'failed',
      ])
      .meta({ description: "The payment collection's status." }),
    payment_providers: z
      .array(BasePaymentProviderSchema)
      .meta({
        description: "The payment provider used to process the collection's payments and sessions.",
      }),
    payment_sessions: z
      .array(BasePaymentSessionSchema)
      .meta({ description: "The payment collection's payment sessions." })
      .exactOptional(),
    payments: z
      .array(BasePaymentSchema)
      .meta({ description: "The payment collection's payments." })
      .exactOptional(),
  })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'BasePaymentCollection' })

export type BasePaymentCollection = z.infer<typeof BasePaymentCollectionSchema>

export const BaseOrderFulfillmentSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment's ID." }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the items are fulfilled from.' }),
    packed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were packed.' }),
    shipped_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were shipped.' }),
    delivered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were delivered.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were canceled.' }),
    data: z
      .object({})
      .meta({
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider used to handle the fulfillment.' }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    metadata: z
      .object({})
      .meta({
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was updated.' }),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the fulfillment requires shipping.' }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: z
      .string()
      .meta({ description: 'The ID of the user that marked the fulfillment as shipped.' }),
  })
  .meta({ description: "The fulfillment's details." })
  .meta({ ref: 'BaseOrderFulfillment' })

export type BaseOrderFulfillment = z.infer<typeof BaseOrderFulfillmentSchema>

export const BaseOrderAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer this address belongs to.' })
      .exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: 'An order address.' })
  .meta({ ref: 'BaseOrderAddress' })

export type BaseOrderAddress = z.infer<typeof BaseOrderAddressSchema>

export const BaseProductVariantSchema = z
  .object({
    id: z.string().meta({ description: "The variant's ID." }),
    title: z.string().meta({ description: "The variant's title." }),
    sku: z.string().meta({ description: "The variant's SKU." }),
    barcode: z.string().meta({ description: "The variant's barcode." }),
    ean: z.string().meta({ description: "The variant's EAN code." }),
    upc: z.string().meta({ description: "The variant's UPC." }),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether the variant can be ordered even if it's out of stock." }),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
      }),
    inventory_quantity: z
      .number()
      .meta({
        description:
          "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
      })
      .exactOptional(),
    hs_code: z.string().meta({ description: "The variant's HS code." }),
    origin_country: z.string().meta({ description: "The variant's origin country." }),
    mid_code: z.string().meta({ description: "The variant's MID code." }),
    material: z.string().meta({ description: "The variant's material." }),
    weight: z.number().meta({ description: "The variant's weight." }),
    length: z.number().meta({ description: "The variant's length." }),
    height: z.number().meta({ description: "The variant's height." }),
    width: z.number().meta({ description: "The variant's width." }),
    variant_rank: z
      .number()
      .meta({ description: "The variant's rank among its sibling variants." })
      .exactOptional(),
    options: z
      .array(BaseProductOptionValueSchema)
      .meta({ description: "The variant's option values." }),
    product: BaseProductSchema.exactOptional(),
    product_id: z
      .string()
      .meta({ description: 'The ID of the product that the variant belongs to.' })
      .exactOptional(),
    calculated_price: BaseCalculatedPriceSetSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was deleted.' }),
    metadata: z
      .object({})
      .meta({
        description: "The variant's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    thumbnail: z.string().meta({ description: "The variant's thumbnail." }),
    images: z
      .array(BaseProductImageSchema)
      .meta({ description: "The variant's images." })
      .exactOptional(),
  })
  .meta({ description: "The product variant's details." })
  .meta({ ref: 'BaseProductVariant' })

export type BaseProductVariant = z.infer<typeof BaseProductVariantSchema>

export const BaseOrderItemDetailSchema = z
  .object({
    id: z.string().meta({ description: "the detail's ID." }),
    item_id: z.string().meta({ description: 'the ID of the associated line item.' }),
    item: z.object({}),
    quantity: z.number().meta({ description: "The item's quantity." }),
    fulfilled_quantity: z.number().meta({ description: "The item's fulfilled quantity." }),
    delivered_quantity: z.number().meta({ description: "The item's delivered quantity." }),
    shipped_quantity: z.number().meta({ description: "The item's shipped quantity." }),
    return_requested_quantity: z
      .number()
      .meta({ description: "The item's quantity that's requested to be returned." }),
    return_received_quantity: z
      .number()
      .meta({
        description:
          "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
      }),
    return_dismissed_quantity: z
      .number()
      .meta({
        description:
          "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
      }),
    written_off_quantity: z
      .number()
      .meta({ description: "The item's quantity that's removed from the order." }),
    metadata: z
      .object({})
      .meta({ description: "The item's metadata, can hold custom key-value pairs." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the detail was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the detail was updated.' }),
  })
  .meta({ description: "The item's detail." })
  .meta({ ref: 'BaseOrderItemDetail' })

export type BaseOrderItemDetail = z.infer<typeof BaseOrderItemDetailSchema>

export const BaseOrderLineItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    subtitle: z.string().meta({ description: "The item's subtitle." }),
    thumbnail: z.string().meta({ description: "The URL of the item's thumbnail." }),
    variant: BaseProductVariantSchema.exactOptional(),
    variant_id: z.string().meta({ description: 'The ID of the associated variant.' }),
    product: BaseProductSchema.exactOptional(),
    product_id: z.string().meta({ description: 'The ID of the associated product.' }),
    product_title: z.string().meta({ description: "The item's product title." }),
    product_description: z.string().meta({ description: "The item's product description." }),
    product_subtitle: z.string().meta({ description: "The item's product subtitle." }),
    product_type: z.string().meta({ description: "The item's product type." }),
    product_collection: z
      .string()
      .meta({ description: "The ID of the collection the item's product belongs to." }),
    product_handle: z.string().meta({ description: "The item's product handle." }),
    variant_sku: z.string().meta({ description: "The item's variant SKU." }),
    variant_barcode: z.string().meta({ description: "The item's variant barcode." }),
    variant_title: z.string().meta({ description: "The item's variant title." }),
    variant_option_values: z
      .object({})
      .meta({
        description: "The values of the item variant's options.",
        examples: [{ Color: 'Blue' }],
      }),
    requires_shipping: z.boolean().meta({ description: 'Whether the item requires shipping.' }),
    is_discountable: z.boolean().meta({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: z.boolean().meta({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    tax_lines: z
      .array(BaseOrderLineItemTaxLineSchema)
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseOrderLineItemAdjustmentSchema)
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    detail: BaseOrderItemDetailSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    original_total: z
      .number()
      .meta({ description: "The line item's original total before discounts, including taxes." }),
    original_subtotal: z
      .number()
      .meta({
        description: "The line item's original subtotal before discounts, excluding taxes.",
      }),
    original_tax_total: z
      .number()
      .meta({ description: "The line item's original tax total before discounts." }),
    item_total: z
      .number()
      .meta({ description: "The line item's total after discounts, including taxes." }),
    item_subtotal: z
      .number()
      .meta({ description: "The line item's subtotal before discounts, excluding taxes." }),
    item_tax_total: z.number().meta({ description: "The line item's tax total after discounts." }),
    total: z
      .number()
      .meta({ description: "The line item's total after discounts, including taxes." }),
    subtotal: z
      .number()
      .meta({ description: "The line item's subtotal before discounts, excluding taxes." }),
    tax_total: z.number().meta({ description: "The line item's tax total after discounts." }),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts.',
      }),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
      }),
    refundable_total: z
      .number()
      .meta({ description: "The total refundable amount of the item's total." }),
    refundable_total_per_unit: z
      .number()
      .meta({
        description: "The total refundable amount of the item's total for a single quantity.",
      }),
    product_type_id: z.string().meta({ description: "The ID of the associated product's type." }),
  })
  .meta({ description: "The item's items." })
  .meta({ ref: 'BaseOrderLineItem' })

export type BaseOrderLineItem = z.infer<typeof BaseOrderLineItemSchema>

export const BaseOrderSchema = z
  .object({
    payment_collections: z
      .array(BasePaymentCollectionSchema)
      .meta({ description: "The order's payment collections." })
      .exactOptional(),
    fulfillments: z
      .array(BaseOrderFulfillmentSchema)
      .meta({ description: "The order's fulfillments." })
      .exactOptional(),
    shipping_address: BaseOrderAddressSchema.exactOptional(),
    billing_address: BaseOrderAddressSchema.exactOptional(),
    id: z.string().meta({ description: "The order's ID." }),
    version: z.number().meta({ description: "The order's version." }),
    region_id: z.string().meta({ description: 'The ID of the region associated with the order.' }),
    customer_id: z.string().meta({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel the order is placed in.' }),
    email: z.email().meta({ description: 'The email of the customer that placed the order.' }),
    currency_code: z.string().meta({ description: "The order's currency code." }),
    display_id: z.number().meta({ description: "The order's display ID." }).exactOptional(),
    items: z.array(BaseOrderLineItemSchema).meta({ description: "The order's items." }),
    shipping_methods: z
      .array(BaseOrderShippingMethodSchema)
      .meta({ description: "The order's shipping methods." }),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The order's payment status." }),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The order's fulfillment status." }),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description:
          "The sum of all line items' original totals before discounts, including taxes.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all line items' original subtotals before discounts, excluding taxes.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' original tax totals before discounts." }),
    item_total: z
      .number()
      .meta({ description: "The sum of all line items' totals after discounts, including taxes." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The sum of all line items' subtotals before discounts, excluding taxes.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' tax totals after discounts." }),
    original_total: z
      .number()
      .meta({
        description:
          "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      }),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      }),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      }),
    total: z
      .number()
      .meta({
        description: "The order's final total after discounts and credit lines, including taxes.",
      }),
    subtotal: z
      .number()
      .meta({
        description:
          "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      }),
    tax_total: z
      .number()
      .meta({
        description:
          "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      }),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the order, including the tax portion of discounts.',
      }),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
      }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's gift card." }),
    shipping_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' totals after discounts, including taxes.",
      }),
    shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The sum of all shipping methods' tax totals after discounts." }),
    original_shipping_total: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original totals before discounts, including taxes.",
      }),
    original_shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      }),
    original_shipping_tax_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' original tax totals before discounts.",
      }),
    status: z.string().meta({ description: "The order's status." }),
    credit_line_total: z
      .number()
      .meta({
        description:
          'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
      }),
    item_discount_total: z
      .number()
      .meta({
        description:
          'The sum of all discounts applied to line items, including the tax portion of discounts.',
      }),
    shipping_discount_total: z
      .number()
      .meta({
        description:
          'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
      }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The order's details." })
  .meta({ ref: 'BaseOrder' })

export type BaseOrder = z.infer<typeof BaseOrderSchema>

export const AdminExchangeSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order the exchange is created for.' }),
    return_items: z
      .array(AdminReturnItemSchema)
      .meta({ description: 'The items returned (inbound) by the exchange.' }),
    additional_items: z
      .array(BaseExchangeItemSchema)
      .meta({ description: 'The new items (outbound) sent by the exchange.' }),
    no_notification: z
      .boolean()
      .meta({
        description: 'Whether to send the customer notifications when the exchange is updated.',
      })
      .exactOptional(),
    difference_due: z
      .number()
      .meta({
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      })
      .exactOptional(),
    return: AdminReturnSchema.exactOptional(),
    return_id: z
      .string()
      .meta({ description: 'The ID of the associated exchange.' })
      .exactOptional(),
    id: z.string().meta({ description: "The exchange's ID." }),
    display_id: z.string().meta({ description: "The exchange's display ID." }).exactOptional(),
    shipping_methods: z
      .array(BaseOrderShippingMethodSchema)
      .meta({ description: 'The shipping methods used to send the new (outbound) items.' })
      .exactOptional(),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({
        description: "The exchange's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the exchange was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the exchange was updated.' }),
    order_version: z
      .string()
      .meta({ description: 'The version of the order once the exchange is applied.' })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the exchange.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange was canceled.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange was deleted.' }),
    order: BaseOrderSchema.exactOptional(),
    allow_backorder: z
      .boolean()
      .meta({
        description:
          'Whether variants that are out-of-stock can still be added as additional or outbound items.',
      })
      .exactOptional(),
  })
  .meta({ description: "The exchange's details." })
  .meta({ ref: 'AdminExchange' })

export type AdminExchange = z.infer<typeof AdminExchangeSchema>

export const AdminOrderChangeActionSchema = z
  .object({
    id: z.string().meta({ description: "The action's ID." }),
    order_change_id: z
      .string()
      .meta({ description: 'The ID of the order change that the action belongs to.' }),
    order_change: z.object({}),
    order_id: z.string().meta({ description: 'The ID of the order the associated change is for.' }),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }),
    exchange_id: z.string().meta({ description: 'The ID of the associated exchange.' }),
    order: AdminOrderSchema,
    reference: z
      .enum(['claim', 'exchange', 'return', 'order_shipping_method'])
      .meta({ description: 'The name of the table this action applies on.' }),
    reference_id: z.string().meta({ description: 'The ID of the record in the referenced table.' }),
    action: z
      .enum([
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
      ])
      .meta({ description: 'The applied action.' }),
    details: z
      .object({})
      .meta({
        description: "The action's details.",
        examples: [{ reference_id: 123, quantity: 1 }],
      }),
    internal_note: z.string().meta({ description: "A note that's viewed only by admin users." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the action was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the action was updated.' }),
    ordering: z.number().meta({ description: "The action's order in the sequence of actions." }),
  })
  .meta({ description: "The order change action's details." })
  .meta({ ref: 'AdminOrderChangeAction' })

export type AdminOrderChangeAction = z.infer<typeof AdminOrderChangeActionSchema>

export const AdminOrderChangeSchema = z
  .object({
    id: z.string().meta({ description: "The order change's ID." }),
    version: z
      .number()
      .meta({
        description:
          "The order change's version. This will be the order's version when the change is applied.",
      }),
    change_type: z
      .enum(['return', 'exchange', 'claim', 'edit'])
      .meta({ description: "The order change's type." })
      .exactOptional(),
    order_id: z.string().meta({ description: 'The ID of the order this change applies on.' }),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }),
    exchange_id: z.string().meta({ description: 'The ID of the associated exchange.' }),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }),
    order: AdminOrderSchema,
    return_order: AdminReturnSchema,
    exchange: AdminExchangeSchema,
    claim: AdminClaimSchema,
    actions: z
      .array(AdminOrderChangeActionSchema)
      .meta({ description: "The order change's actions." }),
    status: z
      .enum(['canceled', 'requested', 'pending', 'confirmed', 'declined'])
      .meta({ description: "The order change's status." }),
    requested_by: z.string().meta({ description: 'The ID of the user that requested the change.' }),
    requested_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was requested.' }),
    confirmed_by: z
      .string()
      .meta({ description: 'The ID of the user that confirmed the order change.' }),
    confirmed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was confirmed.' }),
    declined_by: z
      .string()
      .meta({ description: 'The ID of the user that declined the order change.' }),
    declined_reason: z.string().meta({ description: 'The reason the order change was declined.' }),
    metadata: z
      .object({})
      .meta({
        description: "The order change's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    declined_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was declined.' }),
    canceled_by: z
      .string()
      .meta({ description: 'The ID of the user that canceled the order change.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was canceled.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was updated.' }),
    carry_over_promotions: z
      .boolean()
      .meta({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the order change.' }),
    internal_note: z.string().meta({ description: "The order change's internal note." }),
    no_notification: z
      .boolean()
      .meta({
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      })
      .exactOptional(),
  })
  .meta({ description: "The order change's details." })
  .meta({ ref: 'AdminOrderChange' })

export type AdminOrderChange = z.infer<typeof AdminOrderChangeSchema>

export const AdminOrderLinePreviewSchema = z
  .object({
    actions: z
      .array(AdminOrderChangeActionSchema)
      .meta({ description: "The item's actions." })
      .exactOptional(),
    return_requested_total: z.number().meta({ description: "The item's return requested total." }),
    variant: AdminProductVariantSchema.exactOptional(),
    product: AdminProductSchema.exactOptional(),
    title: z.string().meta({ description: "The item's title." }),
    id: z.string().meta({ description: "The item's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    item_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    item_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    original_total: z
      .number()
      .meta({ description: "The item's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, excluding promotions.' }),
    total: z.number().meta({ description: "The item's total, including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's subtotal excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: 'The tax total of the item including promotions.' }),
    discount_total: z.number().meta({ description: 'The total discount amount of the item.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The total taxes applied on the discounted amount.' }),
    subtitle: z.string().meta({ description: "The item's subtitle." }),
    thumbnail: z.string().meta({ description: "The URL of the item's thumbnail." }),
    variant_id: z.string().meta({ description: 'The ID of the associated variant.' }),
    product_id: z.string().meta({ description: 'The ID of the associated product.' }),
    product_title: z.string().meta({ description: "The item's product title." }),
    product_description: z.string().meta({ description: "The item's product description." }),
    product_subtitle: z.string().meta({ description: "The item's product subtitle." }),
    product_type_id: z.string().meta({ description: "The ID of the associated product's type." }),
    product_type: z.string().meta({ description: "The item's product type." }),
    product_collection: z
      .string()
      .meta({ description: "The ID of the collection the item's product belongs to." }),
    product_handle: z.string().meta({ description: "The item's product handle." }),
    variant_sku: z.string().meta({ description: "The item's variant SKU." }),
    variant_barcode: z.string().meta({ description: "The item's variant barcode." }),
    variant_title: z.string().meta({ description: "The item's variant title." }),
    variant_option_values: z
      .object({})
      .meta({
        description: "The values of the item variant's options.",
        examples: [{ Color: 'Blue' }],
      }),
    requires_shipping: z.boolean().meta({ description: 'Whether the item requires shipping.' }),
    is_discountable: z.boolean().meta({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: z.boolean().meta({ description: 'Whether the item is tax inclusive.' }),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    tax_lines: z
      .array(BaseOrderLineItemTaxLineSchema)
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseOrderLineItemAdjustmentSchema)
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    detail: BaseOrderItemDetailSchema,
    refundable_total: z
      .number()
      .meta({ description: "The total refundable amount of the item's total." }),
    refundable_total_per_unit: z
      .number()
      .meta({
        description: "The total refundable amount of the item's total for a single quantity.",
      }),
  })
  .meta({ ref: 'AdminOrderLinePreview' })

export type AdminOrderLinePreview = z.infer<typeof AdminOrderLinePreviewSchema>

export const BaseOrderChangeActionSchema = z
  .object({})
  .meta({ description: "The action's details." })
  .meta({ ref: 'BaseOrderChangeAction' })

export type BaseOrderChangeAction = z.infer<typeof BaseOrderChangeActionSchema>

export const AdminOrderPreviewSchema = z
  .object({
    return_requested_total: z.number().meta({ description: 'The total of the requested return.' }),
    order_change: AdminOrderChangeSchema,
    items: z.array(AdminOrderLinePreviewSchema).meta({ description: "The order's items." }),
    shipping_methods: z
      .array(
        z.intersection(
          BaseOrderShippingMethodSchema,
          z
            .object({
              actions: z
                .array(BaseOrderChangeActionSchema)
                .meta({ description: 'The actions applied on the shipping method.' })
                .exactOptional(),
            })
            .meta({ description: "The shipping method's details." }),
        ),
      )
      .meta({ description: "The order's shipping methods." })
      .exactOptional(),
    currency_code: z.string().meta({ description: "The order's currency code." }),
    version: z.number().meta({ description: "The order's version when this preview is applied." }),
    id: z.string().meta({ description: "The order's ID." }),
    region_id: z.string().meta({ description: "The ID of the order's associated region." }),
    customer_id: z.string().meta({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel that the order was placed in.' }),
    email: z.email().meta({ description: 'The email of the customer that placed the order.' }),
    display_id: z.number().meta({ description: "The order's display ID." }).exactOptional(),
    shipping_address: AdminOrderAddressSchema.exactOptional(),
    billing_address: AdminOrderAddressSchema.exactOptional(),
    payment_collections: z
      .array(AdminPaymentCollectionSchema)
      .meta({ description: "The order's payment collections." }),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The order's payment status." }),
    fulfillments: z
      .array(AdminOrderFulfillmentSchema)
      .meta({ description: "The order's fulfillments." })
      .exactOptional(),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The order's fulfillment status." }),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description: "The total of the order's items including taxes, excluding promotions.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items excluding promotions." }),
    item_total: z
      .number()
      .meta({ description: "The total of the order's items including taxes and promotions." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items including promotions." }),
    original_total: z
      .number()
      .meta({ description: "The order's total excluding promotions, including taxes." }),
    original_subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The order's tax total, excluding promotions." }),
    total: z.number().meta({ description: "The order's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: "The order's tax total including promotions." }),
    discount_total: z.number().meta({ description: "The order's discount or promotions total." }),
    discount_tax_total: z
      .number()
      .meta({ description: "The tax total of order's discount or promotion." }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's gift card." }),
    shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes and promotions." }),
    shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    shipping_tax_total: z.number().meta({ description: "The tax total of the order's shipping." }),
    original_shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes, excluding promotions." }),
    original_shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    original_shipping_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's shipping excluding promotions." }),
    customer: AdminCustomerSchema.exactOptional(),
    sales_channel: AdminSalesChannelSchema.exactOptional(),
    status: z.string().meta({ description: "The order's status." }),
    region: AdminRegionSchema.exactOptional(),
    credit_lines: z
      .array(OrderCreditLineSchema)
      .meta({ description: "The order preview's credit lines." })
      .exactOptional(),
    credit_line_total: z.number().meta({ description: "The order preview's credit line total." }),
    item_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's items." }),
    shipping_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the order's shipping." }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  })
  .meta({ ref: 'AdminOrderPreview' })

export type AdminOrderPreview = z.infer<typeof AdminOrderPreviewSchema>

export const AdminClaimPreviewResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema, claim: AdminClaimSchema })
  .meta({
    description:
      'The details of the claim, as well as a preview of the order when the claim is applied.',
  })
  .meta({ ref: 'AdminClaimPreviewResponse' })

export type AdminClaimPreviewResponse = z.infer<typeof AdminClaimPreviewResponseSchema>

export const AdminClaimRequestResponseSchema = z
  .object({
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    claim: AdminClaimSchema,
  })
  .meta({
    description:
      'The details of the claim, its return, and a preview of the order when the claim is applied.',
  })
  .meta({ ref: 'AdminClaimRequestResponse' })

export type AdminClaimRequestResponse = z.infer<typeof AdminClaimRequestResponseSchema>

export const AdminClaimResponseSchema = z
  .object({ claim: AdminClaimSchema })
  .meta({ description: "The claim's details." })
  .meta({ ref: 'AdminClaimResponse' })

export type AdminClaimResponse = z.infer<typeof AdminClaimResponseSchema>

export const AdminClaimReturnPreviewResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema })
  .meta({
    description:
      "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  })
  .meta({ ref: 'AdminClaimReturnPreviewResponse' })

export type AdminClaimReturnPreviewResponse = z.infer<typeof AdminClaimReturnPreviewResponseSchema>

export const AdminClaimUpdateInboundShippingSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: "The shipping method's custom amount." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note only viewed by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the shipping method.' })
  .meta({ ref: 'AdminClaimUpdateInboundShipping' })

export type AdminClaimUpdateInboundShipping = z.infer<typeof AdminClaimUpdateInboundShippingSchema>

export const AdminClaimUpdateOutboundShippingSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: "The shipping method's custom amount." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note only viewed by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the shipping method.' })
  .meta({ ref: 'AdminClaimUpdateOutboundShipping' })

export type AdminClaimUpdateOutboundShipping = z.infer<
  typeof AdminClaimUpdateOutboundShippingSchema
>

export const AdminCollectionDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The collection's ID." }),
    object: z
      .string()
      .default('collection')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the collection was deleted.' }),
  })
  .meta({ description: 'The details of the deleted collection.' })
  .meta({ ref: 'AdminCollectionDeleteResponse' })

export type AdminCollectionDeleteResponse = z.infer<typeof AdminCollectionDeleteResponseSchema>

export const AdminCollectionListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned results.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    collections: z
      .array(AdminCollectionSchema)
      .meta({ description: 'The list of product collections.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product collections.' })
  .meta({ ref: 'AdminCollectionListResponse' })

export type AdminCollectionListResponse = z.infer<typeof AdminCollectionListResponseSchema>

export const AdminCollectionResponseSchema = z
  .object({ collection: AdminCollectionSchema })
  .meta({ description: "The collection's details." })
  .meta({ ref: 'AdminCollectionResponse' })

export type AdminCollectionResponse = z.infer<typeof AdminCollectionResponseSchema>

export const RelationshipFilterConfigSchema = z
  .object({
    entity: z.string().meta({ description: 'The entity the relationship filter is for.' }),
    value_field: z.string().meta({ description: "The relationship filter's value field." }),
    display_field: z.string().meta({ description: "The relationship filter's display field." }),
    multiple: z
      .boolean()
      .meta({ description: 'Whether the relationship filter allows multiple selections.' }),
    endpoint: z.string().meta({ description: "The relationship filter's endpoint." }),
    filter_key: z.string().meta({ description: "The relationship's filter key." }).exactOptional(),
  })
  .meta({
    description:
      "The filter's relationship details. Only available if the filter is a relationship filter.",
  })
  .meta({ ref: 'RelationshipFilterConfig' })

export type RelationshipFilterConfig = z.infer<typeof RelationshipFilterConfigSchema>

export const AdminColumnSchema = z
  .object({
    id: z.string().meta({ description: "The column's ID." }),
    name: z
      .string()
      .meta({ description: "The column's name. This is displayed in the view header." }),
    description: z.string().meta({ description: "The column's description." }).exactOptional(),
    field: z.string().meta({ description: "The column's field in the entity." }),
    sortable: z.boolean().meta({ description: 'Whether the column is sortable.' }),
    hideable: z.boolean().meta({ description: 'Whether the column is hideable.' }),
    default_visible: z.boolean().meta({ description: 'Whether the column is visible by default.' }),
    data_type: z
      .enum(['string', 'number', 'boolean', 'object', 'date', 'currency', 'enum'])
      .meta({ description: "The data type of the column's value." }),
    semantic_type: z
      .string()
      .meta({
        description: "The column's semantic type. It can be `computed`, or other primitive types.",
      })
      .exactOptional(),
    context: z
      .string()
      .meta({ description: "The column's context. It can be `display` or `generic`." })
      .exactOptional(),
    computed: z
      .object({
        type: z.string().meta({ description: "The computed's type for rendering." }),
        required_fields: z
          .array(z.string().meta({ description: 'A required field in the computed column.' }))
          .meta({ description: 'The required fields in the computed column.' }),
        optional_fields: z
          .array(z.string().meta({ description: 'An optional field in the computed column.' }))
          .meta({ description: 'The optional fields in the computed column.' }),
      })
      .meta({
        description:
          "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
      })
      .exactOptional(),
    relationship: z
      .object({
        entity: z.string().meta({ description: 'The related entity.' }),
        field: z.string().meta({ description: 'The field in the related entity.' }),
      })
      .meta({ description: 'The relationship details. Only available for relationship columns.' })
      .exactOptional(),
    default_order: z
      .number()
      .meta({ description: "The column's sort order in the default view configuration." })
      .exactOptional(),
    category: z
      .enum(['status', 'metadata', 'identifier', 'timestamp', 'metric', 'relationship'])
      .meta({ description: "The column's category." })
      .exactOptional(),
    render_mode: z.string().meta({ description: "The column's render mode." }).exactOptional(),
    filter: z
      .object({
        enabled: z.boolean().meta({ description: "Whether the column's filter is enabled." }),
        operators: z
          .array(z.string().meta({ description: "An operator for the column's filter." }))
          .meta({ description: "The filter's operators." })
          .exactOptional(),
        enumValues: z
          .array(z.string().meta({ description: "An enum value for the column's filter." }))
          .meta({ description: "The filter's enum values, if the filter supports enums." })
          .exactOptional(),
        relationship: RelationshipFilterConfigSchema.exactOptional(),
      })
      .meta({ description: "The column's filter." })
      .exactOptional(),
    source: z
      .object({
        module: z.string().meta({ description: "The source's module." }),
        entity: z.string().meta({ description: "The source's entity." }),
      })
      .meta({
        description: "The column's source details. Only available if the column is from a source.",
      })
      .exactOptional(),
    custom_label: z
      .boolean()
      .meta({ description: 'Whether the column has a custom label.' })
      .exactOptional(),
    label_id: z
      .string()
      .meta({ description: "The ID of the column's label, if it has a custom label." })
      .exactOptional(),
    metadata: z.object({}).meta({ description: "The column's metadata." }).exactOptional(),
  })
  .meta({ description: 'The details of a column in a view configuration.' })
  .meta({ ref: 'AdminColumn' })

export type AdminColumn = z.infer<typeof AdminColumnSchema>

export const AdminConfirmReceiveReturnSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({ description: 'Whether to send the customer a notification about the confirmation.' })
      .exactOptional(),
  })
  .meta({ description: "The confirmation's details." })
  .meta({ ref: 'AdminConfirmReceiveReturn' })

export type AdminConfirmReceiveReturn = z.infer<typeof AdminConfirmReceiveReturnSchema>

export const AdminConfirmReturnRequestSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({ description: 'Whether to send the customer a notification about the confirmation.' })
      .exactOptional(),
  })
  .meta({ description: "The confirmation's details." })
  .meta({ ref: 'AdminConfirmReturnRequest' })

export type AdminConfirmReturnRequest = z.infer<typeof AdminConfirmReturnRequestSchema>

export const AdminCreateApiKeySchema = z
  .object({
    title: z.string().meta({ description: "The API key's title." }),
    type: z
      .enum(['publishable', 'secret'])
      .meta({
        description:
          "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
      }),
  })
  .meta({ description: "The API key's details." })
  .meta({ ref: 'AdminCreateApiKey' })

export type AdminCreateApiKey = z.infer<typeof AdminCreateApiKeySchema>

export const AdminCreateShippingOptionTypeSchema = z
  .object({
    label: z.string().meta({ description: "The type's label." }),
    description: z.string().meta({ description: "The type's description." }).exactOptional(),
    code: z.string().meta({ description: "The type's code." }),
  })
  .meta({ description: "The shipping option type's details." })
  .meta({ ref: 'AdminCreateShippingOptionType' })

export type AdminCreateShippingOptionType = z.infer<typeof AdminCreateShippingOptionTypeSchema>

export const AdminCreateShippingOptionRuleSchema = z
  .object({
    operator: z
      .enum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'])
      .meta({ description: 'The operator used to check whether a rule applies.' }),
    attribute: z
      .string()
      .meta({
        description: 'The name of a property or table that the rule applies to.',
        examples: ['customer_group'],
      }),
    value: z.xor([
      z
        .string()
        .meta({
          description: 'A value of the attribute that enables this rule.',
          examples: ['cusgroup_123'],
        }),
      z
        .array(
          z
            .string()
            .meta({
              description: 'A value of the attribute that enables this rule.',
              examples: ['cusgroup_123'],
            }),
        )
        .meta({ description: 'Values of the attribute that enable this rule.' }),
    ]),
  })
  .meta({ description: 'The details of the shipping option rule.' })
  .meta({ ref: 'AdminCreateShippingOptionRule' })

export type AdminCreateShippingOptionRule = z.infer<typeof AdminCreateShippingOptionRuleSchema>

export const AdminCreateCalculatedShippingOptionSchema = z
  .object({
    price_type: z
      .enum(['calculated', 'flat'])
      .meta({ description: "The calculated shipping option's price type." }),
    name: z.string().meta({ description: "The calculated shipping option's name." }),
    service_zone_id: z.string().meta({ description: 'The ID of the associated service zone.' }),
    shipping_profile_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping profile.' }),
    data: z
      .object({})
      .meta({
        description: "The calculated shipping option's data.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      })
      .exactOptional(),
    provider_id: z
      .string()
      .meta({
        description: 'The ID of the fulfillment provider handling this calculated shipping option.',
      }),
    type: AdminCreateShippingOptionTypeSchema.exactOptional(),
    type_id: z
      .string()
      .meta({
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      })
      .exactOptional(),
    rules: z
      .array(AdminCreateShippingOptionRuleSchema)
      .meta({ description: "The calculated shipping option's rules." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({ description: "The shipping option's metadata, can hold custom key-value pairs." })
      .exactOptional(),
  })
  .meta({ description: "The calculated shipping option's details." })
  .meta({ ref: 'AdminCreateCalculatedShippingOption' })

export type AdminCreateCalculatedShippingOption = z.infer<
  typeof AdminCreateCalculatedShippingOptionSchema
>

export const AdminCreateClaimSchema = z
  .object({
    type: z.enum(['refund', 'replace']).meta({ description: "The claim's type." }),
    order_id: z.string().meta({ description: 'The ID of the order the claim is created for.' }),
    description: z.string().meta({ description: "The claim's description." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the associated return reason.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The claim's details." })
  .meta({ ref: 'AdminCreateClaim' })

export type AdminCreateClaim = z.infer<typeof AdminCreateClaimSchema>

export const AdminCreateCustomerGroupSchema = z
  .object({
    name: z.string().meta({ description: "The customer group's name." }),
    metadata: z
      .object({})
      .meta({
        description: "The customer group's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The customer group's details." })
  .meta({ ref: 'AdminCreateCustomerGroup' })

export type AdminCreateCustomerGroup = z.infer<typeof AdminCreateCustomerGroupSchema>

export const AdminCreateExchangeSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order this exchange is created for.' }),
    description: z.string().meta({ description: "The exchange's description." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The exchange's details." })
  .meta({ ref: 'AdminCreateExchange' })

export type AdminCreateExchange = z.infer<typeof AdminCreateExchangeSchema>

export const AdminCreateFlatRateShippingOptionSchema = z
  .object({
    name: z.string().meta({ description: "The flat-rate shipping option's name." }),
    service_zone_id: z.string().meta({ description: 'The ID of the associated service zone.' }),
    shipping_profile_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping profile.' }),
    data: z
      .object({})
      .meta({
        description:
          "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      })
      .exactOptional(),
    price_type: z
      .enum(['flat', 'calculated'])
      .meta({
        description:
          "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
      }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider handling this shipping option.' }),
    type: AdminCreateShippingOptionTypeSchema.exactOptional(),
    prices: z
      .array(
        z.xor([
          z
            .object({
              currency_code: z
                .string()
                .meta({ description: "The price's currency code.", examples: ['usd'] }),
              amount: z.number().meta({ description: "The price's amount." }),
              rules: z
                .array(
                  z
                    .object({
                      attribute: z.string().meta({ description: "The rule's attribute." }),
                      operator: z
                        .enum(['gt', 'lt', 'eq', 'lte', 'gte'])
                        .meta({ description: "The rule's operator." }),
                      value: z.number().meta({ description: "The rule's value." }),
                    })
                    .meta({ description: "The rule's details." }),
                )
                .meta({ description: "The price's rules." })
                .exactOptional(),
            })
            .meta({ description: "The price's details." }),
          z
            .object({
              region_id: z
                .string()
                .meta({ description: 'The ID of the region this price is used in.' }),
              amount: z.number().meta({ description: "The price's amount." }),
              rules: z
                .array(
                  z
                    .object({
                      attribute: z.string().meta({ description: "The rule's attribute." }),
                      operator: z
                        .enum(['gt', 'lt', 'eq', 'lte', 'gte'])
                        .meta({ description: "The rule's operator." }),
                      value: z.number().meta({ description: "The rule's value." }),
                    })
                    .meta({ description: "The rule's details." }),
                )
                .meta({ description: "The price's rules." })
                .exactOptional(),
            })
            .meta({ description: "The price's details." }),
        ]),
      )
      .meta({ description: "The shipping option's prices." }),
    type_id: z
      .string()
      .meta({
        description: 'The ID of the shipping option type that this shipping option belongs to.',
      })
      .exactOptional(),
    rules: z
      .array(AdminCreateShippingOptionRuleSchema)
      .meta({ description: "The shipping option's rules." })
      .exactOptional(),
    metadata: z.object({}).meta({ description: "The shipping option's metadata." }).exactOptional(),
  })
  .meta({ description: "The flat rate shipping option's details." })
  .meta({ ref: 'AdminCreateFlatRateShippingOption' })

export type AdminCreateFlatRateShippingOption = z.infer<
  typeof AdminCreateFlatRateShippingOptionSchema
>

export const AdminFulfillmentDeliveryAddressSchema = z
  .object({
    first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    company: z.string().meta({ description: "The delivery address's company." }).exactOptional(),
    address_1: z
      .string()
      .meta({ description: "The delivery address's first line." })
      .exactOptional(),
    address_2: z
      .string()
      .meta({ description: "The delivery address's second line." })
      .exactOptional(),
    city: z.string().meta({ description: "The delivery address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The delivery address's country code." })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The delivery address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: "The delivery address's postal code." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The delivery address's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The address to deliver the items to.' })
  .meta({ ref: 'AdminFulfillmentDeliveryAddress' })

export type AdminFulfillmentDeliveryAddress = z.infer<typeof AdminFulfillmentDeliveryAddressSchema>

export const AdminCreateFulfillmentItemSchema = z
  .object({
    title: z.string().meta({ description: "The item's title." }),
    sku: z.string().meta({ description: "The item's SKU." }),
    quantity: z.number().meta({ description: 'The quantity to fulfill of the item.' }),
    barcode: z.string().meta({ description: "The item's barcode." }),
    line_item_id: z
      .string()
      .meta({ description: 'The ID of the associated line item.' })
      .exactOptional(),
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item associated with the underlying variant.' })
      .exactOptional(),
  })
  .meta({ description: 'An item to fulfill.' })
  .meta({ ref: 'AdminCreateFulfillmentItem' })

export type AdminCreateFulfillmentItem = z.infer<typeof AdminCreateFulfillmentItemSchema>

export const AdminCreateFulfillmentLabelSchema = z
  .object({
    tracking_number: z.string().meta({ description: "The label's tracking number." }),
    tracking_url: z.string().meta({ description: "The label's tracking URL." }),
    label_url: z.string().meta({ description: "The label's URL." }),
  })
  .meta({ description: 'Details of the fulfillment label to create.' })
  .meta({ ref: 'AdminCreateFulfillmentLabel' })

export type AdminCreateFulfillmentLabel = z.infer<typeof AdminCreateFulfillmentLabelSchema>

export const AdminCreateFulfillmentSchema = z
  .object({
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the items are fulfilled from.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the provider handling this fulfillment.' }),
    delivery_address: AdminFulfillmentDeliveryAddressSchema,
    items: z.array(AdminCreateFulfillmentItemSchema).meta({ description: 'The items to fulfill.' }),
    labels: z
      .array(AdminCreateFulfillmentLabelSchema)
      .meta({ description: "The labels for the fulfillment's shipments." }),
    order_id: z
      .string()
      .meta({ description: 'The ID of the order this fulfillment is created for.' }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option used in the order.' })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description: 'Any data useful for the fulfillment provider to handle the fulfillment.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          description: 'Learn more about the data property.',
        },
      })
      .exactOptional(),
    packed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the fulfillment was packed.' })
      .exactOptional(),
    shipped_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the fulfillment was shipped.' })
      .exactOptional(),
    delivered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the fulfillment was delivered.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the fulfillment was canceled.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The fulfillment's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The filfillment's details." })
  .meta({ ref: 'AdminCreateFulfillment' })

export type AdminCreateFulfillment = z.infer<typeof AdminCreateFulfillmentSchema>

export const AdminCreateFulfillmentSetServiceZoneSchema = z
  .object({
    name: z.string().meta({ description: "The service zone's name." }),
    geo_zones: z
      .array(
        z.xor([
          z
            .object({
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              type: z.string().default('country').meta({ description: "The geo zone's type." }),
            })
            .meta({ description: 'A country geo zone.' }),
          z
            .object({
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              type: z.string().default('province').meta({ description: "The geo zone's type." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
            })
            .meta({ description: 'A province geo zone.' }),
          z
            .object({
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              type: z.string().default('city').meta({ description: "The geo zone's type." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              city: z.string().meta({ description: "The geo zone's city." }),
            })
            .meta({ description: 'A city geo zone' }),
          z
            .object({
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              type: z.string().default('zip').meta({ description: "The geo zone's type." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              city: z.string().meta({ description: "The geo zone's city." }),
              postal_expression: z
                .object({})
                .meta({ description: "The geo zone's postal expression or ZIP code." }),
            })
            .meta({ description: 'A ZIP geo zone.' }),
        ]),
      )
      .meta({ description: "The service zone's geo zones." }),
  })
  .meta({ description: 'Details of the service zone to create for the fulfillment set.' })
  .meta({ ref: 'AdminCreateFulfillmentSetServiceZone' })

export type AdminCreateFulfillmentSetServiceZone = z.infer<
  typeof AdminCreateFulfillmentSetServiceZoneSchema
>

export const AdminCreateFulfillmentShipmentSchema = z
  .object({
    labels: z
      .array(AdminCreateFulfillmentLabelSchema)
      .meta({ description: "The shipment's labels." }),
  })
  .meta({ description: 'Details of the shipment to create for a fulfillment.' })
  .meta({ ref: 'AdminCreateFulfillmentShipment' })

export type AdminCreateFulfillmentShipment = z.infer<typeof AdminCreateFulfillmentShipmentSchema>

export const AdminCreateGiftCardParamsSchema = z
  .object({
    code: z.string().meta({ description: "The gift card's code." }),
    value: z.number().meta({ description: "The gift card's amount.", examples: [20] }),
    currency_code: z
      .string()
      .meta({ description: "The gift card's currency code.", examples: ['usd'] }),
    expires_at: z.string().meta({ description: 'The date the gift card expires at.' }),
    reference_id: z.string().meta({ description: "The gift card's reference ID." }),
    reference: z.string().meta({ description: "The gift card's reference." }),
    line_item_id: z
      .string()
      .meta({ description: 'The ID of the line item associated with the gift card.' }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer associated with the gift card.' }),
    metadata: z
      .object({})
      .meta({
        description: "The gift card's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
  })
  .meta({ description: 'The details of the gift card to create.' })
  .meta({ ref: 'AdminCreateGiftCardParams' })

export type AdminCreateGiftCardParams = z.infer<typeof AdminCreateGiftCardParamsSchema>

export const AdminCreateInventoryItemSchema = z
  .object({
    sku: z.string().meta({ description: "The inventory item's SKU." }).exactOptional(),
    hs_code: z.string().meta({ description: "The inventory item's HS code." }).exactOptional(),
    weight: z.number().meta({ description: "The inventory item's weight." }).exactOptional(),
    length: z.number().meta({ description: "The inventory item's length." }).exactOptional(),
    height: z.number().meta({ description: "The inventory item's height." }).exactOptional(),
    width: z.number().meta({ description: "The inventory item's width." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The inventory item's origin country." })
      .exactOptional(),
    mid_code: z.string().meta({ description: "The inventory item's mid code." }).exactOptional(),
    material: z.string().meta({ description: "The inventory item's material." }).exactOptional(),
    title: z.string().meta({ description: "The inventory item's title." }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the variant associated with the inventory item.' })
      .exactOptional(),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the item requires shipping.' })
      .exactOptional(),
    thumbnail: z.string().meta({ description: "The inventory item's thumbnail." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The inventory item's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    location_levels: z
      .array(AdminBatchCreateInventoryItemLocationLevelsSchema)
      .meta({ description: "The inventory item's location levels." })
      .exactOptional(),
    unit_of_measure: z
      .string()
      .meta({ description: "The inventory item's unit of measure.", examples: ['kg'] })
      .exactOptional(),
  })
  .meta({ description: "The inventory item's details." })
  .meta({ ref: 'AdminCreateInventoryItem' })

export type AdminCreateInventoryItem = z.infer<typeof AdminCreateInventoryItemSchema>

export const AdminCreateOrderCreditLineSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount of the credit line.', examples: [100] }),
    reference: z
      .string()
      .meta({
        description: 'The name of the table that the credit line is referencing.',
        examples: ['order'],
      }),
    reference_id: z
      .string()
      .meta({
        description: 'The ID of a record in the table that the credit line is referencing.',
        examples: ['order_123'],
      }),
    metadata: z
      .object({})
      .meta({
        description: "The credit line's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of a credit line to add to an order.' })
  .meta({ ref: 'AdminCreateOrderCreditLine' })

export type AdminCreateOrderCreditLine = z.infer<typeof AdminCreateOrderCreditLineSchema>

export const AdminCreatePaymentCollectionSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    amount: z.number().meta({ description: 'The amount to be paid.' }),
  })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'AdminCreatePaymentCollection' })

export type AdminCreatePaymentCollection = z.infer<typeof AdminCreatePaymentCollectionSchema>

export const AdminCreatePriceListPriceSchema = z
  .object({
    currency_code: z.string().meta({ description: "The price's currency code." }),
    amount: z.number().meta({ description: "The price's amount." }),
    variant_id: z
      .string()
      .meta({ description: 'The ID of the product variant this price is for.' }),
    min_quantity: z
      .number()
      .meta({
        description: 'The minimum quantity required in the cart for this price to be applied.',
      })
      .exactOptional(),
    max_quantity: z
      .number()
      .meta({
        description:
          "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
      })
      .exactOptional(),
    rules: z
      .object({})
      .meta({ description: "The price's rules.", examples: [{ region_id: 'reg_123' }] })
      .exactOptional(),
  })
  .meta({ description: 'The details of a price to be created within a price list.' })
  .meta({ ref: 'AdminCreatePriceListPrice' })

export type AdminCreatePriceListPrice = z.infer<typeof AdminCreatePriceListPriceSchema>

export const AdminCreatePriceListSchema = z
  .object({
    title: z.string().meta({ description: "The price list's title." }),
    description: z.string().meta({ description: "The price list's description." }),
    starts_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the price list starts at.' })
      .exactOptional(),
    ends_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the price list ends at.' })
      .exactOptional(),
    status: z
      .enum(['active', 'draft'])
      .meta({ description: "The price list's status." })
      .exactOptional(),
    type: z
      .enum(['sale', 'override'])
      .meta({ description: "The price list's type." })
      .exactOptional(),
    rules: z
      .object({})
      .meta({
        description: "The price list's rules.",
        examples: [{ product_category_id: 'pcat_123' }],
      })
      .exactOptional(),
    prices: z
      .array(AdminCreatePriceListPriceSchema)
      .meta({ description: "The price list's prices." })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }).exactOptional(),
  })
  .meta({ description: "The price list's details." })
  .meta({ ref: 'AdminCreatePriceList' })

export type AdminCreatePriceList = z.infer<typeof AdminCreatePriceListSchema>

export const AdminCreatePricePreferenceSchema = z
  .object({
    attribute: z
      .string()
      .meta({
        description: 'The name of the attribute the price preference applies on.',
        examples: ['currency_code'],
      }),
    value: z.string().meta({ description: "The attribute's value.", examples: ['usd'] }),
    is_tax_inclusive: z
      .boolean()
      .meta({
        description:
          'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
      })
      .exactOptional(),
  })
  .meta({ description: "The price preference's details." })
  .meta({ ref: 'AdminCreatePricePreference' })

export type AdminCreatePricePreference = z.infer<typeof AdminCreatePricePreferenceSchema>

export const AdminCreateProductCategorySchema = z
  .object({
    name: z.string().meta({ description: "The product category's name." }),
    description: z
      .string()
      .meta({ description: "The product category's description." })
      .exactOptional(),
    handle: z.string().meta({ description: "The product category's handle." }).exactOptional(),
    is_internal: z
      .boolean()
      .meta({ description: 'Whether the product category is only used and seen by admin users.' })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'Whether the product category is active.' })
      .exactOptional(),
    parent_category_id: z
      .string()
      .meta({ description: "The ID of a category that's the parent of this one." })
      .exactOptional(),
    rank: z
      .number()
      .meta({ description: 'The sorting order of the product category among sibling categories.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product category's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product category in an external or third-party system.' })
      .exactOptional(),
  })
  .meta({ description: "The product category's details." })
  .meta({ ref: 'AdminCreateProductCategory' })

export type AdminCreateProductCategory = z.infer<typeof AdminCreateProductCategorySchema>

export const AdminCreateProductTagSchema = z
  .object({
    value: z.string().meta({ description: "The product tag's value." }),
    metadata: z
      .object({})
      .meta({
        description: "The product tag's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product tag in an external or third-party system.' })
      .exactOptional(),
  })
  .meta({ description: "The product tag's details." })
  .meta({ ref: 'AdminCreateProductTag' })

export type AdminCreateProductTag = z.infer<typeof AdminCreateProductTagSchema>

export const AdminCreateProductTypeSchema = z
  .object({
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    value: z.string().meta({ description: "The product type's value." }),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product type in an external or third-party system.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the product type to create.' })
  .meta({ ref: 'AdminCreateProductType' })

export type AdminCreateProductType = z.infer<typeof AdminCreateProductTypeSchema>

export const AdminCreatePromotionRuleSchema = z
  .object({
    operator: z
      .enum(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in'])
      .meta({
        description:
          "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
      }),
    description: z.string().meta({ description: "The rule's description." }).exactOptional(),
    attribute: z
      .string()
      .meta({
        description:
          'The attribute to compare against when checking whether a promotion can be applied on a cart.',
        examples: ['items.product.id'],
      }),
    values: z.xor([
      z.string().meta({ description: "The attribute's value.", examples: ['prod_123'] }),
      z
        .array(z.string().meta({ description: 'An attribute value.', examples: ['prod_123'] }))
        .meta({ description: 'The allowed attribute values.' }),
    ]),
  })
  .meta({ description: "The promotion rule's details." })
  .meta({ ref: 'AdminCreatePromotionRule' })

export type AdminCreatePromotionRule = z.infer<typeof AdminCreatePromotionRuleSchema>

export const AdminCreatePropertyLabelSchema = z
  .object({
    entity: z
      .string()
      .meta({ description: 'The name of the entity the property label belongs to.' }),
    property: z.string().meta({ description: 'The property the label is for.' }),
    label: z.string().meta({ description: 'The label to use for the property.' }),
    description: z
      .string()
      .meta({ description: 'The description of the property label.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of a property label to create.' })
  .meta({ ref: 'AdminCreatePropertyLabel' })

export type AdminCreatePropertyLabel = z.infer<typeof AdminCreatePropertyLabelSchema>

export const AdminCreateRefundReasonSchema = z
  .object({
    label: z.string().meta({ description: "The refund reason's label." }),
    description: z
      .string()
      .meta({ description: "The refund reason's description." })
      .exactOptional(),
    code: z.string().meta({ description: "The refund reason's code." }),
  })
  .meta({ description: "The refund reason's details." })
  .meta({ ref: 'AdminCreateRefundReason' })

export type AdminCreateRefundReason = z.infer<typeof AdminCreateRefundReasonSchema>

export const AdminCreateRegionSchema = z
  .object({
    name: z.string().meta({ description: "The region's name." }),
    currency_code: z
      .string()
      .meta({ description: "The region's currency code.", examples: ['usd'] }),
    countries: z
      .array(z.string().meta({ description: 'A country code.', examples: ['us'] }))
      .meta({ description: "The region's countries." })
      .exactOptional(),
    automatic_taxes: z
      .boolean()
      .meta({
        description: 'Whether taxes are calculated automatically during checkout in this region.',
      })
      .exactOptional(),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether prices in this region are tax inclusive.' })
      .exactOptional(),
    payment_providers: z
      .array(
        z
          .string()
          .meta({ description: "A payment provider's ID.", examples: ['pp_stripe_stripe'] }),
      )
      .meta({ description: 'The payment providers enabled in this region.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The region's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The region's details." })
  .meta({ ref: 'AdminCreateRegion' })

export type AdminCreateRegion = z.infer<typeof AdminCreateRegionSchema>

export const AdminCreateReservationSchema = z
  .object({
    line_item_id: z
      .string()
      .meta({ description: 'The ID of the line item this reservation is created for.' })
      .exactOptional(),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the quantity is reserved from.' }),
    inventory_item_id: z
      .string()
      .meta({
        description: "The ID of the inventory item associated with the line item's variant.",
      }),
    quantity: z.number().meta({ description: 'The reserved quantity.' }),
    description: z.string().meta({ description: "The reservation's description." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The reservation's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The reservation's details." })
  .meta({ ref: 'AdminCreateReservation' })

export type AdminCreateReservation = z.infer<typeof AdminCreateReservationSchema>

export const AdminCreateReturnReasonSchema = z
  .object({
    value: z.string().meta({ description: "The return reason's value." }),
    label: z.string().meta({ description: "The return reason's label." }),
    description: z
      .string()
      .meta({ description: "The return reason's description." })
      .exactOptional(),
    parent_return_reason_id: z
      .string()
      .meta({ description: 'The ID of the parent return reason.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the return reason to create.' })
  .meta({ ref: 'AdminCreateReturnReason' })

export type AdminCreateReturnReason = z.infer<typeof AdminCreateReturnReasonSchema>

export const AdminCreateSalesChannelSchema = z
  .object({
    name: z.string().meta({ description: "The sales channel's name." }),
    description: z
      .string()
      .meta({ description: "The sales channel's description." })
      .exactOptional(),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether the sales channel is disabled.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The sales channel's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The sales channel's details." })
  .meta({ ref: 'AdminCreateSalesChannel' })

export type AdminCreateSalesChannel = z.infer<typeof AdminCreateSalesChannelSchema>

export const AdminCreateShippingProfileSchema = z
  .object({
    name: z.string().meta({ description: "The shipping profile's name." }),
    type: z.string().meta({ description: "The shipping profile's type." }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping profile's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping profile's details." })
  .meta({ ref: 'AdminCreateShippingProfile' })

export type AdminCreateShippingProfile = z.infer<typeof AdminCreateShippingProfileSchema>

export const AdminUpsertStockLocationAddressSchema = z
  .object({
    address_1: z.string().meta({ description: "The address's first line." }),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['usd'] }),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    metadata: z.object({}).meta({ description: "The address's metadata." }).exactOptional(),
  })
  .meta({ description: 'The details of the stock location address to create.' })
  .meta({ ref: 'AdminUpsertStockLocationAddress' })

export type AdminUpsertStockLocationAddress = z.infer<typeof AdminUpsertStockLocationAddressSchema>

export const AdminCreateStockLocationSchema = z
  .object({
    name: z.string().meta({ description: "The stock location's name." }),
    address_id: z
      .string()
      .meta({ description: "The ID of the stock location's address." })
      .exactOptional(),
    address: AdminUpsertStockLocationAddressSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The stock location's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The stock location's details." })
  .meta({ ref: 'AdminCreateStockLocation' })

export type AdminCreateStockLocation = z.infer<typeof AdminCreateStockLocationSchema>

export const AdminCreateStockLocationFulfillmentSetSchema = z
  .object({
    name: z.string().meta({ description: "The fulfillment set's name." }),
    type: z.string().meta({ description: "The fulfillment set's type." }),
  })
  .meta({ description: 'The fulfillment set to create.' })
  .meta({ ref: 'AdminCreateStockLocationFulfillmentSet' })

export type AdminCreateStockLocationFulfillmentSet = z.infer<
  typeof AdminCreateStockLocationFulfillmentSetSchema
>

export const AdminCreateStoreCreditAccountSchema = z
  .object({
    currency_code: z
      .string()
      .meta({ description: "The store credit account's currency code.", examples: ['usd'] }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the store credit account belongs to.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The store credit account's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the store credit account to create.' })
  .meta({ ref: 'AdminCreateStoreCreditAccount' })

export type AdminCreateStoreCreditAccount = z.infer<typeof AdminCreateStoreCreditAccountSchema>

export const AdminCreateTaxRateRuleSchema = z
  .object({
    reference: z
      .string()
      .meta({
        description: 'The name of a table in the database that this rule points to.',
        examples: ['product_type'],
      }),
    reference_id: z
      .string()
      .meta({
        description: 'The ID of a record in the table specified in reference.',
        examples: ['ptype_123'],
      }),
  })
  .meta({ description: "The tax rate rule's details." })
  .meta({ ref: 'AdminCreateTaxRateRule' })

export type AdminCreateTaxRateRule = z.infer<typeof AdminCreateTaxRateRuleSchema>

export const AdminCreateTaxRateSchema = z
  .object({
    name: z.string().meta({ description: "The tax rate's name.", examples: ['VAT'] }),
    tax_region_id: z
      .string()
      .meta({ description: 'The ID of the tax region this rate belongs to.' }),
    rate: z
      .number()
      .meta({ description: 'The rate to charge.', examples: [10] })
      .exactOptional(),
    code: z.string().meta({ description: 'The code the tax rate is identified by.' }),
    rules: z
      .array(AdminCreateTaxRateRuleSchema)
      .meta({ description: "The tax rate's rules." })
      .exactOptional(),
    is_default: z
      .boolean()
      .meta({ description: 'Whether the tax rate is the default in its tax region.' })
      .exactOptional(),
    is_combinable: z
      .boolean()
      .meta({
        description: 'Whether the tax rate should be combined with parent rates.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tax rate's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The tax rate's details." })
  .meta({ ref: 'AdminCreateTaxRate' })

export type AdminCreateTaxRate = z.infer<typeof AdminCreateTaxRateSchema>

export const AdminCreateTaxRegionSchema = z
  .object({
    country_code: z
      .string()
      .meta({ description: "The tax region's country code.", examples: ['us'] }),
    province_code: z
      .string()
      .meta({
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    parent_id: z.string().meta({ description: 'The ID of the parent tax region.' }).exactOptional(),
    default_tax_rate: z
      .object({
        rate: z
          .number()
          .meta({ description: 'The rate to charge.', examples: [10] })
          .exactOptional(),
        code: z.string().meta({ description: 'The code the tax rate is identified by' }),
        name: z.string().meta({ description: "The default tax rate's name.", examples: ['VAT'] }),
        is_combinable: z
          .boolean()
          .meta({
            description: 'Whether the tax rate should be combined with parent rates.',
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
            },
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description: "The default tax rate's metadata, used to store custom key-value pairs.",
            externalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          })
          .exactOptional(),
      })
      .meta({ description: "The tax region's default tax rate." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tax region's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    provider_id: z
      .string()
      .meta({
        description:
          'The ID of the tax provider used to calculate the tax rate in this tax region.',
      })
      .exactOptional(),
  })
  .meta({ description: "The tax region's details." })
  .meta({ ref: 'AdminCreateTaxRegion' })

export type AdminCreateTaxRegion = z.infer<typeof AdminCreateTaxRegionSchema>

export const AdminCreateTranslationSchema = z
  .object({
    reference: z
      .string()
      .meta({
        description: 'The resource that the translation belongs to.',
        examples: ['product'],
      }),
    reference_id: z
      .string()
      .meta({
        description:
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
        examples: ['prod_123'],
      }),
    locale_code: z
      .string()
      .meta({
        description: "The translation's locale code in BCP 47 format.",
        examples: ['fr-FR'],
      }),
    translations: z
      .object({})
      .meta({
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        examples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
      }),
  })
  .meta({ description: "The translation's details." })
  .meta({ ref: 'AdminCreateTranslation' })

export type AdminCreateTranslation = z.infer<typeof AdminCreateTranslationSchema>

export const AdminCreateVariantInventoryItemSchema = z
  .object({
    required_quantity: z
      .number()
      .meta({ description: 'The quantity of the variant in the inventory item.' }),
    inventory_item_id: z.string().meta({ description: "The inventory item's ID." }),
  })
  .meta({ description: 'The details of the variant-inventory item association.' })
  .meta({ ref: 'AdminCreateVariantInventoryItem' })

export type AdminCreateVariantInventoryItem = z.infer<typeof AdminCreateVariantInventoryItemSchema>

export const AdminCreateViewConfigurationSchema = z
  .object({
    is_system_default: z
      .boolean()
      .meta({
        description:
          "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
      })
      .exactOptional(),
    set_active: z
      .boolean()
      .meta({ description: 'Whether the view is set as active.' })
      .exactOptional(),
    configuration: z
      .object({
        visible_columns: z
          .array(z.string().meta({ description: "The visible column's name." }))
          .meta({ description: "The configuration's visible columns." }),
        column_order: z
          .array(z.string().meta({ description: "The column's name." }))
          .meta({ description: 'The columns in the order they should be displayed.' }),
        search: z
          .string()
          .meta({ description: 'The search query used in the view.' })
          .exactOptional(),
        column_widths: z
          .object({})
          .meta({ description: 'The column widths in the view.' })
          .exactOptional(),
        filters: z
          .object({})
          .meta({ description: 'The filters applied to the view.' })
          .exactOptional(),
        sorting: z
          .object({
            id: z.string().meta({ description: 'The ID of the sorting column.' }),
            desc: z.boolean().meta({ description: 'Whether the sorting is descending.' }),
          })
          .meta({ description: 'The sorting applied to the view.' })
          .exactOptional(),
      })
      .meta({ description: "The view's configuration." })
      .exactOptional(),
    name: z.string().meta({ description: "The view's name." }).exactOptional(),
  })
  .meta({ description: 'The details of a view configuration to create.' })
  .meta({ ref: 'AdminCreateViewConfiguration' })

export type AdminCreateViewConfiguration = z.infer<typeof AdminCreateViewConfigurationSchema>

export const AdminCreateWorkflowsAsyncResponseSchema = z
  .object({
    transaction_id: z.string().meta({ description: "The workflows execution's transaction ID." }),
    step_id: z.string().meta({ description: 'The ID of the step whose status was changed.' }),
    response: z
      .any()
      .meta({ description: "Sets the step's response. It accepts any type." })
      .exactOptional(),
    compensate_input: z
      .any()
      .meta({ description: "Sets the compensation function's input. It accepts any response." })
      .exactOptional(),
    action: z
      .enum(['invoke', 'compensate'])
      .meta({ description: 'Whether to invoke or compensate the step.' })
      .exactOptional(),
  })
  .meta({ description: "The details of changing a workflow execution's step status." })
  .meta({ ref: 'AdminCreateWorkflowsAsyncResponse' })

export type AdminCreateWorkflowsAsyncResponse = z.infer<
  typeof AdminCreateWorkflowsAsyncResponseSchema
>

export const AdminCreateWorkflowsRunSchema = z
  .object({
    input: z
      .any()
      .meta({ description: 'The input to pass to the workflow. Can be of any type.' })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({ description: "The ID of the workflow execution's transaction." })
      .exactOptional(),
  })
  .meta({ description: 'The details of the workflow to execute.' })
  .meta({ ref: 'AdminCreateWorkflowsRun' })

export type AdminCreateWorkflowsRun = z.infer<typeof AdminCreateWorkflowsRunSchema>

export const AdminCreditStoreCreditAccountParamsSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount to credit the store credit account with.' }),
    note: z
      .string()
      .meta({ description: 'An additional note to add to the store credit transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of crediting a store credit account.' })
  .meta({ ref: 'AdminCreditStoreCreditAccountParams' })

export type AdminCreditStoreCreditAccountParams = z.infer<
  typeof AdminCreditStoreCreditAccountParamsSchema
>

export const AdminCurrencySchema = z
  .object({
    code: z.string().meta({ description: "The currency's code.", examples: ['usd'] }),
    symbol: z.string().meta({ description: "The currency's symbol.", examples: ['$'] }),
    symbol_native: z
      .string()
      .meta({
        description: "The currency's native symbol, if different than the symbol.",
        examples: ['$'],
      }),
    name: z.string().meta({ description: "The currency's name." }),
    decimal_digits: z
      .number()
      .meta({ description: 'The number of digits after the decimal for prices in this currency.' }),
    rounding: z
      .number()
      .meta({ description: 'The rounding percision applied on prices in this currency.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The currency's creation date." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The currency's update date." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The currency's deletion date." }),
  })
  .meta({ description: "The currency's currencies." })
  .meta({ ref: 'AdminCurrency' })

export type AdminCurrency = z.infer<typeof AdminCurrencySchema>

export const AdminCurrencyListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    currencies: z.array(AdminCurrencySchema).meta({ description: 'The list of currencies.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of currencies.' })
  .meta({ ref: 'AdminCurrencyListResponse' })

export type AdminCurrencyListResponse = z.infer<typeof AdminCurrencyListResponseSchema>

export const AdminCurrencyResponseSchema = z
  .object({ currency: AdminCurrencySchema })
  .meta({ description: "The currency's details." })
  .meta({ ref: 'AdminCurrencyResponse' })

export type AdminCurrencyResponse = z.infer<typeof AdminCurrencyResponseSchema>

export const AdminCustomerAddressResponseSchema = z
  .object({ address: AdminCustomerAddressSchema })
  .meta({ description: "The address's details." })
  .meta({ ref: 'AdminCustomerAddressResponse' })

export type AdminCustomerAddressResponse = z.infer<typeof AdminCustomerAddressResponseSchema>

export const AdminCustomerGroupResponseSchema = z
  .object({ customer_group: AdminCustomerGroupSchema })
  .meta({ description: "The customer group's details." })
  .meta({ ref: 'AdminCustomerGroupResponse' })

export type AdminCustomerGroupResponse = z.infer<typeof AdminCustomerGroupResponseSchema>

export const AdminCustomerInGroupFiltersSchema = z
  .object({
    id: z
      .xor([
        z.string().meta({ description: "Filter by a customer's ID." }),
        z
          .array(z.string().meta({ description: "A customer's ID." }))
          .meta({ description: 'Filter by customer IDs.' }),
      ])
      .exactOptional(),
    email: z
      .xor([
        z.email().meta({ description: "Filter by a customer's email." }),
        z
          .array(z.email().meta({ description: "A customer's email." }))
          .meta({ description: 'Filter by customer emails.' }),
        z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by exact matches' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Apply filters on the customer's email." }),
      ])
      .exactOptional(),
    default_billing_address_id: z
      .xor([
        z
          .string()
          .meta({ description: "Filter by the ID of a customer's default billing address." }),
        z
          .array(
            z.string().meta({ description: "The ID of a customer's default billing address." }),
          )
          .meta({ description: "Filter by the IDs of a customers' default billing address." }),
      ])
      .exactOptional(),
    default_shipping_address_id: z
      .xor([
        z
          .string()
          .meta({ description: "Filter by the ID of a customer's default shipping address." }),
        z
          .array(
            z.string().meta({ description: "The ID of a customer's default shipping address." }),
          )
          .meta({ description: "Filter by the IDs of a customers' default shipping address." }),
      ])
      .exactOptional(),
    company_name: z
      .xor([
        z.string().meta({ description: "Filter by a customer's company name." }),
        z
          .array(z.string().meta({ description: 'A company name.' }))
          .meta({ description: "Filter by customers' company names." }),
      ])
      .exactOptional(),
    first_name: z
      .xor([
        z.string().meta({ description: "Filter by a customer's first name." }),
        z
          .array(z.string().meta({ description: 'A first name.' }))
          .meta({ description: "Filter by customers' first names." }),
      ])
      .exactOptional(),
    last_name: z
      .xor([
        z.string().meta({ description: "Filter by a customer's last name." }),
        z
          .array(z.string().meta({ description: 'A last name.' }))
          .meta({ description: "Filter by customers' last names." }),
      ])
      .exactOptional(),
    created_by: z
      .xor([
        z
          .string()
          .meta({
            description:
              'Filter by the ID of a user to retrieve the groups of the customers they created.',
          }),
        z
          .array(z.string().meta({ description: "A user's ID." }))
          .meta({
            description:
              'Filter by the ID of users to retrieve the groups of the customers they created.',
          }),
      ])
      .exactOptional(),
    created_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by exact matches' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter the customer's creation date." })
      .exactOptional(),
    updated_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by an exact match.' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter the customer's update date." })
      .exactOptional(),
    deleted_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by an exact match.' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter the customer's deletion date." })
      .exactOptional(),
  })
  .meta({ description: 'Filters to apply on customers to retrieve their groups.' })
  .meta({ ref: 'AdminCustomerInGroupFilters' })

export type AdminCustomerInGroupFilters = z.infer<typeof AdminCustomerInGroupFiltersSchema>

export const AdminCustomerResponseSchema = z
  .object({ customer: AdminCustomerSchema })
  .meta({ description: "The customer's details." })
  .meta({ ref: 'AdminCustomerResponse' })

export type AdminCustomerResponse = z.infer<typeof AdminCustomerResponseSchema>

export const AdminDebitStoreCreditAccountParamsSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description:
          "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
      }),
    note: z
      .string()
      .meta({ description: 'An additional note to add to the store credit transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of debiting a store credit account.' })
  .meta({ ref: 'AdminDebitStoreCreditAccountParams' })

export type AdminDebitStoreCreditAccountParams = z.infer<
  typeof AdminDebitStoreCreditAccountParamsSchema
>

export const AdminDeletePaymentCollectionResponseSchema = z
  .object({
    id: z.string().meta({ description: "The payment collection's ID." }),
    object: z
      .string()
      .default('payment-collection')
      .meta({ description: 'The name of the object that was deleted.' }),
    deleted: z.boolean().meta({ description: 'Whether the object was deleted.' }),
  })
  .meta({ description: 'The result of deleting the payment collection.' })
  .meta({ ref: 'AdminDeletePaymentCollectionResponse' })

export type AdminDeletePaymentCollectionResponse = z.infer<
  typeof AdminDeletePaymentCollectionResponseSchema
>

export const AdminDismissItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the item in the order.' }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: 'The items details.' })
      .exactOptional(),
  })
  .meta({ description: 'The items details.' })
  .meta({ ref: 'AdminDismissItems' })

export type AdminDismissItems = z.infer<typeof AdminDismissItemsSchema>

export const AdminDraftOrderSchema = z
  .object({
    payment_collections: z
      .array(AdminPaymentCollectionSchema)
      .meta({ description: "The draft order's payment collections." }),
    fulfillments: z
      .array(AdminOrderFulfillmentSchema)
      .meta({ description: "The draft order's fulfillments." })
      .exactOptional(),
    sales_channel: AdminSalesChannelSchema.exactOptional(),
    customer: AdminCustomerSchema.exactOptional(),
    shipping_address: AdminOrderAddressSchema.exactOptional(),
    billing_address: AdminOrderAddressSchema.exactOptional(),
    items: z.array(AdminOrderLineItemSchema).meta({ description: "The draft order's items." }),
    shipping_methods: z
      .array(AdminOrderShippingMethodSchema)
      .meta({ description: "The draft order's shipping methods." }),
    status: z.string().meta({ description: "The draft order's status." }),
    currency_code: z
      .string()
      .meta({ description: "The draft order's currency code.", examples: ['usd'] }),
    id: z.string().meta({ description: "The draft order's ID." }),
    version: z.number().meta({ description: "The draft order's version." }),
    region_id: z
      .string()
      .meta({ description: 'The ID of the region associated with the draft order.' }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the draft order belongs to.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel that the draft order is placed in.' }),
    email: z.email().meta({ description: 'The customer email associated with the draft order.' }),
    display_id: z.number().meta({ description: "The draft order's display ID." }).exactOptional(),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The draft order's payment status." }),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The draft order's fulfillment status." }),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The draft order's transactions." })
      .exactOptional(),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The draft order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the draft order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the draft order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description: "The total of the draft order's items including taxes, excluding promotions.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description: "The total of the draft order's items excluding taxes, including promotions.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The tax total of the draft order's items excluding promotions." }),
    item_total: z
      .number()
      .meta({
        description: "The total of the draft order's items including taxes and promotions.",
      }),
    item_subtotal: z
      .number()
      .meta({
        description: "The total of the draft order's items excluding taxes, including promotions.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The tax total of the draft order's items including promotions." }),
    original_total: z
      .number()
      .meta({ description: "The draft order's total excluding promotions, including taxes." }),
    original_subtotal: z
      .number()
      .meta({ description: "The draft order's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The draft order's tax total, excluding promotions." }),
    total: z
      .number()
      .meta({ description: "The draft order's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The draft order's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: "The draft order's tax total including promotions." }),
    discount_total: z
      .number()
      .meta({ description: "The draft order's discount or promotions total." }),
    discount_tax_total: z
      .number()
      .meta({ description: "The tax total of draft order's discount or promotion." }),
    gift_card_total: z.number().meta({ description: "The draft order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The tax total of the draft order's gift card." }),
    shipping_total: z
      .number()
      .meta({ description: "The draft order's shipping total including taxes and promotions." }),
    shipping_subtotal: z
      .number()
      .meta({
        description: "The draft order's shipping total excluding taxes, including promotions.",
      }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The tax total of the draft order's shipping." }),
    original_shipping_total: z
      .number()
      .meta({
        description: "The draft order's shipping total including taxes, excluding promotions.",
      }),
    original_shipping_subtotal: z
      .number()
      .meta({
        description: "The draft order's shipping total excluding taxes, including promotions.",
      }),
    original_shipping_tax_total: z
      .number()
      .meta({ description: "The tax total of the draft order's shipping excluding promotions." }),
    region: AdminRegionSchema.exactOptional(),
    credit_lines: z
      .array(OrderCreditLineSchema)
      .meta({ description: "The draft order's credit lines." })
      .exactOptional(),
    credit_line_total: z.number().meta({ description: "The draft order's credit line total." }),
    item_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the draft order's items." }),
    shipping_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the draft order's shipping." }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the draft order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The draft order's details." })
  .meta({ ref: 'AdminDraftOrder' })

export type AdminDraftOrder = z.infer<typeof AdminDraftOrderSchema>

export const AdminDraftOrderListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items retrieved.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total count of items available.' }),
    draft_orders: z.array(AdminDraftOrderSchema).meta({ description: 'The list of draft orders.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The list of draft orders with pagination fields.' })
  .meta({ ref: 'AdminDraftOrderListResponse' })

export type AdminDraftOrderListResponse = z.infer<typeof AdminDraftOrderListResponseSchema>

export const AdminDraftOrderParamsSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The parameters for retrieving draft orders.' })
  .meta({ ref: 'AdminDraftOrderParams' })

export type AdminDraftOrderParams = z.infer<typeof AdminDraftOrderParamsSchema>

export const AdminDraftOrderPreviewSchema = z
  .object({
    return_requested_total: z.number().meta({ description: 'The total of the requested return.' }),
    order_change: AdminOrderChangeSchema,
    items: z.array(AdminOrderLinePreviewSchema).meta({ description: "The order's items." }),
    shipping_methods: z
      .array(
        z.intersection(
          BaseOrderShippingMethodSchema,
          z
            .object({
              actions: z
                .array(BaseOrderChangeActionSchema)
                .meta({ description: 'The actions applied on the shipping method.' })
                .exactOptional(),
            })
            .meta({ description: "The shipping method's details." }),
        ),
      )
      .meta({ description: "The order's shipping methods." })
      .exactOptional(),
    currency_code: z.string().meta({ description: "The order's currency code." }),
    version: z.number().meta({ description: "The order's version when this preview is applied." }),
    id: z.string().meta({ description: "The order's ID." }),
    region_id: z.string().meta({ description: "The ID of the order's associated region." }),
    customer_id: z.string().meta({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel that the order was placed in.' }),
    email: z.email().meta({ description: 'The email of the customer that placed the order.' }),
    display_id: z.number().meta({ description: "The order's display ID." }).exactOptional(),
    shipping_address: AdminOrderAddressSchema.exactOptional(),
    billing_address: AdminOrderAddressSchema.exactOptional(),
    payment_collections: z
      .array(AdminPaymentCollectionSchema)
      .meta({ description: "The order's payment collections." }),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The order's payment status." }),
    fulfillments: z
      .array(AdminOrderFulfillmentSchema)
      .meta({ description: "The order's fulfillments." })
      .exactOptional(),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The order's fulfillment status." }),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description: "The total of the order's items including taxes, excluding promotions.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items excluding promotions." }),
    item_total: z
      .number()
      .meta({ description: "The total of the order's items including taxes and promotions." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The total of the order's items excluding taxes, including promotions.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's items including promotions." }),
    original_total: z
      .number()
      .meta({ description: "The order's total excluding promotions, including taxes." }),
    original_subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The order's tax total, excluding promotions." }),
    total: z.number().meta({ description: "The order's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The order's total excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: "The order's tax total including promotions." }),
    discount_total: z.number().meta({ description: "The order's discount or promotions total." }),
    discount_tax_total: z
      .number()
      .meta({ description: "The tax total of order's discount or promotion." }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's gift card." }),
    shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes and promotions." }),
    shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    shipping_tax_total: z.number().meta({ description: "The tax total of the order's shipping." }),
    original_shipping_total: z
      .number()
      .meta({ description: "The order's shipping total including taxes, excluding promotions." }),
    original_shipping_subtotal: z
      .number()
      .meta({ description: "The order's shipping total excluding taxes, including promotions." }),
    original_shipping_tax_total: z
      .number()
      .meta({ description: "The tax total of the order's shipping excluding promotions." }),
    customer: AdminCustomerSchema.exactOptional(),
    sales_channel: AdminSalesChannelSchema.exactOptional(),
    status: z.string().meta({ description: "The order's status." }),
    region: AdminRegionSchema.exactOptional(),
    credit_lines: z
      .array(OrderCreditLineSchema)
      .meta({ description: "The order preview's credit lines." })
      .exactOptional(),
    credit_line_total: z
      .number()
      .meta({ description: "The draft order preview's credit line total." }),
    item_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the draft order's items." }),
    shipping_discount_total: z
      .number()
      .meta({ description: "The total discount amount applied on the draft order's shipping." }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the draft order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The draft order preview's details." })
  .meta({ ref: 'AdminDraftOrderPreview' })

export type AdminDraftOrderPreview = z.infer<typeof AdminDraftOrderPreviewSchema>

export const AdminDraftOrderPreviewResponseSchema = z
  .object({ draft_order_preview: AdminDraftOrderPreviewSchema })
  .meta({ description: 'The details of the preview on the draft order.' })
  .meta({ ref: 'AdminDraftOrderPreviewResponse' })

export type AdminDraftOrderPreviewResponse = z.infer<typeof AdminDraftOrderPreviewResponseSchema>

export const AdminDraftOrderResponseSchema = z
  .object({ draft_order: AdminDraftOrderSchema })
  .meta({ description: "The draft order's details." })
  .meta({ ref: 'AdminDraftOrderResponse' })

export type AdminDraftOrderResponse = z.infer<typeof AdminDraftOrderResponseSchema>

export const AdminEntityInfoSchema = z
  .object({
    name: z.string().meta({ description: "The entity's name." }),
    pluralName: z.string().meta({ description: "The entity's plural name." }),
    module: z.string().meta({ description: 'The module the entity belongs to.' }),
    propertyCount: z.number().meta({ description: 'The number of properties the entity has.' }),
    hasOverrides: z.boolean().meta({ description: 'Whether the entity has overrides.' }),
  })
  .meta({ description: 'The details of an entity.' })
  .meta({ ref: 'AdminEntityInfo' })

export type AdminEntityInfo = z.infer<typeof AdminEntityInfoSchema>

export const AdminEntityListResponseSchema = z
  .object({
    entities: z.array(AdminEntityInfoSchema).meta({ description: 'The list of entities.' }),
  })
  .meta({ description: 'The list of entities in the view.' })
  .meta({ ref: 'AdminEntityListResponse' })

export type AdminEntityListResponse = z.infer<typeof AdminEntityListResponseSchema>

export const AdminExchangeAddOutboundShippingSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({ description: 'Set a custom amount for the shipping method.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed by admin users only.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The outbound shipping method's details." })
  .meta({ ref: 'AdminExchangeAddOutboundShipping' })

export type AdminExchangeAddOutboundShipping = z.infer<
  typeof AdminExchangeAddOutboundShippingSchema
>

export const AdminExchangeDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The exchange's ID." }),
    object: z.string().default('exchange').meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the exchange was deleted.' }),
  })
  .meta({ description: 'The details of deleting an exchange.' })
  .meta({ ref: 'AdminExchangeDeleteResponse' })

export type AdminExchangeDeleteResponse = z.infer<typeof AdminExchangeDeleteResponseSchema>

export const AdminExchangeOrderResponseSchema = z
  .object({ order: OrderSchema, exchange: AdminExchangeSchema })
  .meta({ description: "The exchange's details." })
  .meta({ ref: 'AdminExchangeOrderResponse' })

export type AdminExchangeOrderResponse = z.infer<typeof AdminExchangeOrderResponseSchema>

export const AdminExchangePreviewResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema, exchange: AdminExchangeSchema })
  .meta({ description: 'A preview of the order once the exchange is applied.' })
  .meta({ ref: 'AdminExchangePreviewResponse' })

export type AdminExchangePreviewResponse = z.infer<typeof AdminExchangePreviewResponseSchema>

export const AdminExchangeRequestResponseSchema = z
  .object({
    return: AdminReturnSchema,
    order_preview: AdminOrderPreviewSchema,
    exchange: AdminExchangeSchema,
  })
  .meta({ description: 'The details of a requested exchange.' })
  .meta({ ref: 'AdminExchangeRequestResponse' })

export type AdminExchangeRequestResponse = z.infer<typeof AdminExchangeRequestResponseSchema>

export const AdminExchangeResponseSchema = z
  .object({ exchange: AdminExchangeSchema })
  .meta({ description: "The exchange's details." })
  .meta({ ref: 'AdminExchangeResponse' })

export type AdminExchangeResponse = z.infer<typeof AdminExchangeResponseSchema>

export const AdminExchangeReturnResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema })
  .meta({ description: "The details of an exchange's return." })
  .meta({ ref: 'AdminExchangeReturnResponse' })

export type AdminExchangeReturnResponse = z.infer<typeof AdminExchangeReturnResponseSchema>

export const AdminExchangeUpdateInboundShippingSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: "The shipping method's custom amount." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed by admin users only.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the shipping method to update.' })
  .meta({ ref: 'AdminExchangeUpdateInboundShipping' })

export type AdminExchangeUpdateInboundShipping = z.infer<
  typeof AdminExchangeUpdateInboundShippingSchema
>

export const AdminExchangeUpdateOutboundShippingSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: "The shipping method's custom amount." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed by admin users only.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the shipping method to update.' })
  .meta({ ref: 'AdminExchangeUpdateOutboundShipping' })

export type AdminExchangeUpdateOutboundShipping = z.infer<
  typeof AdminExchangeUpdateOutboundShippingSchema
>

export const AdminExportCustomerRequestSchema = z
  .object({
    format: z
      .enum(['csv', 'json'])
      .meta({ description: 'The format of the exported file. Defaults to `json`.' })
      .exactOptional(),
    batch_size: z
      .xor([
        z
          .string()
          .meta({
            description:
              'The number of customers to retrieve in each batch while generating the export.',
          }),
        z
          .number()
          .meta({
            description:
              'The number of customers to retrieve in each batch while generating the export.',
          }),
      ])
      .exactOptional(),
  })
  .meta({ description: 'The details of the customer export.' })
  .meta({ ref: 'AdminExportCustomerRequest' })

export type AdminExportCustomerRequest = z.infer<typeof AdminExportCustomerRequestSchema>

export const AdminExportCustomerResponseSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({ description: "The ID of the export customer workflow's transaction." }),
  })
  .meta({ description: "The details of the customer export's workflow execution." })
  .meta({ ref: 'AdminExportCustomerResponse' })

export type AdminExportCustomerResponse = z.infer<typeof AdminExportCustomerResponseSchema>

export const AdminExportInventoryItemResponseSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({
        description:
          "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
      }),
  })
  .meta({ description: 'The response for initiating an export inventory items workflow.' })
  .meta({ ref: 'AdminExportInventoryItemResponse' })

export type AdminExportInventoryItemResponse = z.infer<
  typeof AdminExportInventoryItemResponseSchema
>

export const AdminExportOrderResponseSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({
        description:
          "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
      }),
  })
  .meta({ description: 'The details of the order export.' })
  .meta({ ref: 'AdminExportOrderResponse' })

export type AdminExportOrderResponse = z.infer<typeof AdminExportOrderResponseSchema>

export const AdminExportProductResponseSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({
        description:
          "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
      }),
  })
  .meta({ description: 'The details of the product export.' })
  .meta({ ref: 'AdminExportProductResponse' })

export type AdminExportProductResponse = z.infer<typeof AdminExportProductResponseSchema>

export const AdminFileSchema = z
  .object({
    id: z.string().meta({ description: "The file's ID." }),
    url: z.string().meta({ description: "The file's URL." }),
  })
  .meta({ description: "A file's details." })
  .meta({ ref: 'AdminFile' })

export type AdminFile = z.infer<typeof AdminFileSchema>

export const AdminFileListResponseSchema = z
  .object({ files: z.array(AdminFileSchema).meta({ description: 'The list of uploaded files.' }) })
  .meta({ description: 'The list of uploaded files.' })
  .meta({ ref: 'AdminFileListResponse' })

export type AdminFileListResponse = z.infer<typeof AdminFileListResponseSchema>

export const AdminFileResponseSchema = z
  .object({ file: AdminFileSchema })
  .meta({ description: "A file's details." })
  .meta({ ref: 'AdminFileResponse' })

export type AdminFileResponse = z.infer<typeof AdminFileResponseSchema>

export const AdminFulfillmentProviderSchema = z
  .object({
    id: z.string().meta({ description: "The provider's ID." }),
    is_enabled: z.boolean().meta({ description: "The provider's is enabled." }),
  })
  .meta({ description: "The fulfillment provider's details." })
  .meta({ ref: 'AdminFulfillmentProvider' })

export type AdminFulfillmentProvider = z.infer<typeof AdminFulfillmentProviderSchema>

export const AdminFulfillmentAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    fulfillment_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment that the address belongs to.' }),
    company: z.string().meta({ description: "The address's company." }),
    first_name: z.string().meta({ description: "The address's first name." }),
    last_name: z.string().meta({ description: "The address's last name." }),
    address_1: z.string().meta({ description: "The address's first line." }),
    address_2: z.string().meta({ description: "The address's second line." }),
    city: z.string().meta({ description: "The address's city." }),
    country_code: z.string().meta({ description: "The address's country code." }),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    postal_code: z.string().meta({ description: "The address's postal code." }),
    phone: z.string().meta({ description: "The address's phone." }),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was deleted.' }),
  })
  .meta({ description: "An address's details." })
  .meta({ ref: 'AdminFulfillmentAddress' })

export type AdminFulfillmentAddress = z.infer<typeof AdminFulfillmentAddressSchema>

export const AdminFulfillmentItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    quantity: z.number().meta({ description: "The item's quantity to be fulfilled." }),
    sku: z.string().meta({ description: "The item's SKU." }),
    barcode: z.string().meta({ description: "The item's barcode." }),
    line_item_id: z
      .string()
      .meta({ description: "The ID of the order's line item to be fulfilled." }),
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item of the underlying product variant.' }),
    fulfillment_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment the item belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was deleted.' }),
  })
  .meta({ description: "The details of a fulfillment's item." })
  .meta({ ref: 'AdminFulfillmentItem' })

export type AdminFulfillmentItem = z.infer<typeof AdminFulfillmentItemSchema>

export const AdminFulfillmentLabelSchema = z
  .object({
    id: z.string().meta({ description: "The label's ID." }),
    tracking_number: z.string().meta({ description: "The label's tracking number." }),
    tracking_url: z.string().meta({ description: "The label's tracking URL." }),
    label_url: z.string().meta({ description: "The label's URL." }),
    fulfillment_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment the label is associated with.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the label was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the label was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the label was deleted.' }),
  })
  .meta({ description: "The details of a fulfillmet's shipment label." })
  .meta({ ref: 'AdminFulfillmentLabel' })

export type AdminFulfillmentLabel = z.infer<typeof AdminFulfillmentLabelSchema>

export const AdminFulfillmentSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment's ID." }),
    location_id: z
      .string()
      .meta({ description: "The ID of the location the fulfillment's items are shipped from." }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider handling this fulfillment.' }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this fulfillment is created for.' }),
    provider: AdminFulfillmentProviderSchema,
    delivery_address: AdminFulfillmentAddressSchema,
    items: z.array(AdminFulfillmentItemSchema).meta({ description: "The fulfillment's items." }),
    labels: z
      .array(AdminFulfillmentLabelSchema)
      .meta({ description: "The fulfillment's shipment labels." }),
    packed_at: z.string().meta({ description: 'The date the fulfillment was packed at.' }),
    shipped_at: z.string().meta({ description: 'The date the fulfillment was shipped at.' }),
    delivered_at: z.string().meta({ description: 'The date the fulfillment was delivered at.' }),
    canceled_at: z.string().meta({ description: 'The date the fulfillment was canceled at.' }),
    data: z
      .object({})
      .meta({
        description:
          "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was created at.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was updated at.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was deleted at.' }),
  })
  .meta({ description: "The fulfillment's details." })
  .meta({ ref: 'AdminFulfillment' })

export type AdminFulfillment = z.infer<typeof AdminFulfillmentSchema>

export const AdminFulfillmentProviderListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total count of items.' }),
    fulfillment_providers: z
      .array(AdminFulfillmentProviderSchema)
      .meta({ description: 'The list of fulfillment providers.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of fulfillment providers.' })
  .meta({ ref: 'AdminFulfillmentProviderListResponse' })

export type AdminFulfillmentProviderListResponse = z.infer<
  typeof AdminFulfillmentProviderListResponseSchema
>

export const AdminFulfillmentProviderOptionSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment option's ID." }),
    is_return: z
      .boolean()
      .meta({ description: 'Whether the fulfillment option is used for returns.' }),
  })
  .meta({ description: "The fulfillment option's details." })
  .meta({ ref: 'AdminFulfillmentProviderOption' })

export type AdminFulfillmentProviderOption = z.infer<typeof AdminFulfillmentProviderOptionSchema>

export const AdminFulfillmentProviderOptionsListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    fulfillment_options: z
      .array(AdminFulfillmentProviderOptionSchema)
      .meta({ description: 'The list of fulfillment options.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of fulfillment options.' })
  .meta({ ref: 'AdminFulfillmentProviderOptionsListResponse' })

export type AdminFulfillmentProviderOptionsListResponse = z.infer<
  typeof AdminFulfillmentProviderOptionsListResponseSchema
>

export const AdminFulfillmentResponseSchema = z
  .object({ fulfillment: AdminFulfillmentSchema })
  .meta({ description: "A fulfillment's details." })
  .meta({ ref: 'AdminFulfillmentResponse' })

export type AdminFulfillmentResponse = z.infer<typeof AdminFulfillmentResponseSchema>

export const AdminStockLocationAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    address_1: z.string().meta({ description: "The address's first line." }),
    address_2: z.string().meta({ description: "The address's second line." }),
    company: z.string().meta({ description: "The address's company." }),
    country_code: z.string().meta({ description: "The address's country code.", examples: ['us'] }),
    city: z.string().meta({ description: "The address's city." }),
    phone: z.string().meta({ description: "The address's phone." }),
    postal_code: z.string().meta({ description: "The address's postal code." }),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    metadata: z.object({}).meta({ description: "The address's metadata." }),
  })
  .meta({ description: 'The details of the stock location address.' })
  .meta({ ref: 'AdminStockLocationAddress' })

export type AdminStockLocationAddress = z.infer<typeof AdminStockLocationAddressSchema>

export const AdminStockLocationSchema = z
  .object({
    id: z.string().meta({ description: "The location's ID." }),
    name: z.string().meta({ description: "The location's name." }),
    address_id: z.string().meta({ description: 'The ID of the associated address.' }),
    address: AdminStockLocationAddressSchema.exactOptional(),
    sales_channels: z
      .array(AdminSalesChannelSchema)
      .meta({ description: 'The sales channels associated with the location.' })
      .exactOptional(),
    fulfillment_providers: z
      .array(AdminFulfillmentProviderSchema)
      .meta({ description: 'The fulfillment providers associated with the location.' })
      .exactOptional(),
    fulfillment_sets: z
      .array(z.object({}))
      .meta({ description: 'The fulfillment sets associated with the location.' })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }),
  })
  .meta({ description: "The stock location's details." })
  .meta({ ref: 'AdminStockLocation' })

export type AdminStockLocation = z.infer<typeof AdminStockLocationSchema>

export const AdminGeoZoneSchema = z
  .object({
    id: z.string().meta({ description: "The geo zone's ID." }),
    type: z
      .enum(['country', 'province', 'city', 'zip'])
      .meta({ description: "The geo zone's type." }),
    country_code: z.string().meta({ description: "The geo zone's country code." }),
    province_code: z
      .string()
      .meta({
        description: "The geo zone's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    city: z.string().meta({ description: "The geo zone's city." }),
    postal_expression: z.object({}).meta({ description: "The geo zone's postal expression." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The geo zone's created at." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The geo zone's updated at." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The geo zone's deleted at." }),
  })
  .meta({ description: "The geo zone's geo zones." })
  .meta({ ref: 'AdminGeoZone' })

export type AdminGeoZone = z.infer<typeof AdminGeoZoneSchema>

export const AdminShippingOptionTypeSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option's ID." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was deleted.' }),
    label: z.string().meta({ description: "The type's label." }),
    description: z.string().meta({ description: "The type's description." }),
    code: z.string().meta({ description: "The type's code." }),
    shipping_option_id: z.string().meta({ description: "The type's shipping option id." }),
  })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'AdminShippingOptionType' })

export type AdminShippingOptionType = z.infer<typeof AdminShippingOptionTypeSchema>

export const AdminShippingOptionRuleSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option rule's ID." }),
    attribute: z
      .string()
      .meta({ description: "The shipping option rule's attribute.", examples: ['is_return'] }),
    operator: z
      .enum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'])
      .meta({ description: "The rule's operator." }),
    value: z.xor([
      z.string().meta({ description: "The shipping option rule's value.", examples: ['true'] }),
      z
        .array(
          z
            .string()
            .meta({ description: 'A value of the shipping option rule.', examples: ['true'] }),
        )
        .meta({ description: "The shipping option rule's values." }),
    ]),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this rule is for.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option rule was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option rule was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option rule was deleted.' }),
  })
  .meta({ description: "The shipping option rule's details." })
  .meta({ ref: 'AdminShippingOptionRule' })

export type AdminShippingOptionRule = z.infer<typeof AdminShippingOptionRuleSchema>

export const AdminShippingOptionPriceRuleSchema = z
  .object({
    id: z.string().meta({ description: "The price rule's ID." }),
    value: z
      .xor([
        z.string().meta({ description: "The price rule's value." }),
        z.number().meta({ description: "The price rule's value." }),
      ])
      .meta({ description: "The price rule's value." }),
    operator: z
      .enum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'])
      .meta({ description: "The price rule's operator." }),
    attribute: z.string().meta({ description: "The price rule's attribute." }),
    price_id: z.string().meta({ description: 'The ID of the price this rule applies to.' }),
    priority: z.number().meta({ description: "The price rule's priority." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price rule was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price rule was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price rule was deleted.' }),
  })
  .meta({ description: "The details of a shipping option price's rule." })
  .meta({ ref: 'AdminShippingOptionPriceRule' })

export type AdminShippingOptionPriceRule = z.infer<typeof AdminShippingOptionPriceRuleSchema>

export const AdminShippingOptionPriceSchema = z
  .object({
    price_rules: z
      .array(AdminShippingOptionPriceRuleSchema)
      .meta({ description: "The price's rules." }),
    rules_count: z.number().meta({ description: 'The number of rules the price has.' }),
    id: z.string().meta({ description: "The price's ID." }),
    title: z.string().meta({ description: "The price's title." }),
    currency_code: z
      .string()
      .meta({ description: "The price's currency code.", examples: ['usd'] }),
    amount: z.number().meta({ description: "The price's amount." }),
    raw_amount: z.object({}).meta({ description: "The price's raw amount." }),
    min_quantity: z
      .number()
      .meta({ description: 'The minimum quantity required in the cart for this price to apply.' }),
    max_quantity: z
      .number()
      .meta({
        description:
          "The maximum quantity that the cart's items must not surpass for this price to apply.",
      }),
    price_set_id: z
      .string()
      .meta({ description: 'The ID of the price set this price belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was deleted.' }),
  })
  .meta({ description: "The details of the shipping option's price." })
  .meta({ ref: 'AdminShippingOptionPrice' })

export type AdminShippingOptionPrice = z.infer<typeof AdminShippingOptionPriceSchema>

export const AdminShippingOptionSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option's ID." }),
    name: z.string().meta({ description: "The shipping option's name." }),
    price_type: z
      .enum(['calculated', 'flat'])
      .meta({
        description:
          "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      }),
    service_zone_id: z
      .string()
      .meta({ description: 'The ID of the service zone this option belongs to.' }),
    service_zone: z.object({}),
    provider_id: z
      .string()
      .meta({
        description:
          'The ID of the provider handling fulfillments created from this shipping option.',
      }),
    provider: AdminFulfillmentProviderSchema,
    shipping_option_type_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option type.' }),
    type: AdminShippingOptionTypeSchema,
    shipping_profile_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping profile.' }),
    shipping_profile: AdminShippingProfileSchema,
    rules: z
      .array(AdminShippingOptionRuleSchema)
      .meta({ description: "The shipping option's rules." }),
    prices: z
      .array(AdminShippingOptionPriceSchema)
      .meta({
        description:
          "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
      }),
    data: z
      .object({})
      .meta({
        description:
          "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping option was deleted.' }),
  })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'AdminShippingOption' })

export type AdminShippingOption = z.infer<typeof AdminShippingOptionSchema>

export const AdminServiceZoneSchema = z
  .object({
    id: z.string().meta({ description: "The service zone's ID." }),
    name: z.string().meta({ description: "The service zone's name." }),
    fulfillment_set_id: z.string().meta({ description: "The service zone's fulfillment set id." }),
    fulfillment_set: z.object({}),
    geo_zones: z.array(AdminGeoZoneSchema).meta({ description: "The service zone's geo zones." }),
    shipping_options: z
      .array(AdminShippingOptionSchema)
      .meta({ description: "The service zone's shipping options." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The service zone's created at." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The service zone's updated at." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The service zone's deleted at." }),
  })
  .meta({ description: "The shipping option's service zone." })
  .meta({ ref: 'AdminServiceZone' })

export type AdminServiceZone = z.infer<typeof AdminServiceZoneSchema>

export const AdminFulfillmentSetSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment set's ID." }),
    name: z.string().meta({ description: "The fulfillment set's name." }),
    type: z.string().meta({ description: "The fulfillment set's type." }),
    location: AdminStockLocationSchema,
    service_zones: z
      .array(AdminServiceZoneSchema)
      .meta({ description: "The fulfillment set's service zones." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The fulfillment set's created at." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The fulfillment set's updated at." }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The fulfillment set's deleted at." }),
  })
  .meta({ description: "The service zone's fulfillment set." })
  .meta({ ref: 'AdminFulfillmentSet' })

export type AdminFulfillmentSet = z.infer<typeof AdminFulfillmentSetSchema>

export const AdminFulfillmentSetDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment set's ID." }),
    object: z
      .string()
      .default('fulfillment_set')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the fulfillment set was deleted.' }),
  })
  .meta({ description: 'The deletion details.' })
  .meta({ ref: 'AdminFulfillmentSetDeleteResponse' })

export type AdminFulfillmentSetDeleteResponse = z.infer<
  typeof AdminFulfillmentSetDeleteResponseSchema
>

export const AdminFulfillmentSetResponseSchema = z
  .object({ fulfillment_set: AdminFulfillmentSetSchema })
  .meta({ description: "The fulfillment set's details." })
  .meta({ ref: 'AdminFulfillmentSetResponse' })

export type AdminFulfillmentSetResponse = z.infer<typeof AdminFulfillmentSetResponseSchema>

export const AdminGetInviteAcceptParamsSchema = z
  .object({
    email: z.email().meta({ description: "The invite's email." }).exactOptional(),
    first_name: z.string().meta({ description: "The invited user's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The invited user's last name." }).exactOptional(),
  })
  .meta({ description: 'The details of the user to be created.' })
  .meta({ ref: 'AdminGetInviteAcceptParams' })

export type AdminGetInviteAcceptParams = z.infer<typeof AdminGetInviteAcceptParamsSchema>

export const AdminGiftCardSchema = z
  .object({
    line_item: AdminOrderLineItemSchema,
    customer: AdminCustomerSchema,
    id: z.string().meta({ description: "The gift card's ID." }),
    code: z.string().meta({ description: "The gift card's code." }),
    status: z.enum(['pending', 'redeemed']).meta({ description: "The gift card's status." }),
    value: z.number().meta({ description: "The gift card's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The gift card's currency code.", examples: ['usd'] }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer associated with the gift card.' }),
    reference_id: z.string().meta({ description: "The gift card's reference ID." }),
    note: z.string().meta({ description: "The gift card's note." }),
    reference: z.string().meta({ description: "The gift card's reference." }),
    expires_at: z.string().meta({ description: 'The date the gift card expires at.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the gift card was created at.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the gift card was updated at.' }),
  })
  .meta({ description: "The gift card's details." })
  .meta({ ref: 'AdminGiftCard' })

export type AdminGiftCard = z.infer<typeof AdminGiftCardSchema>

export const AdminGiftCardResponseSchema = z
  .object({ gift_card: AdminGiftCardSchema })
  .meta({ description: "The gift card's details." })
  .meta({ ref: 'AdminGiftCardResponse' })

export type AdminGiftCardResponse = z.infer<typeof AdminGiftCardResponseSchema>

export const AdminGiftCardsResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of gift cards to return.' }),
    offset: z
      .number()
      .meta({ description: 'The number of gift cards to skip before retrieving the results.' }),
    count: z.number().meta({ description: 'The total number of gift cards available.' }),
    gift_cards: z.array(AdminGiftCardSchema).meta({ description: 'The list of gift cards.' }),
    estimate_count: z
      .number()
      .meta({ description: "The gift card's estimate count.", deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of gift cards.' })
  .meta({ ref: 'AdminGiftCardsResponse' })

export type AdminGiftCardsResponse = z.infer<typeof AdminGiftCardsResponseSchema>

export const AdminImportProductRequestSchema = z
  .object({
    file: z
      .object({})
      .meta({
        description: 'A File to upload.',
        externalDocs: {
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File',
          description: 'Learn more about the File API',
        },
      }),
  })
  .meta({ description: "The import's details." })
  .meta({ ref: 'AdminImportProductRequest' })

export type AdminImportProductRequest = z.infer<typeof AdminImportProductRequestSchema>

export const AdminImportProductResponseSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({
        description:
          "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
      }),
    summary: z
      .object({
        toCreate: z
          .number()
          .meta({ description: 'The number of products that will be created by this import.' }),
        toUpdate: z
          .number()
          .meta({ description: 'The number of products that will be updated by this import.' }),
      })
      .meta({ description: "The import's summary." }),
  })
  .meta({ description: "The import process's details." })
  .meta({ ref: 'AdminImportProductResponse' })

export type AdminImportProductResponse = z.infer<typeof AdminImportProductResponseSchema>

export const AdminImportProductsSchema = z
  .object({
    file_key: z
      .string()
      .meta({
        description: 'The name of the file as stored in the configured File Module Provider.',
      }),
    originalname: z.string().meta({ description: "The file's original name." }),
    extension: z.string().meta({ description: "The file's extension.", examples: ['csv'] }),
    size: z.number().meta({ description: "The file's size in bytes." }),
    mime_type: z.string().meta({ description: "The file's mime type.", examples: ['text/csv'] }),
  })
  .meta({ description: "The details of the product's import file." })
  .meta({ ref: 'AdminImportProducts' })

export type AdminImportProducts = z.infer<typeof AdminImportProductsSchema>

export const IndexInfoSchema = z
  .object({
    id: z.string().meta({ description: "The index's ID." }),
    entity: z.string().meta({ description: "The index's entity." }),
    status: z
      .enum(['pending', 'error', 'done', 'processing'])
      .meta({ description: "The index's syncing or ingesting status." }),
    fields: z
      .array(z.string().meta({ description: "The index's fields." }))
      .meta({ description: "The index's fields." }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the index was last updated.' }),
    last_synced_key: z.string().meta({ description: 'The key of the last index sync.' }),
  })
  .meta({ description: "The index's metadata information." })
  .meta({ ref: 'IndexInfo' })

export type IndexInfo = z.infer<typeof IndexInfoSchema>

export const AdminIndexDetailsResponseSchema = z
  .object({ metadata: z.array(IndexInfoSchema).meta({ description: "The index's metadata." }) })
  .meta({ description: "The index's metadata details." })
  .meta({ ref: 'AdminIndexDetailsResponse' })

export type AdminIndexDetailsResponse = z.infer<typeof AdminIndexDetailsResponseSchema>

export const AdminIndexSyncPayloadSchema = z
  .object({
    strategy: z
      .enum(['full', 'reset'])
      .meta({
        description:
          'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
      }),
  })
  .meta({ description: 'The details of the index sync.' })
  .meta({ ref: 'AdminIndexSyncPayload' })

export type AdminIndexSyncPayload = z.infer<typeof AdminIndexSyncPayloadSchema>

export const AdminInitializePaymentSessionSchema = z
  .object({
    provider_id: z
      .string()
      .meta({
        description: 'The ID of the payment provider to initialize the session with.',
        examples: ['pp_stripe_stripe'],
      }),
    data: z
      .object({})
      .meta({
        description: 'Any data necessary for the payment provider to process the payment.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
          description: "Learn more about the payment session's data property",
        },
      })
      .exactOptional(),
  })
  .meta({
    description: 'The details of the payment session to initialize in the payment collection.',
  })
  .meta({ ref: 'AdminInitializePaymentSession' })

export type AdminInitializePaymentSession = z.infer<typeof AdminInitializePaymentSessionSchema>

export const AdminInitiateReceiveReturnSchema = z
  .object({
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    description: z.string().meta({ description: "The return's description." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The return receival details.' })
  .meta({ ref: 'AdminInitiateReceiveReturn' })

export type AdminInitiateReceiveReturn = z.infer<typeof AdminInitiateReceiveReturnSchema>

export const AdminInitiateReturnRequestSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order the return belongs to.' }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the items are returned to.' })
      .exactOptional(),
    description: z.string().meta({ description: "The return's description." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    no_notification: z
      .boolean()
      .meta({
        description: 'Whether to send the customer a notification about the created return.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The return's details." })
  .meta({ ref: 'AdminInitiateReturnRequest' })

export type AdminInitiateReturnRequest = z.infer<typeof AdminInitiateReturnRequestSchema>

export const AdminInventoryItemResponseSchema = z
  .object({ inventory_item: AdminInventoryItemSchema })
  .meta({ description: "The inventory item's details." })
  .meta({ ref: 'AdminInventoryItemResponse' })

export type AdminInventoryItemResponse = z.infer<typeof AdminInventoryItemResponseSchema>

export const AdminRbacPolicySchema = z
  .object({
    id: z.string().meta({ description: "The policy's ID." }),
    key: z.string().meta({ description: "The policy's key." }),
    resource: z
      .string()
      .meta({ description: 'The resource that the policy applies to.', examples: ['product'] }),
    operation: z
      .string()
      .meta({
        description: 'The operation that the policy allows or denies.',
        examples: ['create'],
      }),
    name: z.string().meta({ description: "The policy's name. Used for display purposes." }),
    description: z.string().meta({ description: "The policy's description." }),
    metadata: z
      .object({})
      .meta({ description: 'Key-value pairs that hold additional information about the policy.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the policy was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the policy was last updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the policy was deleted.' }),
  })
  .meta({ description: 'The details of an RBAC policy.' })
  .meta({ ref: 'AdminRbacPolicy' })

export type AdminRbacPolicy = z.infer<typeof AdminRbacPolicySchema>

export const AdminRbacRoleSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the RBAC role.' }),
    name: z.string().meta({ description: 'The name of the RBAC role.' }),
    description: z.string().meta({ description: 'The description of the RBAC role.' }),
    metadata: z
      .object({})
      .meta({
        description: 'Key-value pairs that hold additional information about the RBAC role.',
      }),
    policies: z
      .array(AdminRbacPolicySchema)
      .meta({ description: "The RBAC role's policies." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the RBAC role was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the RBAC role was last updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the RBAC role was deleted.' }),
    scope: z
      .object({
        type: z
          .string()
          .meta({ description: "The type of the scope's entity, such as `organization`." }),
        id: z.string().meta({ description: "The ID of the scope's entity, such as `org_123`." }),
      })
      .meta({ description: 'The scope the role is constrained to, if any.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of an RBAC role.' })
  .meta({ ref: 'AdminRbacRole' })

export type AdminRbacRole = z.infer<typeof AdminRbacRoleSchema>

export const AdminInviteSchema = z
  .object({
    id: z.string().meta({ description: "The invite's ID." }),
    email: z.email().meta({ description: "The invite's email." }),
    accepted: z.boolean().meta({ description: 'Whether the invite has been accepted.' }),
    token: z.string().meta({ description: "The invite's token." }).exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).meta({ description: "The invite's expiry date." }),
    metadata: z
      .object({})
      .meta({
        description: "The invite's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the invite was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the invite was updated.' }),
    rbac_roles: z
      .array(AdminRbacRoleSchema)
      .meta({ description: 'The roles of the invited user.' })
      .exactOptional(),
  })
  .meta({ description: "The invite's details." })
  .meta({ ref: 'AdminInvite' })

export type AdminInvite = z.infer<typeof AdminInviteSchema>

export const AdminInviteResponseSchema = z
  .object({ invite: AdminInviteSchema })
  .meta({ description: "The invite's details." })
  .meta({ ref: 'AdminInviteResponse' })

export type AdminInviteResponse = z.infer<typeof AdminInviteResponseSchema>

export const AdminLayoutConfigurationSchema = z
  .object({
    id: z.string().meta({ description: "The layout configuration's ID." }),
    zone: z.string().meta({ description: "The layout configuration's zone." }),
    user_id: z
      .string()
      .meta({ description: 'The ID of the user who created the layout configuration.' }),
    is_system_default: z
      .boolean()
      .meta({ description: 'Whether the layout configuration is a system default.' }),
    configuration: z
      .object({
        widgets: z
          .record(
            z.string(),
            z.object({
              hidden: z
                .boolean()
                .meta({ description: 'Whether the widget is hidden.' })
                .exactOptional(),
              section: z
                .string()
                .meta({ description: 'The section of the layout where the widget is placed.' })
                .exactOptional(),
              order: z.number().meta({ description: "The widget's order." }).exactOptional(),
            }),
          )
          .meta({
            description:
              "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
          }),
      })
      .meta({ description: "The configuration's details." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the layout configuration was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the layout configuration was last updated.' }),
  })
  .meta({ description: "The layout configuration's details." })
  .meta({ ref: 'AdminLayoutConfiguration' })

export type AdminLayoutConfiguration = z.infer<typeof AdminLayoutConfigurationSchema>

export const AdminLayoutConfigurationResponseSchema = z
  .object({
    personal_configuration: AdminLayoutConfigurationSchema,
    default_configuration: AdminLayoutConfigurationSchema,
    active_scope: z
      .enum(['default', 'personal'])
      .meta({ description: 'The active scope of the layout configuration.' }),
  })
  .meta({ description: 'The details for a layout configuration response.' })
  .meta({ ref: 'AdminLayoutConfigurationResponse' })

export type AdminLayoutConfigurationResponse = z.infer<
  typeof AdminLayoutConfigurationResponseSchema
>

export const AdminLinkPriceListProductsSchema = z
  .object({
    remove: z
      .array(z.string().meta({ description: 'The ID of a product.' }))
      .meta({ description: 'The products to remove from the price list.' })
      .exactOptional(),
  })
  .meta({ description: 'The products removal details.' })
  .meta({ ref: 'AdminLinkPriceListProducts' })

export type AdminLinkPriceListProducts = z.infer<typeof AdminLinkPriceListProductsSchema>

export const AdminLinkProductOptionWithValuesSchema = z
  .object({
    id: z.string().meta({ description: "The option's ID." }),
    value_ids: z
      .array(z.string().meta({ description: "The value's ID." }))
      .meta({ description: 'The values to add to the product.' }),
  })
  .meta({ description: 'The details for linking a product option with its values.' })
  .meta({ ref: 'AdminLinkProductOptionWithValues' })

export type AdminLinkProductOptionWithValues = z.infer<
  typeof AdminLinkProductOptionWithValuesSchema
>

export const AdminUpdateProductOptionValuesSchema = z
  .object({
    product_option_id: z.string().meta({ description: 'The ID of the product option to update.' }),
    add: z
      .array(
        z.xor([
          z.string().meta({ description: 'The value to add to the product option.' }),
          z
            .object({
              value: z.string().meta({ description: 'The value to add to the product option.' }),
            })
            .meta({ description: 'The details of the value to add to the product option.' }),
        ]),
      )
      .meta({ description: 'The values to add to the product option.' })
      .exactOptional(),
    remove: z
      .array(
        z.string().meta({ description: 'The ID of the value to remove from the product option.' }),
      )
      .meta({ description: 'The values to remove from the product option.' })
      .exactOptional(),
  })
  .meta({ description: "The details to update a product option's values." })
  .meta({ ref: 'AdminUpdateProductOptionValues' })

export type AdminUpdateProductOptionValues = z.infer<typeof AdminUpdateProductOptionValuesSchema>

export const AdminLinkProductOptionsSchema = z
  .object({
    add: z
      .array(
        z.xor([
          z.string().meta({ description: 'The details of the product option to add.' }),
          AdminCreateProductOptionSchema,
          AdminLinkProductOptionWithValuesSchema,
        ]),
      )
      .meta({ description: 'The options to add to the product.' })
      .exactOptional(),
    remove: z
      .array(z.string().meta({ description: 'The ID of the product option to remove.' }))
      .meta({ description: 'The IDs of the product options to remove from the product.' })
      .exactOptional(),
    update: z
      .array(AdminUpdateProductOptionValuesSchema)
      .meta({ description: "The product's update." })
      .exactOptional(),
  })
  .meta({ description: 'The details of linking product options to a product.' })
  .meta({ ref: 'AdminLinkProductOptions' })

export type AdminLinkProductOptions = z.infer<typeof AdminLinkProductOptionsSchema>

export const AdminLocaleSchema = z
  .object({
    code: z
      .string()
      .meta({ description: "The locale's code in BCP 47 format.", examples: ['fr-FR'] }),
    name: z.string().meta({ description: "The locale's display name." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time at which the locale was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time at which the locale was last updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time at which the locale was deleted.' }),
  })
  .meta({ description: "The locale's details." })
  .meta({ ref: 'AdminLocale' })

export type AdminLocale = z.infer<typeof AdminLocaleSchema>

export const AdminLocaleListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of locales returned.' }),
    offset: z
      .number()
      .meta({
        description: 'The number of locales skipped before retrieving the returned locales.',
      }),
    count: z.number().meta({ description: 'The total number of locales matching the query.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
    locales: z.array(AdminLocaleSchema).meta({ description: 'The list of locales.' }),
  })
  .meta({ description: 'The list of locales with pagination details.' })
  .meta({ ref: 'AdminLocaleListResponse' })

export type AdminLocaleListResponse = z.infer<typeof AdminLocaleListResponseSchema>

export const AdminLocaleResponseSchema = z
  .object({ locale: AdminLocaleSchema })
  .meta({ description: "The locale's details." })
  .meta({ ref: 'AdminLocaleResponse' })

export type AdminLocaleResponse = z.infer<typeof AdminLocaleResponseSchema>

export const AdminMarkOrderFulfillmentAsDeliveredSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({
        description:
          'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of marking an order fulfillment as delivered.' })
  .meta({ ref: 'AdminMarkOrderFulfillmentAsDelivered' })

export type AdminMarkOrderFulfillmentAsDelivered = z.infer<
  typeof AdminMarkOrderFulfillmentAsDeliveredSchema
>

export const AdminMarkPaymentCollectionAsPaidSchema = z
  .object({
    order_id: z
      .string()
      .meta({ description: 'The ID of the order associated with the payment collection.' }),
    provider_id: z
      .string()
      .meta({
        description:
          'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The payment details.' })
  .meta({ ref: 'AdminMarkPaymentCollectionAsPaid' })

export type AdminMarkPaymentCollectionAsPaid = z.infer<
  typeof AdminMarkPaymentCollectionAsPaidSchema
>

export const AdminModuleSchema = z
  .object({
    key: z
      .string()
      .meta({ description: "The module's key, such as `rbac` or a custom module's name." }),
  })
  .meta({ description: 'A module installed in the Medusa application.' })
  .meta({ ref: 'AdminModule' })

export type AdminModule = z.infer<typeof AdminModuleSchema>

export const AdminModulesListResponseSchema = z
  .object({
    modules: z
      .array(AdminModuleSchema)
      .meta({ description: 'The modules installed in the Medusa application.' }),
  })
  .meta({ description: 'The list of installed modules.' })
  .meta({ ref: 'AdminModulesListResponse' })

export type AdminModulesListResponse = z.infer<typeof AdminModulesListResponseSchema>

export const AdminNotificationSchema = z
  .object({
    id: z.string().meta({ description: "The notification's ID." }),
    to: z
      .string()
      .meta({
        description:
          'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
      }),
    channel: z
      .string()
      .meta({
        description: 'Through which channel is the notification sent through.',
        examples: ['email'],
      }),
    template: z
      .string()
      .meta({
        description:
          "The ID of the template in a third-party service used as the notification's shape.",
      }),
    data: z
      .object({})
      .meta({ description: 'Data payload to send with the notification.' })
      .exactOptional(),
    trigger_type: z
      .string()
      .meta({ description: 'What triggered this notification.', examples: ['order.created'] })
      .exactOptional(),
    resource_id: z
      .string()
      .meta({
        description:
          'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({
        description: 'The type of the resource that triggered the notification.',
        examples: ['order'],
      })
      .exactOptional(),
    receiver_id: z
      .string()
      .meta({ description: "The ID of the user or customer that's receiving this notification." })
      .exactOptional(),
    original_notification_id: z
      .string()
      .meta({ description: 'The ID of the original notification, if this notification is resent.' })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the notification in an external or third-party system.' })
      .exactOptional(),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the provider used to send the notification.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the notification was created.' }),
  })
  .meta({ description: "The notification's details." })
  .meta({ ref: 'AdminNotification' })

export type AdminNotification = z.infer<typeof AdminNotificationSchema>

export const AdminNotificationListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total count of items.' }),
    notifications: z
      .array(AdminNotificationSchema)
      .meta({ description: 'The list of notifications.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of notifications.' })
  .meta({ ref: 'AdminNotificationListResponse' })

export type AdminNotificationListResponse = z.infer<typeof AdminNotificationListResponseSchema>

export const AdminNotificationResponseSchema = z
  .object({ notification: AdminNotificationSchema })
  .meta({ description: "The notification's details." })
  .meta({ ref: 'AdminNotificationResponse' })

export type AdminNotificationResponse = z.infer<typeof AdminNotificationResponseSchema>

export const AdminOrderChangeResponseSchema = z
  .object({ order_change: AdminOrderChangeSchema })
  .meta({ description: 'The details of the order change.' })
  .meta({ ref: 'AdminOrderChangeResponse' })

export type AdminOrderChangeResponse = z.infer<typeof AdminOrderChangeResponseSchema>

export const AdminOrderChangesResponseSchema = z
  .object({
    order_changes: z.array(AdminOrderChangeSchema).meta({ description: "An order's changes." }),
  })
  .meta({ description: "The details of an order's changes." })
  .meta({ ref: 'AdminOrderChangesResponse' })

export type AdminOrderChangesResponse = z.infer<typeof AdminOrderChangesResponseSchema>

export const AdminOrderEditPreviewResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema })
  .meta({ description: 'The preview of an order edit.' })
  .meta({ ref: 'AdminOrderEditPreviewResponse' })

export type AdminOrderEditPreviewResponse = z.infer<typeof AdminOrderEditPreviewResponseSchema>

export const AdminOrderEditResponseSchema = z
  .object({ order_change: AdminOrderChangeSchema })
  .meta({ description: "An order edit's details." })
  .meta({ ref: 'AdminOrderEditResponse' })

export type AdminOrderEditResponse = z.infer<typeof AdminOrderEditResponseSchema>

export const AdminOrderItemSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order this item belongs to.' }),
    item_id: z.string().meta({ description: 'The ID of the associated line item.' }),
    version: z.number().meta({ description: "The order item's version." }),
    history: z
      .object({
        version: z
          .object({
            from: z.number().meta({ description: 'The original version.' }),
            to: z.number().meta({ description: 'The new version.' }),
          })
          .meta({ description: 'The version changes of the item.' }),
      })
      .meta({ description: "The order item's history." }),
    item: AdminOrderLineItemSchema,
  })
  .meta({ description: "The order item's details." })
  .meta({ ref: 'AdminOrderItem' })

export type AdminOrderItem = z.infer<typeof AdminOrderItemSchema>

export const AdminOrderPreviewResponseSchema = z
  .object({ order: AdminOrderPreviewSchema })
  .meta({ description: 'The preview of an order.' })
  .meta({ ref: 'AdminOrderPreviewResponse' })

export type AdminOrderPreviewResponse = z.infer<typeof AdminOrderPreviewResponseSchema>

export const AdminOrderResponseSchema = z
  .object({ order: AdminOrderSchema })
  .meta({ description: "An order's details." })
  .meta({ ref: 'AdminOrderResponse' })

export type AdminOrderResponse = z.infer<typeof AdminOrderResponseSchema>

export const AdminOrderReturnResponseSchema = z
  .object({ order: OrderSchema, return: AdminReturnSchema })
  .meta({ description: 'The order return details.' })
  .meta({ ref: 'AdminOrderReturnResponse' })

export type AdminOrderReturnResponse = z.infer<typeof AdminOrderReturnResponseSchema>

export const AdminPaymentCollectionResponseSchema = z
  .object({ payment_collection: AdminPaymentCollectionSchema })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'AdminPaymentCollectionResponse' })

export type AdminPaymentCollectionResponse = z.infer<typeof AdminPaymentCollectionResponseSchema>

export const AdminPaymentResponseSchema = z
  .object({ payment: AdminPaymentSchema })
  .meta({ description: "The payment's details." })
  .meta({ ref: 'AdminPaymentResponse' })

export type AdminPaymentResponse = z.infer<typeof AdminPaymentResponseSchema>

export const AdminPluginSchema = z
  .object({ name: z.string().meta({ description: "The plugin's name." }) })
  .meta({ description: "The plugin's details." })
  .meta({ ref: 'AdminPlugin' })

export type AdminPlugin = z.infer<typeof AdminPluginSchema>

export const AdminPluginsListResponseSchema = z
  .object({ plugins: z.array(AdminPluginSchema).meta({ description: 'The list of plugins.' }) })
  .meta({ description: 'The list of plugins.' })
  .meta({ ref: 'AdminPluginsListResponse' })

export type AdminPluginsListResponse = z.infer<typeof AdminPluginsListResponseSchema>

export const AdminPostCancelClaimReqSchemaSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({
        description: "Whether to send the customer a notification about the claim's cancelation.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of canceling a claim.' })
  .meta({ ref: 'AdminPostCancelClaimReqSchema' })

export type AdminPostCancelClaimReqSchema = z.infer<typeof AdminPostCancelClaimReqSchemaSchema>

export const AdminPostCancelExchangeReqSchemaSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({
        description:
          "Whether to send a notification to the customer about the exchange's cancelation.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of canceling an exchange.' })
  .meta({ ref: 'AdminPostCancelExchangeReqSchema' })

export type AdminPostCancelExchangeReqSchema = z.infer<
  typeof AdminPostCancelExchangeReqSchemaSchema
>

export const AdminPostCancelReturnReqSchemaSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({
        description: "Whether to send the customer a notification about the return's cancelation.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of canceling a return.' })
  .meta({ ref: 'AdminPostCancelReturnReqSchema' })

export type AdminPostCancelReturnReqSchema = z.infer<typeof AdminPostCancelReturnReqSchemaSchema>

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the associated return reason.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in an inbound (returned) item.' })
  .meta({ ref: 'AdminPostExchangesRequestItemsReturnActionReqSchema' })

export type AdminPostExchangesRequestItemsReturnActionReqSchema = z.infer<
  typeof AdminPostExchangesRequestItemsReturnActionReqSchemaSchema
>

export const AdminPostOrderEditsAddItemsReqSchemaSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            variant_id: z
              .string()
              .meta({ description: 'The ID of the associated product variant.' }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
            allow_backorder: z
              .boolean()
              .meta({
                description:
                  "Whether the item can be added even if there's no available invenotory quantity of the variant.",
              })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({
                description: "The item's metadata, can hold custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              })
              .exactOptional(),
            compare_at_unit_price: z
              .number()
              .meta({ description: 'The original price of the item before a promotion or sale.' })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: 'The details of items to be edited.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of items to be edited.' })
  .meta({ ref: 'AdminPostOrderEditsAddItemsReqSchema' })

export type AdminPostOrderEditsAddItemsReqSchema = z.infer<
  typeof AdminPostOrderEditsAddItemsReqSchemaSchema
>

export const AdminPostOrderEditsItemsActionReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the item.' })
  .meta({ ref: 'AdminPostOrderEditsItemsActionReqSchema' })

export type AdminPostOrderEditsItemsActionReqSchema = z.infer<
  typeof AdminPostOrderEditsItemsActionReqSchemaSchema
>

export const AdminPostOrderEditsReqSchemaSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order this edit is for.' }),
    description: z.string().meta({ description: "The order edit's description." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The order edit's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The order edit's details." })
  .meta({ ref: 'AdminPostOrderEditsReqSchema' })

export type AdminPostOrderEditsReqSchema = z.infer<typeof AdminPostOrderEditsReqSchemaSchema>

export const AdminPostOrderEditsShippingActionReqSchemaSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: 'Set a custom price for the shipping method.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The order edit's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminPostOrderEditsShippingActionReqSchema' })

export type AdminPostOrderEditsShippingActionReqSchema = z.infer<
  typeof AdminPostOrderEditsShippingActionReqSchemaSchema
>

export const AdminPostOrderEditsShippingReqSchemaSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({ description: 'Set a custom price for the shipping method.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminPostOrderEditsShippingReqSchema' })

export type AdminPostOrderEditsShippingReqSchema = z.infer<
  typeof AdminPostOrderEditsShippingReqSchemaSchema
>

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }).exactOptional(),
  })
  .meta({ description: "The order item's details to update." })
  .meta({ ref: 'AdminPostOrderEditsUpdateItemQuantityReqSchema' })

export type AdminPostOrderEditsUpdateItemQuantityReqSchema = z.infer<
  typeof AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema
>

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
  })
  .meta({ description: 'The details to update of the damaged item.' })
  .meta({ ref: 'AdminPostReturnsDismissItemsActionReqSchema' })

export type AdminPostReturnsDismissItemsActionReqSchema = z.infer<
  typeof AdminPostReturnsDismissItemsActionReqSchemaSchema
>

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the received item.' })
  .meta({ ref: 'AdminPostReturnsReceiveItemsActionReqSchema' })

export type AdminPostReturnsReceiveItemsActionReqSchema = z.infer<
  typeof AdminPostReturnsReceiveItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the associated return reason.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the item.' })
  .meta({ ref: 'AdminPostReturnsRequestItemsActionReqSchema' })

export type AdminPostReturnsRequestItemsActionReqSchema = z.infer<
  typeof AdminPostReturnsRequestItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsReqSchemaSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: "The item's ID." }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            description: z
              .string()
              .meta({ description: "The item's description." })
              .exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
            reason_id: z
              .string()
              .meta({ description: 'The ID of the associated return reason.' })
              .exactOptional(),
            metadata: z
              .object({})
              .meta({
                description: "The item's metadata, can hold custom key-value pairs.",
                externalDocs: {
                  url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                  description: 'Learn how to manage metadata',
                },
              })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: "The items' details." })
      .exactOptional(),
  })
  .meta({ description: "The items' details." })
  .meta({ ref: 'AdminPostReturnsRequestItemsReqSchema' })

export type AdminPostReturnsRequestItemsReqSchema = z.infer<
  typeof AdminPostReturnsRequestItemsReqSchemaSchema
>

export const AdminPostReturnsShippingReqSchemaSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({ description: 'Set the price of the shipping method.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminPostReturnsShippingReqSchema' })

export type AdminPostReturnsShippingReqSchema = z.infer<
  typeof AdminPostReturnsShippingReqSchemaSchema
>

export const AdminPriceListPriceSchema = z
  .object({
    variant_id: z
      .string()
      .meta({ description: 'The ID of the product variant this price list is for.' }),
    rules: z.object({}).meta({ description: "The price's rules." }),
    id: z.string().meta({ description: "The price's ID." }),
    title: z.string().meta({ description: "The price's title." }),
    currency_code: z
      .string()
      .meta({ description: "The price's currency code.", examples: ['usd'] }),
    amount: z.number().meta({ description: "The price's amount." }),
    raw_amount: z.object({}).meta({ description: "The price's raw amount." }),
    min_quantity: z
      .number()
      .meta({
        description:
          'The minimum quantity that must be available in the cart for the price to be applied.',
      }),
    max_quantity: z
      .number()
      .meta({
        description:
          'The maximum quantity allowed to be available in the cart for the price to be applied.',
      }),
    price_set_id: z
      .string()
      .meta({ description: 'The ID of the price set this price belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price was deleted.' }),
  })
  .meta({ description: "The details of a price list's price." })
  .meta({ ref: 'AdminPriceListPrice' })

export type AdminPriceListPrice = z.infer<typeof AdminPriceListPriceSchema>

export const AdminPriceListSchema = z
  .object({
    id: z.string().meta({ description: "The price list's ID." }),
    title: z.string().meta({ description: "The price list's title." }),
    description: z.string().meta({ description: "The price list's description." }),
    rules: z.object({}).meta({ description: "The price list's rules." }),
    starts_at: z.string().meta({ description: 'The date the price list starts.' }),
    ends_at: z.string().meta({ description: 'The date the price list ends.' }),
    status: z.enum(['draft', 'active']).meta({ description: "The price list's status." }),
    type: z.enum(['sale', 'override']).meta({ description: "The price list's type." }),
    prices: z.array(AdminPriceListPriceSchema).meta({ description: "The price list's prices." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price list was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price list was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price list was deleted.' }),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }),
  })
  .meta({ description: "The price list's details." })
  .meta({ ref: 'AdminPriceList' })

export type AdminPriceList = z.infer<typeof AdminPriceListSchema>

export const AdminPriceListBatchResponseSchema = z
  .object({
    created: z.array(AdminPriceSchema).meta({ description: 'The created prices.' }),
    updated: z.array(AdminPriceSchema).meta({ description: 'The updated prices.' }),
    deleted: z
      .object({
        ids: z
          .array(z.string().meta({ description: "A price's ID." }))
          .meta({ description: 'The IDs of the deleted prices.' }),
        object: z
          .string()
          .default('price')
          .meta({ description: 'The name of the deleted object.' }),
        deleted: z.boolean().meta({ description: 'Whether the prices were deleted.' }),
      })
      .meta({ description: 'The details of the deleted prices.' }),
  })
  .meta({ description: 'The details of the created, updated, and deleted prices in a price list.' })
  .meta({ ref: 'AdminPriceListBatchResponse' })

export type AdminPriceListBatchResponse = z.infer<typeof AdminPriceListBatchResponseSchema>

export const AdminPriceListDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The price list's ID." }),
    object: z
      .string()
      .default('price_list')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the price list was deleted.' }),
  })
  .meta({ description: 'The details of the deleted price list.' })
  .meta({ ref: 'AdminPriceListDeleteResponse' })

export type AdminPriceListDeleteResponse = z.infer<typeof AdminPriceListDeleteResponseSchema>

export const AdminPriceListListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    price_lists: z.array(AdminPriceListSchema).meta({ description: 'The list of price lists.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of price lists.' })
  .meta({ ref: 'AdminPriceListListResponse' })

export type AdminPriceListListResponse = z.infer<typeof AdminPriceListListResponseSchema>

export const AdminPriceListPriceListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of prices to return.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the prices.' }),
    count: z.number().meta({ description: 'The maximum number of prices available.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
    prices: z
      .array(AdminPriceSchema)
      .meta({ description: 'The list of prices associated with the price list.' }),
  })
  .meta({ description: 'The list of prices associated with a price list.' })
  .meta({ ref: 'AdminPriceListPriceListResponse' })

export type AdminPriceListPriceListResponse = z.infer<typeof AdminPriceListPriceListResponseSchema>

export const AdminPriceListResponseSchema = z
  .object({ price_list: AdminPriceListSchema })
  .meta({ description: "The price list's details." })
  .meta({ ref: 'AdminPriceListResponse' })

export type AdminPriceListResponse = z.infer<typeof AdminPriceListResponseSchema>

export const AdminPricePreferenceSchema = z
  .object({
    id: z.string().meta({ description: "The price preference's ID." }),
    attribute: z
      .string()
      .meta({ description: "The price preference's attribute.", examples: ['region_id'] }),
    value: z.string().meta({ description: "The price preference's value.", examples: ['reg_123'] }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether prices matching this preference include taxes.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price preference was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price preference was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the price preference was deleted.' }),
  })
  .meta({ description: "The price preference's details." })
  .meta({ ref: 'AdminPricePreference' })

export type AdminPricePreference = z.infer<typeof AdminPricePreferenceSchema>

export const AdminPricePreferenceDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The price preference's ID." }),
    object: z
      .string()
      .default('price_preference')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the price preference was deleted.' }),
  })
  .meta({ description: 'The details of the deleted price preference.' })
  .meta({ ref: 'AdminPricePreferenceDeleteResponse' })

export type AdminPricePreferenceDeleteResponse = z.infer<
  typeof AdminPricePreferenceDeleteResponseSchema
>

export const AdminPricePreferenceListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total count of items.' }),
    price_preferences: z
      .array(AdminPricePreferenceSchema)
      .meta({ description: 'The list of price preferences.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of price preferences.' })
  .meta({ ref: 'AdminPricePreferenceListResponse' })

export type AdminPricePreferenceListResponse = z.infer<
  typeof AdminPricePreferenceListResponseSchema
>

export const AdminPricePreferenceResponseSchema = z
  .object({ price_preference: AdminPricePreferenceSchema })
  .meta({ description: "The price preference's details." })
  .meta({ ref: 'AdminPricePreferenceResponse' })

export type AdminPricePreferenceResponse = z.infer<typeof AdminPricePreferenceResponseSchema>

export const AdminProductCategoryDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product category's ID." }),
    object: z
      .string()
      .default('product_category')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product category was deleted.' }),
  })
  .meta({ description: 'The details of deleting the category.' })
  .meta({ ref: 'AdminProductCategoryDeleteResponse' })

export type AdminProductCategoryDeleteResponse = z.infer<
  typeof AdminProductCategoryDeleteResponseSchema
>

export const AdminProductCategoryListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    product_categories: z
      .array(AdminProductCategorySchema)
      .meta({ description: 'The list of product categories.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product categories.' })
  .meta({ ref: 'AdminProductCategoryListResponse' })

export type AdminProductCategoryListResponse = z.infer<
  typeof AdminProductCategoryListResponseSchema
>

export const AdminProductCategoryResponseSchema = z
  .object({ product_category: AdminProductCategorySchema })
  .meta({ description: "The product category's details." })
  .meta({ ref: 'AdminProductCategoryResponse' })

export type AdminProductCategoryResponse = z.infer<typeof AdminProductCategoryResponseSchema>

export const AdminProductDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product's ID." }),
    object: z.string().default('product').meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product was deleted.' }),
  })
  .meta({ description: 'The details of the product deletion.' })
  .meta({ ref: 'AdminProductDeleteResponse' })

export type AdminProductDeleteResponse = z.infer<typeof AdminProductDeleteResponseSchema>

export const AdminProductOptionDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product option's ID." }),
    object: z
      .string()
      .default('product_option')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product option was deleted.' }),
    parent: AdminProductSchema.exactOptional(),
  })
  .meta({ description: 'The details of the product option deletion.' })
  .meta({ ref: 'AdminProductOptionDeleteResponse' })

export type AdminProductOptionDeleteResponse = z.infer<
  typeof AdminProductOptionDeleteResponseSchema
>

export const AdminProductOptionResponseSchema = z
  .object({ product_option: AdminProductOptionSchema })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'AdminProductOptionResponse' })

export type AdminProductOptionResponse = z.infer<typeof AdminProductOptionResponseSchema>

export const AdminProductOptionValueDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the deleted product option value.' }),
    object: z
      .string()
      .default('product_option_value')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the Product Option Value was deleted.' }),
    parent: AdminProductOptionSchema.exactOptional(),
  })
  .meta({ description: 'The details of the product option value deletion.' })
  .meta({ ref: 'AdminProductOptionValueDeleteResponse' })

export type AdminProductOptionValueDeleteResponse = z.infer<
  typeof AdminProductOptionValueDeleteResponseSchema
>

export const AdminProductOptionValueResponseSchema = z
  .object({ product_option_value: AdminProductOptionValueSchema })
  .meta({ description: 'The details of a product option value.' })
  .meta({ ref: 'AdminProductOptionValueResponse' })

export type AdminProductOptionValueResponse = z.infer<typeof AdminProductOptionValueResponseSchema>

export const AdminProductResponseSchema = z
  .object({ product: AdminProductSchema })
  .meta({ description: "The product's details." })
  .meta({ ref: 'AdminProductResponse' })

export type AdminProductResponse = z.infer<typeof AdminProductResponseSchema>

export const AdminProductTagDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product tag's ID." }),
    object: z
      .string()
      .default('product_tag')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product tag was deleted.' }),
  })
  .meta({ description: 'The details of the product tag deletion.' })
  .meta({ ref: 'AdminProductTagDeleteResponse' })

export type AdminProductTagDeleteResponse = z.infer<typeof AdminProductTagDeleteResponseSchema>

export const AdminProductTagListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    product_tags: z.array(AdminProductTagSchema).meta({ description: 'The list of product tags.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product tags.' })
  .meta({ ref: 'AdminProductTagListResponse' })

export type AdminProductTagListResponse = z.infer<typeof AdminProductTagListResponseSchema>

export const AdminProductTagResponseSchema = z
  .object({ product_tag: AdminProductTagSchema })
  .meta({ description: "The product tag's details." })
  .meta({ ref: 'AdminProductTagResponse' })

export type AdminProductTagResponse = z.infer<typeof AdminProductTagResponseSchema>

export const AdminProductTypeDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product type's ID." }),
    object: z
      .string()
      .default('product_type')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product type was deleted.' }),
  })
  .meta({ description: 'The details of the product type deletion.' })
  .meta({ ref: 'AdminProductTypeDeleteResponse' })

export type AdminProductTypeDeleteResponse = z.infer<typeof AdminProductTypeDeleteResponseSchema>

export const AdminProductTypeListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    product_types: z
      .array(AdminProductTypeSchema)
      .meta({ description: 'The list of product types.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product types.' })
  .meta({ ref: 'AdminProductTypeListResponse' })

export type AdminProductTypeListResponse = z.infer<typeof AdminProductTypeListResponseSchema>

export const AdminProductTypeResponseSchema = z
  .object({ product_type: AdminProductTypeSchema })
  .meta({ description: "The product type's details." })
  .meta({ ref: 'AdminProductTypeResponse' })

export type AdminProductTypeResponse = z.infer<typeof AdminProductTypeResponseSchema>

export const AdminProductVariantDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The product variant's ID." }),
    object: z.string().meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the product variant was deleted.' }),
    parent: AdminProductSchema.exactOptional(),
  })
  .meta({ description: "The details of the product variant's deletion." })
  .meta({ ref: 'AdminProductVariantDeleteResponse' })

export type AdminProductVariantDeleteResponse = z.infer<
  typeof AdminProductVariantDeleteResponseSchema
>

export const AdminProductVariantInventoryLinkSchema = z
  .object({
    Product: z
      .object({ variant_id: z.string().meta({ description: 'The ID of the product variant.' }) })
      .meta({ description: "The product variant's details." }),
    Inventory: z
      .object({
        inventory_item_id: z.string().meta({ description: 'The ID of the inventory item.' }),
      })
      .meta({ description: "The inventory item's details." }),
  })
  .meta({ description: 'A created association between a product variant and an inventory item.' })
  .meta({ ref: 'AdminProductVariantInventoryLink' })

export type AdminProductVariantInventoryLink = z.infer<
  typeof AdminProductVariantInventoryLinkSchema
>

export const AdminProductVariantInventoryBatchResponseSchema = z
  .object({
    created: z.xor([
      AdminProductVariantInventoryLinkSchema,
      z
        .array(AdminProductVariantInventoryLinkSchema)
        .meta({
          description: 'The created associations between product variants and inventory items.',
        }),
    ]),
    updated: z.xor([
      AdminProductVariantInventoryLinkSchema,
      z
        .array(AdminProductVariantInventoryLinkSchema)
        .meta({
          description: 'The updated associations between product variants and inventory items.',
        }),
    ]),
    deleted: z.xor([
      AdminProductVariantInventoryLinkSchema,
      z
        .array(AdminProductVariantInventoryLinkSchema)
        .meta({
          description: 'The deleted associations between product variants and inventory items.',
        }),
    ]),
  })
  .meta({
    description:
      'The created, updated, and deleted associations between variants and inventory items.',
  })
  .meta({ ref: 'AdminProductVariantInventoryBatchResponse' })

export type AdminProductVariantInventoryBatchResponse = z.infer<
  typeof AdminProductVariantInventoryBatchResponseSchema
>

export const AdminProductVariantInventoryLinkDeleteResponseSchema = z
  .object({
    id: AdminProductVariantInventoryLinkSchema,
    object: z
      .string()
      .default('variant-inventory-item-link')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the association was deleted.' }),
    parent: AdminProductVariantSchema,
  })
  .meta({
    description:
      'The details of the deleted associated between a product variant and an inventory item.',
  })
  .meta({ ref: 'AdminProductVariantInventoryLinkDeleteResponse' })

export type AdminProductVariantInventoryLinkDeleteResponse = z.infer<
  typeof AdminProductVariantInventoryLinkDeleteResponseSchema
>

export const AdminProductVariantResponseSchema = z
  .object({ variant: AdminProductVariantSchema })
  .meta({ description: "The product variant's details." })
  .meta({ ref: 'AdminProductVariantResponse' })

export type AdminProductVariantResponse = z.infer<typeof AdminProductVariantResponseSchema>

export const AdminPromotionSchema = z
  .object({
    application_method: AdminApplicationMethodSchema.exactOptional(),
    rules: z
      .array(AdminPromotionRuleSchema)
      .meta({ description: "The promotion's rules." })
      .exactOptional(),
    id: z.string().meta({ description: "The promotion's ID." }),
    code: z
      .string()
      .meta({ description: "The promotion's code.", examples: ['OFF50'] })
      .exactOptional(),
    type: z
      .enum(['standard', 'buyget'])
      .meta({ description: "The promotion's type." })
      .exactOptional(),
    is_automatic: z
      .boolean()
      .meta({
        description:
          "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
      })
      .exactOptional(),
    campaign_id: z
      .string()
      .meta({ description: 'The ID of the campaign this promotion belongs to.' })
      .exactOptional(),
    campaign: AdminCampaignSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the promotion was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the promotion was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the promotion was deleted.' }),
    status: z
      .enum(['draft', 'active', 'inactive'])
      .meta({ description: "The promotion's status." })
      .exactOptional(),
    is_tax_inclusive: z
      .boolean()
      .meta({
        description:
          'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
      })
      .exactOptional(),
    limit: z
      .number()
      .meta({ description: 'The limit of times the promotion can be used.' })
      .exactOptional(),
    used: z
      .number()
      .meta({ description: 'The number of times the promotion has been used.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({ description: 'Custom key-value pairs for the promotion.' })
      .exactOptional(),
  })
  .meta({ description: "The promotion's details." })
  .meta({ ref: 'AdminPromotion' })

export type AdminPromotion = z.infer<typeof AdminPromotionSchema>

export const AdminPromotionResponseSchema = z
  .object({ promotion: AdminPromotionSchema })
  .meta({ description: "The promotion's details." })
  .meta({ ref: 'AdminPromotionResponse' })

export type AdminPromotionResponse = z.infer<typeof AdminPromotionResponseSchema>

export const AdminPropertyLabelDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the deleted property label.' }),
    object: z
      .string()
      .meta({ description: 'The type of the deleted object, which is `property_label`.' }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the property label was successfully deleted.' }),
  })
  .meta({ description: 'The details of deleting a property label.' })
  .meta({ ref: 'AdminPropertyLabelDeleteResponse' })

export type AdminPropertyLabelDeleteResponse = z.infer<
  typeof AdminPropertyLabelDeleteResponseSchema
>

export const AdminPropertyLabelListResponseSchema = z
  .object({
    property_labels: z
      .array(AdminPropertyLabelSchema)
      .meta({ description: 'TThe list of property labels.' }),
    count: z.number().meta({ description: 'The total number of property labels.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
  })
  .meta({ description: 'The paginated list of property labels.' })
  .meta({ ref: 'AdminPropertyLabelListResponse' })

export type AdminPropertyLabelListResponse = z.infer<typeof AdminPropertyLabelListResponseSchema>

export const AdminPropertyLabelResponseSchema = z
  .object({ property_label: AdminPropertyLabelSchema })
  .meta({ description: 'The details of a property label.' })
  .meta({ ref: 'AdminPropertyLabelResponse' })

export type AdminPropertyLabelResponse = z.infer<typeof AdminPropertyLabelResponseSchema>

export const AdminRbacRoleAssignmentSchema = z
  .object({
    id: z.string().meta({ description: "The assignment's ID." }),
    role_id: z.string().meta({ description: 'The ID of the role the assignment is for.' }),
    reference: z
      .string()
      .meta({ description: 'The type of entity the role is assigned to (e.g. `user`, `invite`).' }),
    reference_id: z.string().meta({ description: 'The ID of the entity the role is assigned to.' }),
    scope: z
      .string()
      .meta({
        description:
          "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
      }),
    scope_id: z
      .string()
      .meta({
        description:
          "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
      }),
    metadata: z.object({}).meta({ description: "The assignment's metadata." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the assignment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the assignment was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the assignment was deleted.' }),
  })
  .meta({ description: 'The assignment of an RBAC role to an entity, such as a user.' })
  .meta({ ref: 'AdminRbacRoleAssignment' })

export type AdminRbacRoleAssignment = z.infer<typeof AdminRbacRoleAssignmentSchema>

export const AdminReceiveItemsSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the item in the order.' }),
            quantity: z.number().meta({ description: "The item's quantity." }),
            description: z
              .string()
              .meta({ description: "The item's description." })
              .exactOptional(),
            internal_note: z
              .string()
              .meta({ description: 'A note viewed only by admin users.' })
              .exactOptional(),
          })
          .meta({ description: "An item's details." }),
      )
      .meta({ description: 'The items details.' })
      .exactOptional(),
  })
  .meta({ description: 'The items details.' })
  .meta({ ref: 'AdminReceiveItems' })

export type AdminReceiveItems = z.infer<typeof AdminReceiveItemsSchema>

export const AdminRefundPaymentSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount to refund.' }).exactOptional(),
    refund_reason_id: z
      .string()
      .meta({ description: 'The ID of a refund reason.' })
      .exactOptional(),
    note: z.string().meta({ description: 'A note to attach to the refund.' }).exactOptional(),
    idempotency_key: z
      .string()
      .meta({ description: "The payment's idempotency key." })
      .exactOptional(),
  })
  .meta({ description: "The refund's details." })
  .meta({ ref: 'AdminRefundPayment' })

export type AdminRefundPayment = z.infer<typeof AdminRefundPaymentSchema>

export const AdminRefundReasonSchema = z
  .object({
    id: z.string().meta({ description: "The refund reason's ID." }),
    label: z.string().meta({ description: "The refund reason's label." }),
    description: z
      .string()
      .meta({ description: "The refund reason's description." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The refund reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund reason was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the refund reason was updated.' }),
    code: z.string().meta({ description: "The refund reason's code." }),
  })
  .meta({ description: "The refund reason's details." })
  .meta({ ref: 'AdminRefundReason' })

export type AdminRefundReason = z.infer<typeof AdminRefundReasonSchema>

export const AdminRefundReasonDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The refund reason's ID." }),
    object: z
      .string()
      .default('refund_reason')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the refund reason was deleted.' }),
  })
  .meta({ description: "The deletion's details." })
  .meta({ ref: 'AdminRefundReasonDeleteResponse' })

export type AdminRefundReasonDeleteResponse = z.infer<typeof AdminRefundReasonDeleteResponseSchema>

export const AdminRegionResponseSchema = z
  .object({ region: AdminRegionSchema })
  .meta({ description: "The region's details." })
  .meta({ ref: 'AdminRegionResponse' })

export type AdminRegionResponse = z.infer<typeof AdminRegionResponseSchema>

export const AdminReindexSearchIndexSchema = z
  .object({
    since: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
      })
      .exactOptional(),
    filters: z
      .object({})
      .meta({
        description:
          'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions',
          description: 'Learn about search index definitions and their seed function',
        },
      })
      .exactOptional(),
    strategy: z
      .enum(['swap', 'in_place'])
      .default('swap')
      .meta({
        description:
          "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  })
  .meta({ ref: 'AdminReindexSearchIndex' })

export type AdminReindexSearchIndex = z.infer<typeof AdminReindexSearchIndexSchema>

export const AdminRemoveDraftOrderPromotionsSchema = z
  .object({
    promo_codes: z
      .array(z.string().meta({ description: 'A promotion code to remove from the draft order.' }))
      .meta({ description: 'The promotion codes to remove from the draft order.' }),
  })
  .meta({ description: 'The promotion codes to remove from the draft order.' })
  .meta({ ref: 'AdminRemoveDraftOrderPromotions' })

export type AdminRemoveDraftOrderPromotions = z.infer<typeof AdminRemoveDraftOrderPromotionsSchema>

export const AdminRequestOrderEditSchema = z
  .object({
    no_notification: z
      .boolean()
      .meta({
        description:
          "Whether to send notifications to the customer regarding the order edit's updates.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the request to edit an order.' })
  .meta({ ref: 'AdminRequestOrderEdit' })

export type AdminRequestOrderEdit = z.infer<typeof AdminRequestOrderEditSchema>

export const AdminRequestOrderTransferSchema = z
  .object({
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer to transfer the order to.' }),
    description: z
      .string()
      .meta({
        description:
          'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
      })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'An internal note viewable only by admin users.' })
      .exactOptional(),
    update_order_email: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the request to transfer the order.' })
  .meta({ ref: 'AdminRequestOrderTransfer' })

export type AdminRequestOrderTransfer = z.infer<typeof AdminRequestOrderTransferSchema>

export const AdminReservationSchema = z
  .object({
    id: z.string().meta({ description: "The reservation's ID." }),
    line_item_id: z
      .string()
      .meta({ description: 'The ID of the line item this reservation is for.' }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the quantity is reserved from.' }),
    quantity: z.number().meta({ description: "The reservation's quantity." }),
    external_id: z.string().meta({ description: 'An ID in an external system' }),
    description: z.string().meta({ description: "The reservation's description." }),
    inventory_item_id: z
      .string()
      .meta({ description: 'The ID of the inventory item this reservation is associated with.' }),
    inventory_item: AdminInventoryItemSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The reservation's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created this reservation.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date this reservation was deleted.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date this reservation was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date this reservation was updated.' })
      .exactOptional(),
  })
  .meta({ description: "The reservation's details." })
  .meta({ ref: 'AdminReservation' })

export type AdminReservation = z.infer<typeof AdminReservationSchema>

export const AdminReservationResponseSchema = z
  .object({ reservation: AdminReservationSchema })
  .meta({ description: "The reservation's details." })
  .meta({ ref: 'AdminReservationResponse' })

export type AdminReservationResponse = z.infer<typeof AdminReservationResponseSchema>

export const AdminReturnPreviewResponseSchema = z
  .object({ order_preview: AdminOrderPreviewSchema, return: AdminReturnSchema })
  .meta({
    description: 'The details of a return and a preview of the order once the return is applied.',
  })
  .meta({ ref: 'AdminReturnPreviewResponse' })

export type AdminReturnPreviewResponse = z.infer<typeof AdminReturnPreviewResponseSchema>

export const AdminReturnReasonSchema = z
  .object({
    id: z.string().meta({ description: "The return reason's ID." }),
    value: z.string().meta({ description: "The return reason's value." }),
    label: z.string().meta({ description: "The return reason's label." }),
    description: z
      .string()
      .meta({ description: "The return reason's description." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return reason was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return reason was updated.' }),
  })
  .meta({ description: "The return reason's details." })
  .meta({ ref: 'AdminReturnReason' })

export type AdminReturnReason = z.infer<typeof AdminReturnReasonSchema>

export const AdminReturnReasonDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The return reason's ID." }),
    object: z
      .string()
      .default('return_reason')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the return reason was deleted.' }),
  })
  .meta({ description: 'The details of the return reason deletion.' })
  .meta({ ref: 'AdminReturnReasonDeleteResponse' })

export type AdminReturnReasonDeleteResponse = z.infer<typeof AdminReturnReasonDeleteResponseSchema>

export const AdminReturnReasonListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    return_reasons: z
      .array(AdminReturnReasonSchema)
      .meta({ description: 'The list of return reasons.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of return reasons.' })
  .meta({ ref: 'AdminReturnReasonListResponse' })

export type AdminReturnReasonListResponse = z.infer<typeof AdminReturnReasonListResponseSchema>

export const AdminReturnReasonResponseSchema = z
  .object({ return_reason: AdminReturnReasonSchema })
  .meta({ description: "The return reason's details." })
  .meta({ ref: 'AdminReturnReasonResponse' })

export type AdminReturnReasonResponse = z.infer<typeof AdminReturnReasonResponseSchema>

export const AdminReturnResponseSchema = z
  .object({ return: AdminReturnSchema })
  .meta({ description: "The return's details." })
  .meta({ ref: 'AdminReturnResponse' })

export type AdminReturnResponse = z.infer<typeof AdminReturnResponseSchema>

export const AdminRevokeApiKeySchema = z
  .object({
    revoke_in: z
      .number()
      .meta({
        description:
          'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of revoking the API key.' })
  .meta({ ref: 'AdminRevokeApiKey' })

export type AdminRevokeApiKey = z.infer<typeof AdminRevokeApiKeySchema>

export const BaseRuleOperatorOptionsSchema = z
  .object({
    id: z.string().meta({ description: "The operator's ID.", examples: ['in'] }),
    value: z.string().meta({ description: "The operator's value.", examples: ['in'] }),
    label: z.string().meta({ description: "The operator's label.", examples: ['In'] }),
  })
  .meta({ description: "The operator's details." })
  .meta({ ref: 'BaseRuleOperatorOptions' })

export type BaseRuleOperatorOptions = z.infer<typeof BaseRuleOperatorOptionsSchema>

export const AdminRuleAttributeOptionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: "The rule attribute's ID, which is a rule's `attribute` it refers to.",
        examples: ['customer_group'],
      }),
    value: z
      .string()
      .meta({ description: "The rule attribute's value.", examples: ['customer.groups.id'] }),
    label: z
      .string()
      .meta({ description: "The rule attribute option's label.", examples: ['Customer Group'] }),
    operators: z
      .array(BaseRuleOperatorOptionsSchema)
      .meta({ description: "The attribute's operators." }),
  })
  .meta({ description: 'The details of a potential rule attribute.' })
  .meta({ ref: 'AdminRuleAttributeOption' })

export type AdminRuleAttributeOption = z.infer<typeof AdminRuleAttributeOptionSchema>

export const AdminRuleValueOptionSchema = z
  .object({
    value: z.string().meta({ description: "The rule value's value.", examples: ['reg_123'] }),
    label: z.string().meta({ description: "The rule value's label.", examples: ['Europe Region'] }),
  })
  .meta({ description: 'The details of a potential rule value.' })
  .meta({ ref: 'AdminRuleValueOption' })

export type AdminRuleValueOption = z.infer<typeof AdminRuleValueOptionSchema>

export const AdminSalesChannelDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The sales channel's ID." }),
    object: z
      .string()
      .default('sales-channel')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the sales channel was deleted.' }),
  })
  .meta({ description: 'The details of deleting a sales channel.' })
  .meta({ ref: 'AdminSalesChannelDeleteResponse' })

export type AdminSalesChannelDeleteResponse = z.infer<typeof AdminSalesChannelDeleteResponseSchema>

export const AdminSalesChannelResponseSchema = z
  .object({ sales_channel: AdminSalesChannelSchema })
  .meta({ description: "The sales channel's details." })
  .meta({ ref: 'AdminSalesChannelResponse' })

export type AdminSalesChannelResponse = z.infer<typeof AdminSalesChannelResponseSchema>

export const AdminSearchIndexFieldSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: "The field's dotted path in the index, such as `title` or `variants.sku`.",
      }),
    type: z
      .string()
      .meta({
        description:
          "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
      }),
    searchable: z
      .boolean()
      .meta({ description: 'Whether the field is matched against a free-text search query.' }),
    filterable: z
      .boolean()
      .meta({ description: "Whether the field can be used in a search query's filters." }),
    sortable: z
      .boolean()
      .meta({ description: 'Whether search results can be sorted by this field.' }),
    facetable: z
      .boolean()
      .meta({ description: 'Whether the field can be used to build facets of search results.' }),
  })
  .meta({
    description: 'A leaf field stored in a search index, with the capabilities declared on it.',
    externalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
  })
  .meta({ ref: 'AdminSearchIndexField' })

export type AdminSearchIndexField = z.infer<typeof AdminSearchIndexFieldSchema>

export const AdminSearchIndexSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
      }),
    entity: z
      .string()
      .meta({
        description:
          "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
      }),
    provider: z
      .string()
      .meta({
        description:
          'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/providers',
          description: 'Learn about Search Module Providers',
        },
      }),
    status: z
      .enum(['error', 'pending', 'building', 'ready'])
      .meta({
        description:
          "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
      }),
    fields: z
      .array(AdminSearchIndexFieldSchema)
      .meta({
        description:
          'The leaf fields stored in the index, each with the capabilities declared on it.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
          description: 'Learn about search index field types and modifiers',
        },
      }),
  })
  .meta({ description: 'A search index registered in the application, and the fields it stores.' })
  .meta({ ref: 'AdminSearchIndex' })

export type AdminSearchIndex = z.infer<typeof AdminSearchIndexSchema>

export const AdminSearchIndexDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The name of the deleted search index.' }),
    object: z
      .string()
      .default('search_index')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the search index was deleted successfully.' }),
    deleted_versions: z
      .number()
      .meta({
        description:
          "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
      }),
  })
  .meta({
    description:
      'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  })
  .meta({ ref: 'AdminSearchIndexDeleteResponse' })

export type AdminSearchIndexDeleteResponse = z.infer<typeof AdminSearchIndexDeleteResponseSchema>

export const AdminSearchIndexListResponseSchema = z
  .object({
    search_indexes: z
      .array(AdminSearchIndexSchema)
      .meta({ description: 'The registered search indexes.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
      }),
  })
  .meta({ description: 'The list of search indexes registered in the application.' })
  .meta({ ref: 'AdminSearchIndexListResponse' })

export type AdminSearchIndexListResponse = z.infer<typeof AdminSearchIndexListResponseSchema>

export const AdminSearchIndexReindexResponseSchema = z
  .object({
    job_id: z.string().meta({ description: 'The ID of the triggered reindexing job.' }),
    indexes: z
      .array(z.string().meta({ description: "The search index's name." }))
      .meta({ description: 'The names of the indexes being reindexed.' }),
  })
  .meta({
    description:
      "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  })
  .meta({ ref: 'AdminSearchIndexReindexResponse' })

export type AdminSearchIndexReindexResponse = z.infer<typeof AdminSearchIndexReindexResponseSchema>

export const AdminServiceZoneDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The service zone's ID." }),
    object: z
      .string()
      .default('service_zone')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the service zone was deleted.' }),
    parent: AdminFulfillmentSetSchema.exactOptional(),
  })
  .meta({ description: 'The details of the service zone deletion.' })
  .meta({ ref: 'AdminServiceZoneDeleteResponse' })

export type AdminServiceZoneDeleteResponse = z.infer<typeof AdminServiceZoneDeleteResponseSchema>

export const AdminServiceZoneResponseSchema = z
  .object({ service_zone: AdminServiceZoneSchema })
  .meta({ description: "The service zone's details." })
  .meta({ ref: 'AdminServiceZoneResponse' })

export type AdminServiceZoneResponse = z.infer<typeof AdminServiceZoneResponseSchema>

export const AdminSetActiveViewConfigurationSchema = z
  .object({
    view_configuration_id: z
      .string()
      .meta({
        description:
          'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
      }),
  })
  .meta({
    description: 'The details of a view configuration to set as active for the given entity.',
  })
  .meta({ ref: 'AdminSetActiveViewConfiguration' })

export type AdminSetActiveViewConfiguration = z.infer<typeof AdminSetActiveViewConfigurationSchema>

export const AdminSetLayoutConfigurationSchema = z
  .object({
    is_default: z
      .boolean()
      .meta({ description: 'Whether the layout configuration is set as the default for the zone.' })
      .exactOptional(),
    configuration: z
      .object({
        widgets: z
          .record(
            z.string(),
            z.object({
              hidden: z
                .boolean()
                .meta({ description: 'Whether the widget is hidden in the layout.' })
                .exactOptional(),
              section: z
                .string()
                .meta({ description: 'The section of the layout where the widget is placed.' })
                .exactOptional(),
              order: z.number().meta({ description: "The widget's order." }).exactOptional(),
            }),
          )
          .meta({
            description:
              "The widgets configuration for the layout. Each key represents a widget's ID, and the value is an object containing the widget's configuration details.",
          }),
      })
      .meta({ description: "The layout's configuration." }),
  })
  .meta({
    description:
      'The details of setting the layout configuration for a zone in the admin dashboard.',
  })
  .meta({ ref: 'AdminSetLayoutConfiguration' })

export type AdminSetLayoutConfiguration = z.infer<typeof AdminSetLayoutConfigurationSchema>

export const AdminShippingOptionDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option's ID." }),
    object: z
      .string()
      .default('shipping_option')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the shipping option was deleted.' }),
  })
  .meta({ description: "The details of the shipping option's deletion." })
  .meta({ ref: 'AdminShippingOptionDeleteResponse' })

export type AdminShippingOptionDeleteResponse = z.infer<
  typeof AdminShippingOptionDeleteResponseSchema
>

export const AdminShippingOptionResponseSchema = z
  .object({ shipping_option: AdminShippingOptionSchema })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'AdminShippingOptionResponse' })

export type AdminShippingOptionResponse = z.infer<typeof AdminShippingOptionResponseSchema>

export const AdminShippingOptionTypeDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option type's ID." }),
    object: z
      .string()
      .default('shipping_option_type')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the Shipping Option Type was deleted.' }),
  })
  .meta({ description: 'The response returned after deleting a shipping option type.' })
  .meta({ ref: 'AdminShippingOptionTypeDeleteResponse' })

export type AdminShippingOptionTypeDeleteResponse = z.infer<
  typeof AdminShippingOptionTypeDeleteResponseSchema
>

export const AdminShippingOptionTypeListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before returning the results.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
    shipping_option_types: z
      .array(AdminShippingOptionTypeSchema)
      .meta({ description: 'The list of shipping option types.' }),
  })
  .meta({ description: 'The paginated list of shipping option types.' })
  .meta({ ref: 'AdminShippingOptionTypeListResponse' })

export type AdminShippingOptionTypeListResponse = z.infer<
  typeof AdminShippingOptionTypeListResponseSchema
>

export const AdminShippingOptionTypeResponseSchema = z
  .object({ shipping_option_type: AdminShippingOptionTypeSchema })
  .meta({ description: "The shipping option type's details." })
  .meta({ ref: 'AdminShippingOptionTypeResponse' })

export type AdminShippingOptionTypeResponse = z.infer<typeof AdminShippingOptionTypeResponseSchema>

export const AdminShippingProfileDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The shipping profile's ID." }),
    object: z
      .string()
      .default('shipping_profile')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the shipping profile was deleted.' }),
  })
  .meta({ description: "The details of the shipping profile's deletion." })
  .meta({ ref: 'AdminShippingProfileDeleteResponse' })

export type AdminShippingProfileDeleteResponse = z.infer<
  typeof AdminShippingProfileDeleteResponseSchema
>

export const AdminShippingProfileResponseSchema = z
  .object({ shipping_profile: AdminShippingProfileSchema })
  .meta({ description: "The shipping profile's details." })
  .meta({ ref: 'AdminShippingProfileResponse' })

export type AdminShippingProfileResponse = z.infer<typeof AdminShippingProfileResponseSchema>

export const AdminStockLocationDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The stock location's ID." }),
    object: z
      .string()
      .default('stock_location')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the stock location was deleted.' }),
  })
  .meta({ description: "The details of the stock location's deletion." })
  .meta({ ref: 'AdminStockLocationDeleteResponse' })

export type AdminStockLocationDeleteResponse = z.infer<
  typeof AdminStockLocationDeleteResponseSchema
>

export const AdminStockLocationListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    stock_locations: z
      .array(AdminStockLocationSchema)
      .meta({ description: 'The list of stock locations.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of stock locations.' })
  .meta({ ref: 'AdminStockLocationListResponse' })

export type AdminStockLocationListResponse = z.infer<typeof AdminStockLocationListResponseSchema>

export const AdminStockLocationResponseSchema = z
  .object({ stock_location: AdminStockLocationSchema })
  .meta({ description: "The stock location's details." })
  .meta({ ref: 'AdminStockLocationResponse' })

export type AdminStockLocationResponse = z.infer<typeof AdminStockLocationResponseSchema>

export const AdminStoreCurrencySchema = z
  .object({
    id: z.string().meta({ description: "The currency's ID." }),
    currency_code: z.string().meta({ description: "The currency's code.", examples: ['usd'] }),
    store_id: z.string().meta({ description: 'The ID of the store this currency belongs to.' }),
    is_default: z
      .boolean()
      .meta({ description: 'Whether this currency is the default in the store.' }),
    currency: AdminCurrencySchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was deleted.' }),
  })
  .meta({ description: "The details of a store's currency." })
  .meta({ ref: 'AdminStoreCurrency' })

export type AdminStoreCurrency = z.infer<typeof AdminStoreCurrencySchema>

export const AdminStoreLocaleSchema = z
  .object({
    id: z.string().meta({ description: "The locale's ID." }),
    locale_code: z.string().meta({ description: "The locale's code in BCP 47 format." }),
    store_id: z.string().meta({ description: 'The ID of the store to which the locale belongs.' }),
    locale: AdminLocaleSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the locale was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the locale was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the locale was deleted.' }),
  })
  .meta({ description: "The details of a store's locale." })
  .meta({ ref: 'AdminStoreLocale' })

export type AdminStoreLocale = z.infer<typeof AdminStoreLocaleSchema>

export const AdminStoreSchema = z
  .object({
    id: z.string().meta({ description: "The store's ID." }),
    name: z.string().meta({ description: "The store's name." }),
    supported_currencies: z
      .array(AdminStoreCurrencySchema)
      .meta({ description: "The store's supported currencies." }),
    default_sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel used by default in the store.' }),
    default_region_id: z
      .string()
      .meta({ description: 'The ID of the region used by default in the store.' }),
    default_location_id: z
      .string()
      .meta({ description: 'The ID of the stock location used by default in the store.' }),
    metadata: z
      .object({})
      .meta({
        description: "The store's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store was updated.' }),
    supported_locales: z
      .array(AdminStoreLocaleSchema)
      .meta({ description: "The store's supported locales." }),
  })
  .meta({ description: "The store's details." })
  .meta({ ref: 'AdminStore' })

export type AdminStore = z.infer<typeof AdminStoreSchema>

export const AdminStoreCreditAccountSchema = z
  .object({
    customer: AdminCustomerSchema,
    id: z.string().meta({ description: "The store credit account's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the store credit account belongs to.' })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The store credit account's currency code.", examples: ['usd'] }),
    credits: z.number().meta({ description: "The account's credits." }),
    debits: z.number().meta({ description: "The account's debits." }),
    balance: z.number().meta({ description: "The account's balance." }),
    metadata: z
      .object({})
      .meta({
        description: "The store credit account's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store credit account was created at.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store credit account was updated at.' }),
    code: z.string().meta({ description: "The store credit account's code." }).exactOptional(),
  })
  .meta({ description: "The store credit account's details." })
  .meta({ ref: 'AdminStoreCreditAccount' })

export type AdminStoreCreditAccount = z.infer<typeof AdminStoreCreditAccountSchema>

export const AdminStoreCreditAccountResponseSchema = z
  .object({ store_credit_account: AdminStoreCreditAccountSchema })
  .meta({ description: "The store credit account's details." })
  .meta({ ref: 'AdminStoreCreditAccountResponse' })

export type AdminStoreCreditAccountResponse = z.infer<typeof AdminStoreCreditAccountResponseSchema>

export const AdminStoreCreditAccountsResponseSchema = z
  .object({
    limit: z
      .number()
      .meta({ description: 'The maximum number of store credit accounts to return.' }),
    offset: z
      .number()
      .meta({
        description: 'The number of store credit accounts to skip before retrieving the results.',
      }),
    count: z.number().meta({ description: 'The total number of store credit accounts available.' }),
    store_credit_accounts: z
      .array(AdminStoreCreditAccountSchema)
      .meta({ description: 'The list of store credit accounts.' }),
    estimate_count: z
      .number()
      .meta({ description: "The store credit account's estimate count.", deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of store credit accounts.' })
  .meta({ ref: 'AdminStoreCreditAccountsResponse' })

export type AdminStoreCreditAccountsResponse = z.infer<
  typeof AdminStoreCreditAccountsResponseSchema
>

export const AdminStoreListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    stores: z.array(AdminStoreSchema).meta({ description: 'The list of stores.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of stores.' })
  .meta({ ref: 'AdminStoreListResponse' })

export type AdminStoreListResponse = z.infer<typeof AdminStoreListResponseSchema>

export const AdminStoreResponseSchema = z
  .object({ store: AdminStoreSchema })
  .meta({ description: "The store's details." })
  .meta({ ref: 'AdminStoreResponse' })

export type AdminStoreResponse = z.infer<typeof AdminStoreResponseSchema>

export const AdminTaxProviderSchema = z
  .object({
    id: z.string().meta({ description: "The tax provider's ID.", examples: ['tp_taxjar_taxjar'] }),
    is_enabled: z
      .boolean()
      .meta({ description: 'Whether the tax provider is enabled in the Medusa application.' }),
  })
  .meta({ description: "The tax provider's details." })
  .meta({ ref: 'AdminTaxProvider' })

export type AdminTaxProvider = z.infer<typeof AdminTaxProviderSchema>

export const AdminTaxRegionSchema = z
  .object({
    id: z.string().meta({ description: "The tax region's ID." }),
    country_code: z
      .string()
      .meta({ description: "The tax region's country code.", examples: ['us'] }),
    province_code: z
      .string()
      .meta({
        description: "The tax region's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The tax region's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    parent_id: z.string().meta({ description: 'The ID of the parent tax region.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax region was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax region was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax region was deleted.' }),
    created_by: z.string().meta({ description: 'The ID of the user that created the tax region.' }),
    tax_rates: z.array(z.object({})).meta({ description: "The tax region's rates." }),
    parent: z.object({}),
    children: z.array(z.object({})).meta({ description: "The tax region's children." }),
  })
  .meta({ description: "The tax region's details." })
  .meta({ ref: 'AdminTaxRegion' })

export type AdminTaxRegion = z.infer<typeof AdminTaxRegionSchema>

export const AdminTaxRateRuleSchema = z
  .object({
    reference: z
      .string()
      .meta({
        description: 'The name of the table this rule references.',
        examples: ['product_type'],
      }),
    reference_id: z
      .string()
      .meta({
        description: 'The ID of a record in the table that this rule references.',
        examples: ['ptyp_1'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax rate rule was created.' }),
  })
  .meta({ description: "The tax rate rule's details." })
  .meta({ ref: 'AdminTaxRateRule' })

export type AdminTaxRateRule = z.infer<typeof AdminTaxRateRuleSchema>

export const AdminTaxRateSchema = z
  .object({
    id: z.string().meta({ description: "The tax rate's ID." }),
    rate: z.number().meta({ description: 'The rate to charge.', examples: [10] }),
    code: z.string().meta({ description: 'The code the tax rate is identified by.' }),
    name: z.string().meta({ description: "The tax rate's name." }),
    metadata: z
      .object({})
      .meta({
        description: "The tax rate's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    tax_region_id: z
      .string()
      .meta({ description: 'The ID of the tax region this rate belongs to.' }),
    is_combinable: z
      .boolean()
      .meta({
        description: 'Whether the tax rate should be combined with parent rates.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      }),
    is_default: z
      .boolean()
      .meta({ description: 'Whether this tax rate is the default in the tax region.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax rate was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax rate was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax rate was deleted.' }),
    created_by: z.string().meta({ description: 'The ID of the user that created the tax rate.' }),
    tax_region: AdminTaxRegionSchema,
    rules: z.array(AdminTaxRateRuleSchema).meta({ description: "The tax rate's rules." }),
  })
  .meta({ description: "The tax rate's details." })
  .meta({ ref: 'AdminTaxRate' })

export type AdminTaxRate = z.infer<typeof AdminTaxRateSchema>

export const AdminTaxRateDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The tax rate's ID." }),
    object: z.string().default('tax_rate').meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the tax rate was deleted.' }),
  })
  .meta({ description: 'The details of the tax rate deletion.' })
  .meta({ ref: 'AdminTaxRateDeleteResponse' })

export type AdminTaxRateDeleteResponse = z.infer<typeof AdminTaxRateDeleteResponseSchema>

export const AdminTaxRateResponseSchema = z
  .object({ tax_rate: AdminTaxRateSchema })
  .meta({ description: "The tax rate's details." })
  .meta({ ref: 'AdminTaxRateResponse' })

export type AdminTaxRateResponse = z.infer<typeof AdminTaxRateResponseSchema>

export const AdminTaxRegionDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The tax region's ID." }),
    object: z
      .string()
      .default('tax_region')
      .meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the tax region was deleted.' }),
  })
  .meta({ description: 'The details of the tax region deletion.' })
  .meta({ ref: 'AdminTaxRegionDeleteResponse' })

export type AdminTaxRegionDeleteResponse = z.infer<typeof AdminTaxRegionDeleteResponseSchema>

export const AdminTaxRegionResponseSchema = z
  .object({ tax_region: AdminTaxRegionSchema })
  .meta({ description: "The tax region's details." })
  .meta({ ref: 'AdminTaxRegionResponse' })

export type AdminTaxRegionResponse = z.infer<typeof AdminTaxRegionResponseSchema>

export const AdminTransactionSchema = z
  .object({
    id: z.string().meta({ description: "The transaction's ID." }),
    account_id: z
      .string()
      .meta({ description: 'The ID of the store credit account that the transaction belongs to.' }),
    type: z.enum(['credit', 'debit']).meta({ description: "The transaction's type." }),
    amount: z.number().meta({ description: "The transaction's amount." }),
    account: AdminStoreCreditAccountSchema,
    note: z.string().meta({ description: "The transaction's note." }).exactOptional(),
    reference: z.string().meta({ description: "The transaction's reference." }).exactOptional(),
    reference_id: z
      .string()
      .meta({ description: "The transaction's reference ID." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The transaction's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the transaction was created at.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the transaction was updated at.' }),
  })
  .meta({ description: "The transaction's details." })
  .meta({ ref: 'AdminTransaction' })

export type AdminTransaction = z.infer<typeof AdminTransactionSchema>

export const AdminTransactionsResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of transactions to return.' }),
    offset: z
      .number()
      .meta({ description: 'The number of transactions to skip before retrieving the results.' }),
    count: z.number().meta({ description: 'The total number of transactions available.' }),
    transactions: z
      .array(AdminTransactionSchema)
      .meta({ description: 'The list of transactions.' }),
    estimate_count: z
      .number()
      .meta({ description: "The store credit account's estimate count.", deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of transactions.' })
  .meta({ ref: 'AdminTransactionsResponse' })

export type AdminTransactionsResponse = z.infer<typeof AdminTransactionsResponseSchema>

export const AdminTransferOrderToGuestSchema = z
  .object({
    email: z.email().meta({ description: 'The email to which the order will be transferred.' }),
    internal_note: z
      .string()
      .meta({ description: 'The internal note for the order transfer.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Details of the order transfer to a guest.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the order transfer to a guest.' })
  .meta({ ref: 'AdminTransferOrderToGuest' })

export type AdminTransferOrderToGuest = z.infer<typeof AdminTransferOrderToGuestSchema>

export const AdminTranslationEntitiesResponseSchema = z
  .object({
    data: z
      .array(
        z.object({
          id: z.string().meta({ description: "The entity's ID." }),
          translations: z
            .array(AdminTranslationSchema)
            .meta({ description: "The entity's translations." }),
        }),
      )
      .meta({ description: 'The list of translatable entities.' }),
    count: z.number().meta({ description: 'The total number of translatable entities.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    limit: z
      .number()
      .meta({ description: 'The maximum number of items returned in the response.' }),
  })
  .meta({ description: 'The list of translatable entities.' })
  .meta({ ref: 'AdminTranslationEntitiesResponse' })

export type AdminTranslationEntitiesResponse = z.infer<
  typeof AdminTranslationEntitiesResponseSchema
>

export const AdminTranslationSettingsResponseSchema = z
  .object({
    translation_settings: z.object({}).meta({ description: 'The translation settings details.' }),
  })
  .meta({ description: "The translation settings' details." })
  .meta({ ref: 'AdminTranslationSettingsResponse' })

export type AdminTranslationSettingsResponse = z.infer<
  typeof AdminTranslationSettingsResponseSchema
>

export const AdminTranslationStatisticsResponseSchema = z
  .object({
    statistics: z
      .record(
        z.string(),
        z.object({
          by_locale: z
            .record(
              z.string(),
              z.object({
                expected: z
                  .number()
                  .meta({ description: 'The total number of translatable fields.' })
                  .exactOptional(),
                translated: z
                  .number()
                  .meta({ description: 'The number of translated fields.' })
                  .exactOptional(),
                missing: z
                  .number()
                  .meta({ description: 'The number of fields that are yet to be translated.' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
              examples: [{ 'fr-FR': { expected: 150, translated: 120, missing: 30 } }],
            })
            .exactOptional(),
          expected: z
            .number()
            .meta({
              description: 'The total number of translatable fields across specified locales.',
            })
            .exactOptional(),
          translated: z
            .number()
            .meta({ description: 'The number of translated fields across specified locales.' })
            .exactOptional(),
          missing: z
            .number()
            .meta({
              description:
                'The number of fields that are yet to be translated across specified locales.',
            })
            .exactOptional(),
        }),
      )
      .meta({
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
      }),
  })
  .meta({ description: 'The translation statistics details.' })
  .meta({ ref: 'AdminTranslationStatisticsResponse' })

export type AdminTranslationStatisticsResponse = z.infer<
  typeof AdminTranslationStatisticsResponseSchema
>

export const AdminTranslationsBatchResponseSchema = z
  .object({
    created: z.array(AdminTranslationSchema).meta({ description: 'The created translations.' }),
    updated: z.array(AdminTranslationSchema).meta({ description: 'The updated translations.' }),
    deleted: z
      .object({
        ids: z
          .array(z.string().meta({ description: 'A translation ID.' }))
          .meta({ description: 'The IDs of the deleted translations.' }),
        object: z
          .string()
          .default('translation')
          .meta({ description: 'The type of object deleted.' }),
        deleted: z
          .boolean()
          .meta({ description: 'Whether the translations were successfully deleted.' }),
      })
      .meta({ description: 'Summary of the deleted translations.' }),
  })
  .meta({ description: 'The batch response for managing translations.' })
  .meta({ ref: 'AdminTranslationsBatchResponse' })

export type AdminTranslationsBatchResponse = z.infer<typeof AdminTranslationsBatchResponseSchema>

export const AdminUnassignUserRoleSchema = z
  .object({
    scope: z
      .string()
      .meta({
        description:
          "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
      })
      .exactOptional(),
    scope_id: z
      .string()
      .meta({
        description:
          "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The scope to unassign the role from the user in.' })
  .meta({ ref: 'AdminUnassignUserRole' })

export type AdminUnassignUserRole = z.infer<typeof AdminUnassignUserRoleSchema>

export const AdminUnassignUserRolesSchema = z
  .object({
    assignments: z
      .array(
        z
          .object({
            role_id: z
              .string()
              .meta({ description: 'The ID of the role to unassign from the user.' }),
            scope: z
              .string()
              .meta({
                description:
                  "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
              })
              .exactOptional(),
            scope_id: z
              .string()
              .meta({
                description:
                  "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
              })
              .exactOptional(),
          })
          .meta({ description: 'A role to unassign from the user.' }),
      )
      .meta({ description: 'The roles to unassign from the user.' })
      .exactOptional(),
  })
  .meta({ description: 'The RBAC roles to unassign from a user.' })
  .meta({ ref: 'AdminUnassignUserRoles' })

export type AdminUnassignUserRoles = z.infer<typeof AdminUnassignUserRolesSchema>

export const AdminUpdateApiKeySchema = z
  .object({ title: z.string().meta({ description: "The API key's title." }) })
  .meta({ description: 'The details to update in an API key.' })
  .meta({ ref: 'AdminUpdateApiKey' })

export type AdminUpdateApiKey = z.infer<typeof AdminUpdateApiKeySchema>

export const AdminUpdateClaimItemSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the return reason associated with the item.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: "A note that's only viewed by admin users." })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the item.' })
  .meta({ ref: 'AdminUpdateClaimItem' })

export type AdminUpdateClaimItem = z.infer<typeof AdminUpdateClaimItemSchema>

export const AdminUpdateClaimOutboundItemSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the return reason associated with the item.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: "A note that's only viewed by admin users." })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the item.' })
  .meta({ ref: 'AdminUpdateClaimOutboundItem' })

export type AdminUpdateClaimOutboundItem = z.infer<typeof AdminUpdateClaimOutboundItemSchema>

export const AdminUpdateCustomerGroupSchema = z
  .object({
    name: z.string().meta({ description: "The customer group's name." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The customer group's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a customer group.' })
  .meta({ ref: 'AdminUpdateCustomerGroup' })

export type AdminUpdateCustomerGroup = z.infer<typeof AdminUpdateCustomerGroupSchema>

export const AdminUpdateDraftOrderSchema = z
  .object({
    email: z
      .email()
      .meta({ description: 'The customer email associated with the draft order.' })
      .exactOptional(),
    shipping_address: OrderAddressSchema.exactOptional(),
    billing_address: OrderAddressSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The draft order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer associated with the draft order.' })
      .exactOptional(),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel associated with the draft order.' })
      .exactOptional(),
    locale: z.string().meta({ description: "The draft order's locale." }).exactOptional(),
  })
  .meta({ description: 'The data to update in the draft order.' })
  .meta({ ref: 'AdminUpdateDraftOrder' })

export type AdminUpdateDraftOrder = z.infer<typeof AdminUpdateDraftOrderSchema>

export const AdminUpdateDraftOrderActionItemSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }),
    unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users about the item.' })
      .exactOptional(),
  })
  .meta({ description: "The updates to make on a draft order's item." })
  .meta({ ref: 'AdminUpdateDraftOrderActionItem' })

export type AdminUpdateDraftOrderActionItem = z.infer<typeof AdminUpdateDraftOrderActionItemSchema>

export const AdminUpdateDraftOrderActionShippingMethodSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    custom_amount: z
      .number()
      .meta({
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users about the shipping method.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The updates to make on a changed shipping method.' })
  .meta({ ref: 'AdminUpdateDraftOrderActionShippingMethod' })

export type AdminUpdateDraftOrderActionShippingMethod = z.infer<
  typeof AdminUpdateDraftOrderActionShippingMethodSchema
>

export const AdminUpdateDraftOrderItemSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }),
    unit_price: z.number().meta({ description: "The item's unit price." }).exactOptional(),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users about the item.' })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }).exactOptional(),
  })
  .meta({ description: "The updates to make on a draft order's item." })
  .meta({ ref: 'AdminUpdateDraftOrderItem' })

export type AdminUpdateDraftOrderItem = z.infer<typeof AdminUpdateDraftOrderItemSchema>

export const AdminUpdateDraftOrderShippingMethodSchema = z
  .object({
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' })
      .exactOptional(),
    custom_amount: z
      .number()
      .meta({
        description:
          "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
      })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users about the shipping method.' })
      .exactOptional(),
  })
  .meta({ description: "The updates to make on a draft order's shipping method." })
  .meta({ ref: 'AdminUpdateDraftOrderShippingMethod' })

export type AdminUpdateDraftOrderShippingMethod = z.infer<
  typeof AdminUpdateDraftOrderShippingMethodSchema
>

export const AdminUpdateExchangeOutboundItemSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note only viewed by admin users.' })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in an outbound item.' })
  .meta({ ref: 'AdminUpdateExchangeOutboundItem' })

export type AdminUpdateExchangeOutboundItem = z.infer<typeof AdminUpdateExchangeOutboundItemSchema>

export const AdminUpdateFulfillmentSetServiceZoneSchema = z
  .object({
    name: z.string().meta({ description: "The service zone's name." }).exactOptional(),
    geo_zones: z
      .array(
        z.xor([
          z
            .object({
              type: z.string().default('country').meta({ description: "The geo zone's type." }),
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              id: z
                .string()
                .meta({ description: 'The ID of an existing geo zone.' })
                .exactOptional(),
            })
            .meta({ description: 'A country geo zone.' }),
          z
            .object({
              type: z.string().default('province').meta({ description: "The geo zone's type." }),
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              id: z
                .string()
                .meta({ description: 'The ID of an existing geo zone.' })
                .exactOptional(),
            })
            .meta({ description: 'A province geo zone.' }),
          z
            .object({
              type: z.string().default('city').meta({ description: "The geo zone's type." }),
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              city: z.string().meta({ description: "The geo zone's city." }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              id: z
                .string()
                .meta({ description: 'The ID of an existing geo zone.' })
                .exactOptional(),
            })
            .meta({ description: 'A city geo zone' }),
          z
            .object({
              type: z.string().default('zip').meta({ description: "The geo zone's type." }),
              metadata: z
                .object({})
                .meta({
                  description: "The geo zone's metadata.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/api/admin#manage-metadata',
                    description: 'Learn how to manage metadata',
                  },
                }),
              city: z.string().meta({ description: "The geo zone's city." }),
              country_code: z.string().meta({ description: "The geo zone's country code." }),
              province_code: z
                .string()
                .meta({
                  description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
                  examples: ['us-ca'],
                  externalDocs: {
                    url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                    description: 'Learn more about ISO 3166-2',
                  },
                }),
              postal_expression: z
                .object({})
                .meta({ description: "The geo zone's postal expression or ZIP code." }),
              id: z
                .string()
                .meta({ description: 'The ID of an existing geo zone.' })
                .exactOptional(),
            })
            .meta({ description: 'A ZIP geo zone.' }),
        ]),
      )
      .meta({ description: "The service zone's associated geo zones." })
      .exactOptional(),
  })
  .meta({ description: "The service zone's details." })
  .meta({ ref: 'AdminUpdateFulfillmentSetServiceZone' })

export type AdminUpdateFulfillmentSetServiceZone = z.infer<
  typeof AdminUpdateFulfillmentSetServiceZoneSchema
>

export const AdminUpdateGiftCardParamsSchema = z
  .object({
    status: z
      .enum(['pending', 'redeemed'])
      .meta({ description: "The gift card's status." })
      .exactOptional(),
    value: z.number().meta({ description: "The gift card's amount." }).exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the gift card belongs to.' })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The gift card's currency code.", examples: ['usd'] })
      .exactOptional(),
    note: z.string().meta({ description: "The gift card's note." }).exactOptional(),
    expires_at: z
      .string()
      .meta({ description: 'The date the gift card expires at.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The gift card's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the gift card.' })
  .meta({ ref: 'AdminUpdateGiftCardParams' })

export type AdminUpdateGiftCardParams = z.infer<typeof AdminUpdateGiftCardParamsSchema>

export const AdminUpdateInventoryItemSchema = z
  .object({
    sku: z.string().meta({ description: "The inventory item's SKU." }).exactOptional(),
    hs_code: z.string().meta({ description: "The inventory item's HS code." }).exactOptional(),
    weight: z.number().meta({ description: "The inventory item's weight." }).exactOptional(),
    length: z.number().meta({ description: "The inventory item's length." }).exactOptional(),
    height: z.number().meta({ description: "The inventory item's height." }).exactOptional(),
    width: z.number().meta({ description: "The inventory item's width." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The inventory item's origin country." })
      .exactOptional(),
    mid_code: z.string().meta({ description: "The inventory item's MID code." }).exactOptional(),
    material: z.string().meta({ description: "The inventory item's material." }).exactOptional(),
    title: z.string().meta({ description: "The inventory item's title." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The inventory item's description." })
      .exactOptional(),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the inventory item requires shipping.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({
        description:
          "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The inventory item's metadata. Can be custom data in key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    unit_of_measure: z
      .string()
      .meta({ description: "The inventory item's unit of measure.", examples: ['kg'] })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the inventory item.' })
  .meta({ ref: 'AdminUpdateInventoryItem' })

export type AdminUpdateInventoryItem = z.infer<typeof AdminUpdateInventoryItemSchema>

export const AdminUpdateInventoryLevelSchema = z
  .object({
    stocked_quantity: z
      .number()
      .meta({ description: "The inventory level's stocked quantity." })
      .exactOptional(),
    incoming_quantity: z
      .number()
      .meta({ description: "The inventory level's incoming quantity." })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the inventory level.' })
  .meta({ ref: 'AdminUpdateInventoryLevel' })

export type AdminUpdateInventoryLevel = z.infer<typeof AdminUpdateInventoryLevelSchema>

export const AdminUpdateOrderSchema = z
  .object({
    email: z.email().meta({ description: "The order's email." }).exactOptional(),
    shipping_address: OrderAddressSchema.exactOptional(),
    billing_address: OrderAddressSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
        examples: ['en-US'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the order.' })
  .meta({ ref: 'AdminUpdateOrder' })

export type AdminUpdateOrder = z.infer<typeof AdminUpdateOrderSchema>

export const AdminUpdateOrderChangeSchema = z
  .object({
    carry_over_promotions: z
      .boolean()
      .meta({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: "The order change's internal note." })
      .exactOptional(),
  })
  .meta({ description: 'The data to update in the order change.' })
  .meta({ ref: 'AdminUpdateOrderChange' })

export type AdminUpdateOrderChange = z.infer<typeof AdminUpdateOrderChangeSchema>

export const AdminUpdatePriceListSchema = z
  .object({
    title: z.string().meta({ description: "The price list's title." }).exactOptional(),
    description: z.string().meta({ description: "The price list's description." }).exactOptional(),
    starts_at: z.string().meta({ description: 'The date the price list starts.' }).exactOptional(),
    ends_at: z.string().meta({ description: 'The date the price list ends.' }).exactOptional(),
    status: z
      .enum(['active', 'draft'])
      .meta({ description: "The price list's status." })
      .exactOptional(),
    type: z
      .enum(['sale', 'override'])
      .meta({ description: "The price list's type." })
      .exactOptional(),
    rules: z
      .object({})
      .meta({
        description: "The price list's rules.",
        examples: [{ customer_group_id: ['cusgrp_123'] }],
      })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Key-value pairs of custom data.' }).exactOptional(),
  })
  .meta({ description: 'the details to update in a price list.' })
  .meta({ ref: 'AdminUpdatePriceList' })

export type AdminUpdatePriceList = z.infer<typeof AdminUpdatePriceListSchema>

export const AdminUpdatePricePreferenceSchema = z
  .object({
    attribute: z
      .string()
      .meta({ description: "The price preference's attribute.", examples: ['region_id'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: "The price preference's value.", examples: ['reg_123'] })
      .exactOptional(),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether prices are tax inclusive for this price preference.' })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the price preference.' })
  .meta({ ref: 'AdminUpdatePricePreference' })

export type AdminUpdatePricePreference = z.infer<typeof AdminUpdatePricePreferenceSchema>

export const AdminUpdateProductOptionSchema = z
  .object({
    title: z.string().meta({ description: "The option's title." }).exactOptional(),
    values: z
      .array(z.string().meta({ description: 'An option value.' }))
      .meta({ description: "The option's values." })
      .exactOptional(),
    id: z.string().meta({ description: "The option's ID." }).exactOptional(),
    ranks: z.object({}).meta({ description: "The product option's ranks." }).exactOptional(),
    is_exclusive: z
      .boolean()
      .meta({
        description:
          'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: 'Key-value pairs that hold additional information about the product option.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a product option.' })
  .meta({ ref: 'AdminUpdateProductOption' })

export type AdminUpdateProductOption = z.infer<typeof AdminUpdateProductOptionSchema>

export const AdminUpdateProductSchema = z
  .object({
    title: z.string().meta({ description: "The product's title." }).exactOptional(),
    subtitle: z.string().meta({ description: "The product's subtitle." }).exactOptional(),
    description: z.string().meta({ description: "The product's description." }).exactOptional(),
    is_giftcard: z
      .boolean()
      .meta({ description: 'Whether the product is a gift card.' })
      .exactOptional(),
    discountable: z
      .boolean()
      .meta({ description: 'Whether discounts can be applied on the product.' })
      .exactOptional(),
    images: z
      .array(
        z
          .object({ url: z.string().meta({ description: "The image's URL." }) })
          .meta({ description: "The image's details." }),
      )
      .meta({ description: "The product's images." })
      .exactOptional(),
    thumbnail: z.string().meta({ description: "The product's thumbnail URL." }).exactOptional(),
    handle: z.string().meta({ description: "The product's unique handle." }).exactOptional(),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." })
      .exactOptional(),
    type_id: z.string().meta({ description: "The ID of the product's type." }).exactOptional(),
    collection_id: z
      .string()
      .meta({ description: "The ID of the product's collection." })
      .exactOptional(),
    categories: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The category's ID." }) })
          .meta({ description: "The product's category." }),
      )
      .meta({ description: "The product's categories." })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The tag's ID." }) })
          .meta({ description: "The product's tag." }),
      )
      .meta({ description: "The product's tags." })
      .exactOptional(),
    options: z
      .array(AdminUpdateProductOptionSchema)
      .meta({ description: "The product's options." })
      .exactOptional(),
    variants: z
      .array(z.xor([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]))
      .meta({
        description:
          "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
      })
      .exactOptional(),
    sales_channels: z
      .array(
        z
          .object({ id: z.string().meta({ description: "The sales channel's ID." }) })
          .meta({ description: "The sales channel's details." }),
      )
      .meta({ description: 'The sales channels that the product is available in.' })
      .exactOptional(),
    weight: z.number().meta({ description: "The product's weight." }).exactOptional(),
    length: z.number().meta({ description: "The product's length." }).exactOptional(),
    height: z.number().meta({ description: "The product's height." }).exactOptional(),
    width: z.number().meta({ description: "The product's width." }).exactOptional(),
    hs_code: z.string().meta({ description: "The product's HS code." }).exactOptional(),
    mid_code: z.string().meta({ description: "The product's MID code." }).exactOptional(),
    origin_country: z
      .string()
      .meta({ description: "The product's origin country." })
      .exactOptional(),
    material: z.string().meta({ description: "The product's material." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product in an external or third-party system.' })
      .exactOptional(),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'AdminUpdateProduct' })

export type AdminUpdateProduct = z.infer<typeof AdminUpdateProductSchema>

export const AdminUpdateProductCategorySchema = z
  .object({
    name: z.string().meta({ description: "The product category's name." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The product category's description." })
      .exactOptional(),
    handle: z
      .string()
      .meta({ description: "The product category's handle. Must be a unique value." })
      .exactOptional(),
    is_internal: z
      .boolean()
      .meta({
        description:
          "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
      })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'Whether the product category is active.' })
      .exactOptional(),
    parent_category_id: z
      .string()
      .meta({ description: 'The ID of a parent category.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product category's metadata. Can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    rank: z
      .number()
      .meta({ description: "The product category's rank among other categories." })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description: "The product category's external ID used to link it with external systems.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the product category.' })
  .meta({ ref: 'AdminUpdateProductCategory' })

export type AdminUpdateProductCategory = z.infer<typeof AdminUpdateProductCategorySchema>

export const AdminUpdateProductOptionValueSchema = z
  .object({
    value: z.string().meta({ description: "The product option's value." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'Key-value pairs that hold additional information about the product option value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of updating a product option value.' })
  .meta({ ref: 'AdminUpdateProductOptionValue' })

export type AdminUpdateProductOptionValue = z.infer<typeof AdminUpdateProductOptionValueSchema>

export const AdminUpdateProductTagSchema = z
  .object({
    value: z.string().meta({ description: "The product tag's value." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product tag's metadata. Can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: "The product tag's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the product tag.' })
  .meta({ ref: 'AdminUpdateProductTag' })

export type AdminUpdateProductTag = z.infer<typeof AdminUpdateProductTagSchema>

export const AdminUpdateProductTypeSchema = z
  .object({
    value: z.string().meta({ description: "The product type's value." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The product type's metadata. Can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description: "The product type's external ID used to link it with external systems.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the product type.' })
  .meta({ ref: 'AdminUpdateProductType' })

export type AdminUpdateProductType = z.infer<typeof AdminUpdateProductTypeSchema>

export const AdminUpdatePromotionRuleSchema = z
  .object({
    id: z.string().meta({ description: "The buy rule's ID." }),
    operator: z
      .enum(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in'])
      .meta({
        description:
          "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
      })
      .exactOptional(),
    description: z.string().meta({ description: "The buy rule's description." }).exactOptional(),
    attribute: z
      .string()
      .meta({
        description:
          'The attribute to compare against when checking whether a promotion can be applied on a cart.',
        examples: ['items.product.id'],
      })
      .exactOptional(),
    values: z.xor([
      z.string().meta({ description: "The attribute's value.", examples: ['prod_123'] }),
      z
        .array(z.string().meta({ description: 'An attribute value.', examples: ['prod_123'] }))
        .meta({ description: 'The allowed attribute values.' }),
    ]),
  })
  .meta({ description: 'The properties to update in a buy rule.' })
  .meta({ ref: 'AdminUpdatePromotionRule' })

export type AdminUpdatePromotionRule = z.infer<typeof AdminUpdatePromotionRuleSchema>

export const AdminUpdatePropertyLabelSchema = z
  .object({
    label: z.string().meta({ description: 'The label of the property.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The property label's description." })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a property label.' })
  .meta({ ref: 'AdminUpdatePropertyLabel' })

export type AdminUpdatePropertyLabel = z.infer<typeof AdminUpdatePropertyLabelSchema>

export const AdminUpdateRefundReasonSchema = z
  .object({
    label: z.string().meta({ description: "The refund reason's label." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The refund reason's description." })
      .exactOptional(),
    code: z.string().meta({ description: "The refund reason's code." }).exactOptional(),
  })
  .meta({ description: 'The properties to update in the refund reason.' })
  .meta({ ref: 'AdminUpdateRefundReason' })

export type AdminUpdateRefundReason = z.infer<typeof AdminUpdateRefundReasonSchema>

export const AdminUpdateRegionSchema = z
  .object({
    name: z.string().meta({ description: "The region's name." }).exactOptional(),
    currency_code: z.string().meta({ description: "The region's currency code." }).exactOptional(),
    countries: z
      .array(z.string().meta({ description: 'A country code.' }))
      .meta({ description: "The region's countries." })
      .exactOptional(),
    automatic_taxes: z
      .boolean()
      .meta({ description: 'Whether taxes are calculated automatically for carts in the region.' })
      .exactOptional(),
    payment_providers: z
      .array(z.string().meta({ description: "A payment provider's ID." }))
      .meta({ description: 'The payment providers enabled in the region.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The region's metadata. Can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether the prices in the region are tax inclusive.' })
      .exactOptional(),
  })
  .meta({ description: 'The propeties to update in the region.' })
  .meta({ ref: 'AdminUpdateRegion' })

export type AdminUpdateRegion = z.infer<typeof AdminUpdateRegionSchema>

export const AdminUpdateReservationSchema = z
  .object({
    location_id: z
      .string()
      .meta({ description: 'The ID of the associated location.' })
      .exactOptional(),
    quantity: z.number().meta({ description: 'The reserved quantity.' }).exactOptional(),
    description: z.string().meta({ description: "The reservation's description." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The reservation's metadata. Can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the reservation.' })
  .meta({ ref: 'AdminUpdateReservation' })

export type AdminUpdateReservation = z.infer<typeof AdminUpdateReservationSchema>

export const AdminUpdateReturnItemsSchema = z
  .object({
    quantity: z.number().meta({ description: "The item's quantity." }).exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the associated return reason.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the item.' })
  .meta({ ref: 'AdminUpdateReturnItems' })

export type AdminUpdateReturnItems = z.infer<typeof AdminUpdateReturnItemsSchema>

export const AdminUpdateReturnReasonSchema = z
  .object({
    label: z.string().meta({ description: "The return reason's label." }),
    value: z.string().meta({ description: "The return reason's value." }),
    description: z
      .string()
      .meta({ description: "The return reason's description." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a return reason.' })
  .meta({ ref: 'AdminUpdateReturnReason' })

export type AdminUpdateReturnReason = z.infer<typeof AdminUpdateReturnReasonSchema>

export const AdminUpdateReturnRequestSchema = z
  .object({
    location_id: z
      .string()
      .meta({ description: 'The ID of the location to return items to.' })
      .exactOptional(),
    no_notification: z
      .boolean()
      .meta({
        description:
          'Whether the customer should receive notifications about updates to the return.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The return's details." })
  .meta({ ref: 'AdminUpdateReturnRequest' })

export type AdminUpdateReturnRequest = z.infer<typeof AdminUpdateReturnRequestSchema>

export const AdminUpdateReturnShippingSchema = z
  .object({
    custom_amount: z
      .number()
      .meta({ description: 'Set a custom price for the shipping method.' })
      .exactOptional(),
    internal_note: z
      .string()
      .meta({ description: 'A note viewed only by admin users.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'AdminUpdateReturnShipping' })

export type AdminUpdateReturnShipping = z.infer<typeof AdminUpdateReturnShippingSchema>

export const AdminUpdateSalesChannelSchema = z
  .object({
    name: z.string().meta({ description: "The sales channel's name." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The sales channel's description." })
      .exactOptional(),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether the sales channel is disabled.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The sales channel's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the sales channel.' })
  .meta({ ref: 'AdminUpdateSalesChannel' })

export type AdminUpdateSalesChannel = z.infer<typeof AdminUpdateSalesChannelSchema>

export const PriceRuleSchema = z
  .object({
    attribute: z.string().meta({ description: "The rule's attribute." }),
    operator: z
      .enum(['gt', 'lt', 'eq', 'lte', 'gte'])
      .meta({ description: "The rule's operator." }),
    value: z.number().meta({ description: "The rule's value." }),
  })
  .meta({ description: "The price rule's details." })
  .meta({ ref: 'PriceRule' })

export type PriceRule = z.infer<typeof PriceRuleSchema>

export const AdminUpdateShippingOptionPriceWithCurrencySchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The price's currency code.", examples: ['usd'] })
      .exactOptional(),
    amount: z.number().meta({ description: "The price's amount." }).exactOptional(),
    rules: z
      .array(PriceRuleSchema)
      .meta({
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in a shipping option price with a currency.' })
  .meta({ ref: 'AdminUpdateShippingOptionPriceWithCurrency' })

export type AdminUpdateShippingOptionPriceWithCurrency = z.infer<
  typeof AdminUpdateShippingOptionPriceWithCurrencySchema
>

export const AdminUpdateShippingOptionPriceWithRegionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
      })
      .exactOptional(),
    region_id: z
      .string()
      .meta({ description: 'The ID of the region the price is associated with.' })
      .exactOptional(),
    amount: z.number().meta({ description: "The price's amount." }).exactOptional(),
    rules: z
      .array(PriceRuleSchema)
      .meta({
        description:
          "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in a shipping option price with a region.' })
  .meta({ ref: 'AdminUpdateShippingOptionPriceWithRegion' })

export type AdminUpdateShippingOptionPriceWithRegion = z.infer<
  typeof AdminUpdateShippingOptionPriceWithRegionSchema
>

export const AdminUpdateShippingOptionRuleSchema = z
  .object({
    id: z.string().meta({ description: "The rule's ID." }),
    operator: z
      .enum(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin'])
      .meta({ description: 'The operator used to check whether a rule applies.' }),
    attribute: z
      .string()
      .meta({
        description: 'The name of a property or table that the rule applies to.',
        examples: ['customer_group'],
      }),
    value: z.xor([
      z
        .string()
        .meta({
          description: 'A value of the attribute that enables this rule.',
          examples: ['cusgroup_123'],
        }),
      z
        .array(
          z
            .string()
            .meta({
              description: 'A value of the attribute that enables this rule.',
              examples: ['cusgroup_123'],
            }),
        )
        .meta({ description: 'Values of the attribute that enable this rule.' }),
    ]),
  })
  .meta({ description: 'The properties to update in the shipping option rule.' })
  .meta({ ref: 'AdminUpdateShippingOptionRule' })

export type AdminUpdateShippingOptionRule = z.infer<typeof AdminUpdateShippingOptionRuleSchema>

export const AdminUpdateShippingOptionSchema = z
  .object({
    name: z.string().meta({ description: "The shipping option's name." }).exactOptional(),
    data: z.object({}).meta({ description: "The shipping option's data." }).exactOptional(),
    price_type: z
      .enum(['flat', 'calculated'])
      .meta({ description: "The shipping option's price type." })
      .exactOptional(),
    provider_id: z
      .string()
      .meta({ description: "The shipping option's provider id." })
      .exactOptional(),
    shipping_profile_id: z
      .string()
      .meta({ description: "The shipping option's shipping profile id." })
      .exactOptional(),
    type: AdminCreateShippingOptionTypeSchema.exactOptional(),
    type_id: z.string().meta({ description: "The shipping option's type id." }).exactOptional(),
    prices: z
      .array(
        z.xor([
          AdminUpdateShippingOptionPriceWithCurrencySchema,
          AdminUpdateShippingOptionPriceWithRegionSchema,
        ]),
      )
      .meta({
        description:
          "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
      })
      .exactOptional(),
    rules: z
      .array(z.xor([AdminCreateShippingOptionRuleSchema, AdminUpdateShippingOptionRuleSchema]))
      .meta({ description: "The shipping option's rules." })
      .exactOptional(),
    metadata: z.object({}).meta({ description: "The shipping option's metadata." }).exactOptional(),
  })
  .meta({ description: 'The properties to update in the shipping option type.' })
  .meta({ ref: 'AdminUpdateShippingOption' })

export type AdminUpdateShippingOption = z.infer<typeof AdminUpdateShippingOptionSchema>

export const AdminUpdateShippingOptionTypeSchema = z
  .object({
    code: z.string().meta({ description: "The shipping option type's code." }).exactOptional(),
    description: z
      .string()
      .meta({ description: "The shipping option type's description." })
      .exactOptional(),
    label: z.string().meta({ description: "The shipping option type's label." }).exactOptional(),
  })
  .meta({ description: 'The properties to update in the shipping option type.' })
  .meta({ ref: 'AdminUpdateShippingOptionType' })

export type AdminUpdateShippingOptionType = z.infer<typeof AdminUpdateShippingOptionTypeSchema>

export const AdminUpdateShippingProfileSchema = z
  .object({
    name: z.string().meta({ description: "The shipping profile's name." }).exactOptional(),
    type: z.string().meta({ description: "The shipping profile's type." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping profile's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the shipping profile.' })
  .meta({ ref: 'AdminUpdateShippingProfile' })

export type AdminUpdateShippingProfile = z.infer<typeof AdminUpdateShippingProfileSchema>

export const AdminUpdateStockLocationSchema = z
  .object({
    name: z.string().meta({ description: "The stock location's name." }).exactOptional(),
    address: AdminUpsertStockLocationAddressSchema.exactOptional(),
    address_id: z
      .string()
      .meta({
        description:
          'The ID of an existing stock location address to associate the stock location with.',
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The stock location's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in a stock location.' })
  .meta({ ref: 'AdminUpdateStockLocation' })

export type AdminUpdateStockLocation = z.infer<typeof AdminUpdateStockLocationSchema>

export const AdminUpdateStoreSupportedCurrencySchema = z
  .object({
    currency_code: z.string().meta({ description: "The currency's code.", examples: ['usd'] }),
    is_default: z
      .boolean()
      .meta({ description: 'Whether the currency is the default in the store.' })
      .exactOptional(),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: 'Whether prices using this currency are tax inclusive.' })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a supported currency of the store.' })
  .meta({ ref: 'AdminUpdateStoreSupportedCurrency' })

export type AdminUpdateStoreSupportedCurrency = z.infer<
  typeof AdminUpdateStoreSupportedCurrencySchema
>

export const AdminUpdateStoreSupportedLocaleSchema = z
  .object({
    locale_code: z
      .string()
      .meta({
        description:
          "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
        examples: ['fr-FR'],
      }),
  })
  .meta({ description: "The payload to update a store's supported locale." })
  .meta({ ref: 'AdminUpdateStoreSupportedLocale' })

export type AdminUpdateStoreSupportedLocale = z.infer<typeof AdminUpdateStoreSupportedLocaleSchema>

export const AdminUpdateStoreSchema = z
  .object({
    name: z.string().meta({ description: "The store's name." }).exactOptional(),
    supported_currencies: z
      .array(AdminUpdateStoreSupportedCurrencySchema)
      .meta({ description: "The store's supported currencies." })
      .exactOptional(),
    default_sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the default sales channel in the store.' })
      .exactOptional(),
    default_region_id: z
      .string()
      .meta({ description: 'The ID of the default region in the store.' })
      .exactOptional(),
    default_location_id: z
      .string()
      .meta({ description: 'The ID of the default stock location in the store.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The store's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    supported_locales: z
      .array(AdminUpdateStoreSupportedLocaleSchema)
      .meta({ description: "The store's supported locales." })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in a store.' })
  .meta({ ref: 'AdminUpdateStore' })

export type AdminUpdateStore = z.infer<typeof AdminUpdateStoreSchema>

export const AdminUpdateTaxRateSchema = z
  .object({
    rate: z.number().meta({ description: 'The rate to charge.' }).exactOptional(),
    code: z
      .string()
      .meta({ description: 'The code that the tax rate is identified by.' })
      .exactOptional(),
    rules: z
      .array(AdminCreateTaxRateRuleSchema)
      .meta({ description: "The tax rate's rules." })
      .exactOptional(),
    name: z.string().meta({ description: "The tax rate's name." }).exactOptional(),
    is_default: z
      .boolean()
      .meta({ description: 'Whether the tax rate is the default in the store.' })
      .exactOptional(),
    is_combinable: z
      .boolean()
      .meta({
        description: 'Whether the tax rate should be combined with parent rates.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tax rate's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in the tax rate.' })
  .meta({ ref: 'AdminUpdateTaxRate' })

export type AdminUpdateTaxRate = z.infer<typeof AdminUpdateTaxRateSchema>

export const AdminUpdateTaxRegionSchema = z
  .object({
    province_code: z
      .string()
      .meta({
        description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tax region's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    provider_id: z
      .string()
      .meta({
        description:
          'The ID of the tax provider to use when calculating taxes for this tax region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a tax region.' })
  .meta({ ref: 'AdminUpdateTaxRegion' })

export type AdminUpdateTaxRegion = z.infer<typeof AdminUpdateTaxRegionSchema>

export const AdminUpdateTranslationSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the translation to update.' }),
    reference: z
      .string()
      .meta({ description: 'The resource that the translation belongs to.', examples: ['product'] })
      .exactOptional(),
    reference_id: z
      .string()
      .meta({
        description:
          'The ID of the resource that the translation belongs to. For example, the ID of a product.',
        examples: ['prod_123'],
      })
      .exactOptional(),
    locale_code: z
      .string()
      .meta({ description: "The translation's locale code in BCP 47 format.", examples: ['fr-FR'] })
      .exactOptional(),
    translations: z
      .object({})
      .meta({
        description:
          'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
        examples: [
          { title: 'Chaussures Modifiées', description: 'Des chaussures élégantes et modifiées.' },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'The data for updating a translation.' })
  .meta({ ref: 'AdminUpdateTranslation' })

export type AdminUpdateTranslation = z.infer<typeof AdminUpdateTranslationSchema>

export const AdminUpdateUserSchema = z
  .object({
    first_name: z.string().meta({ description: "The user's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The user's last name." }).exactOptional(),
    avatar_url: z.string().meta({ description: "The URL of the user's avatar." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The user's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties to update in a user.' })
  .meta({ ref: 'AdminUpdateUser' })

export type AdminUpdateUser = z.infer<typeof AdminUpdateUserSchema>

export const AdminUpdateVariantInventoryItemSchema = z
  .object({
    required_quantity: z
      .number()
      .meta({
        description:
          'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
      }),
  })
  .meta({ description: "The properties to update of the variant's inventory item association." })
  .meta({ ref: 'AdminUpdateVariantInventoryItem' })

export type AdminUpdateVariantInventoryItem = z.infer<typeof AdminUpdateVariantInventoryItemSchema>

export const AdminUpdateViewConfigurationSchema = z
  .object({
    set_active: z
      .boolean()
      .meta({ description: 'Whether the view is set as active.' })
      .exactOptional(),
    name: z.string().meta({ description: "The view's name." }).exactOptional(),
    is_system_default: z
      .boolean()
      .meta({ description: 'Whether the view is the system default.' })
      .exactOptional(),
    configuration: z
      .object({
        search: z
          .string()
          .meta({ description: 'The search query used in the view.' })
          .exactOptional(),
        visible_columns: z
          .array(z.string().meta({ description: "The visible column's name." }))
          .meta({ description: "The configuration's visible columns." })
          .exactOptional(),
        column_order: z
          .array(z.string().meta({ description: "The column's name." }))
          .meta({ description: 'The columns in the order they should be displayed.' })
          .exactOptional(),
        column_widths: z
          .object({})
          .meta({ description: 'The column widths in the view.' })
          .exactOptional(),
        filters: z
          .object({})
          .meta({ description: 'The filters applied to the view.' })
          .exactOptional(),
        sorting: z
          .object({
            id: z.string().meta({ description: 'The ID of the sorting column.' }),
            desc: z.boolean().meta({ description: 'Whether the sorting is descending.' }),
          })
          .meta({ description: 'The sorting applied to the view.' })
          .exactOptional(),
      })
      .meta({ description: "The view's configuration." })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a view configuration.' })
  .meta({ ref: 'AdminUpdateViewConfiguration' })

export type AdminUpdateViewConfiguration = z.infer<typeof AdminUpdateViewConfigurationSchema>

export const AdminUploadPreSignedUrlSchema = z
  .object({
    originalname: z.string().meta({ description: "The file's original name." }),
    size: z.number().meta({ description: "The file's size in bytes." }),
    mime_type: z.string().meta({ description: "The file's mime type.", examples: ['text/csv'] }),
    access: z
      .enum(['public', 'private'])
      .meta({
        description:
          'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the file to upload.' })
  .meta({ ref: 'AdminUploadPreSignedUrl' })

export type AdminUploadPreSignedUrl = z.infer<typeof AdminUploadPreSignedUrlSchema>

export const AdminUploadPreSignedUrlResponseSchema = z
  .object({
    url: z.string().meta({ description: "The file's pre-signed upload URL." }),
    filename: z.string().meta({ description: "The file's filename." }),
    originalname: z.string().meta({ description: "The file's orignal name." }),
    mime_type: z.string().meta({ description: "The file's mime type.", examples: ['text/csv'] }),
    extension: z.string().meta({ description: "The file's extension.", examples: ['csv'] }),
    size: z.number().meta({ description: "The file's size in bytes." }),
  })
  .meta({ description: 'The result of the pre-signed URL upload request.' })
  .meta({ ref: 'AdminUploadPreSignedUrlResponse' })

export type AdminUploadPreSignedUrlResponse = z.infer<typeof AdminUploadPreSignedUrlResponseSchema>

export const AdminUserSchema = z
  .object({
    id: z.string().meta({ description: "The user's ID." }),
    email: z.email().meta({ description: "The user's email." }),
    first_name: z.string().meta({ description: "The user's first name." }),
    last_name: z.string().meta({ description: "The user's last name." }),
    avatar_url: z.string().meta({ description: "The URL of the user's avatar." }),
    metadata: z
      .object({})
      .meta({
        description: "The user's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/admin#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the user was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the user was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the user was deleted.' }),
    roles: z
      .array(z.string().meta({ description: "The role's roles." }))
      .meta({ description: "The user's roles." })
      .exactOptional(),
  })
  .meta({ description: "The user's details." })
  .meta({ ref: 'AdminUser' })

export type AdminUser = z.infer<typeof AdminUserSchema>

export const AdminUserAuthProvidersResponseSchema = z
  .object({
    providers: z
      .array(
        z.string().meta({ description: "The provider's identifier.", examples: ['emailpass'] }),
      )
      .meta({
        description:
          'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
      }),
  })
  .meta({
    description:
      'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  })
  .meta({ ref: 'AdminUserAuthProvidersResponse' })

export type AdminUserAuthProvidersResponse = z.infer<typeof AdminUserAuthProvidersResponseSchema>

export const AdminUserDeleteResponseSchema = z
  .object({
    id: z.string().meta({ description: "The user's ID." }),
    object: z.string().default('user').meta({ description: 'The name of the deleted object.' }),
    deleted: z.boolean().meta({ description: 'Whether the user was deleted.' }),
  })
  .meta({ description: 'The details of the deleted user.' })
  .meta({ ref: 'AdminUserDeleteResponse' })

export type AdminUserDeleteResponse = z.infer<typeof AdminUserDeleteResponseSchema>

export const AdminUserListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    users: z.array(AdminUserSchema).meta({ description: 'The list of users.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of users.' })
  .meta({ ref: 'AdminUserListResponse' })

export type AdminUserListResponse = z.infer<typeof AdminUserListResponseSchema>

export const AdminUserResetPasswordTokenResponseSchema = z
  .object({
    token: z
      .string()
      .meta({
        description:
          "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
      }),
  })
  .meta({
    description:
      "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  })
  .meta({ ref: 'AdminUserResetPasswordTokenResponse' })

export type AdminUserResetPasswordTokenResponse = z.infer<
  typeof AdminUserResetPasswordTokenResponseSchema
>

export const AdminUserResponseSchema = z
  .object({ user: AdminUserSchema })
  .meta({ description: "The user's details." })
  .meta({ ref: 'AdminUserResponse' })

export type AdminUserResponse = z.infer<typeof AdminUserResponseSchema>

export const AdminUserRoleListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items retrieved.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items to skip before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
    roles: z.array(AdminRbacRoleSchema).meta({ description: 'The list of roles.' }),
  })
  .meta({ description: 'The paginated list of roles assigned to the user.' })
  .meta({ ref: 'AdminUserRoleListResponse' })

export type AdminUserRoleListResponse = z.infer<typeof AdminUserRoleListResponseSchema>

export const AdminViewConfigurationSchema = z
  .object({
    id: z.string().meta({ description: "The view configuration's ID." }),
    entity: z.string().meta({ description: 'The entity the view configuration belongs to.' }),
    name: z.string().meta({ description: "The view configuration's name." }),
    user_id: z
      .string()
      .meta({
        description:
          'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
      }),
    is_system_default: z
      .boolean()
      .meta({ description: 'Whether the view configuration is the system default.' }),
    configuration: z
      .object({
        visible_columns: z
          .array(z.string().meta({ description: "The visible column's name." }))
          .meta({ description: "The configuration's visible columns." }),
        column_order: z
          .array(z.string().meta({ description: "The column's name." }))
          .meta({ description: 'The columns in the order they should be displayed.' }),
        column_widths: z
          .object({})
          .meta({ description: 'The column widths in the view.' })
          .exactOptional(),
        filters: z
          .object({})
          .meta({ description: 'The filters applied to the view.' })
          .exactOptional(),
        sorting: z
          .object({
            id: z.string().meta({ description: 'The ID of the sorting column.' }),
            desc: z.boolean().meta({ description: 'Whether the sorting is descending.' }),
          })
          .meta({ description: 'The sorting applied to the view.' })
          .exactOptional(),
        search: z.string().meta({ description: "The configuration's search." }).exactOptional(),
      })
      .meta({ description: "The view's configuration." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the view configuration was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the view configuration was updated.' }),
  })
  .meta({ description: 'The details of a view configuration.' })
  .meta({ ref: 'AdminViewConfiguration' })

export type AdminViewConfiguration = z.infer<typeof AdminViewConfigurationSchema>

export const AdminViewConfigurationResponseSchema = z
  .object({ view_configuration: AdminViewConfigurationSchema })
  .meta({ description: 'The details of a view configuration.' })
  .meta({ ref: 'AdminViewConfigurationResponse' })

export type AdminViewConfigurationResponse = z.infer<typeof AdminViewConfigurationResponseSchema>

export const AdminViewsEntityColumnsResponseSchema = z
  .object({ columns: z.array(AdminColumnSchema).meta({ description: "The view's columns." }) })
  .meta({ description: "The view's columns." })
  .meta({ ref: 'AdminViewsEntityColumnsResponse' })

export type AdminViewsEntityColumnsResponse = z.infer<typeof AdminViewsEntityColumnsResponseSchema>

export const WorkflowExecutionFnSchema = z
  .object({
    state: z
      .enum([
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
      ])
      .meta({ description: "The invokation step's state." }),
    status: z
      .enum(['idle', 'ok', 'waiting_response', 'temp_failure', 'permanent_failure'])
      .meta({ description: "The invokation step's state." }),
  })
  .meta({ description: "The state of the step's invokation function." })
  .meta({ ref: 'WorkflowExecutionFn' })

export type WorkflowExecutionFn = z.infer<typeof WorkflowExecutionFnSchema>

export const WorkflowExecutionDefinitionSchema = z
  .object({
    async: z.boolean().meta({ description: 'Whether the step is async.' }).exactOptional(),
    compensateAsync: z
      .boolean()
      .meta({ description: 'Whether the compensation function of the step is async.' })
      .exactOptional(),
    noCompensation: z
      .boolean()
      .meta({ description: "Whether the step doesn't have a compensation function." })
      .exactOptional(),
    continueOnPermanentFailure: z
      .boolean()
      .meta({
        description:
          'Whether the workflow should continue executing even if its status is changed to failed.',
      })
      .exactOptional(),
    skipOnPermanentFailure: z
      .xor([
        z
          .string()
          .meta({ description: 'The ID of the step to skip to in case of a permanent failure.' }),
        z
          .boolean()
          .meta({
            description:
              'Whether the workflow should skip subsequent steps in case of a permanent failure.',
          }),
      ])
      .exactOptional(),
    maxRetries: z
      .number()
      .meta({ description: 'The maximum number of times to retry the step.' })
      .exactOptional(),
    noWait: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
      })
      .exactOptional(),
    retryInterval: z
      .number()
      .meta({ description: 'The interval in seconds between retry attempts when the step fails.' })
      .exactOptional(),
    retryIntervalAwaiting: z
      .number()
      .meta({
        description:
          'The interval in seconds to retry a step even if its status is `waiting_response`.',
      })
      .exactOptional(),
    saveResponse: z
      .boolean()
      .meta({ description: "Whether the step's response is stored." })
      .exactOptional(),
    timeout: z
      .number()
      .meta({
        description:
          "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
      })
      .exactOptional(),
    autoRetry: z
      .boolean()
      .meta({ description: 'Whether the step should be automatically retried if it fails.' })
      .exactOptional(),
    maxAwaitingRetries: z
      .number()
      .meta({
        description:
          "The maximum number of times to retry the step while it's in the `waiting_response` state.",
      })
      .exactOptional(),
  })
  .meta({ description: "The step's definition details." })
  .meta({ ref: 'WorkflowExecutionDefinition' })

export type WorkflowExecutionDefinition = z.infer<typeof WorkflowExecutionDefinitionSchema>

export const AdminWorkflowExecutionExecutionSchema = z
  .object({
    steps: z
      .record(
        z.string(),
        z.object({
          id: z.string().meta({ description: "The step's ID." }).exactOptional(),
          invoke: WorkflowExecutionFnSchema.exactOptional(),
          definition: WorkflowExecutionDefinitionSchema.exactOptional(),
          compensate: WorkflowExecutionFnSchema.exactOptional(),
          depth: z
            .number()
            .meta({ description: "The step's depth in the workflow's execution." })
            .exactOptional(),
          startedAt: z
            .number()
            .meta({ description: 'The timestamp the step started executing.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
      }),
  })
  .meta({ description: "The workflow execution's steps details." })
  .meta({ ref: 'AdminWorkflowExecutionExecution' })

export type AdminWorkflowExecutionExecution = z.infer<typeof AdminWorkflowExecutionExecutionSchema>

export const WorkflowExecutionContextSchema = z
  .object({
    data: z
      .object({
        invoke: z
          .record(
            z.string(),
            z.object({
              output: z
                .object({
                  output: z.any().meta({ description: "the step's output" }),
                  compensateInput: z
                    .any()
                    .meta({ description: "the compensation function's input." }),
                })
                .meta({ description: "The invokation's details." })
                .exactOptional(),
            }),
          )
          .meta({ description: "The step's invokation details." }),
        payload: z.any().meta({ description: 'the payload of the transaction.' }).exactOptional(),
      })
      .meta({ description: "The context's data." })
      .exactOptional(),
    compensate: z.object({}).meta({ description: "The context's compensate." }),
    errors: z
      .array(
        z
          .object({
            error: z.object({}).meta({ description: "The error's details." }),
            action: z.string().meta({ description: "The error's action." }),
            handlerType: z.string().meta({ description: "The error's handler type." }),
          })
          .meta({ description: "The error's details." }),
      )
      .meta({ description: "The context's errors." }),
  })
  .meta({ description: "The workflow execution's context." })
  .meta({ ref: 'WorkflowExecutionContext' })

export type WorkflowExecutionContext = z.infer<typeof WorkflowExecutionContextSchema>

export const AdminWorkflowExecutionSchema = z
  .object({
    id: z.string().meta({ description: "The workflow execution's ID." }),
    workflow_id: z.string().meta({ description: 'The ID of the workflow.' }),
    transaction_id: z.string().meta({ description: "The workflow execution's transaction ID." }),
    execution: AdminWorkflowExecutionExecutionSchema,
    context: WorkflowExecutionContextSchema,
    state: z
      .enum([
        'not_started',
        'invoking',
        'waiting_to_compensate',
        'compensating',
        'done',
        'reverted',
        'failed',
      ])
      .meta({ description: "The workflow execution's state." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the workflow execution was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the workflow execution was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the workflow execution was deleted.' })
      .exactOptional(),
  })
  .meta({ description: "The workflows execution's details." })
  .meta({ ref: 'AdminWorkflowExecution' })

export type AdminWorkflowExecution = z.infer<typeof AdminWorkflowExecutionSchema>

export const AdminWorkflowExecutionResponseSchema = z
  .object({ workflow_execution: AdminWorkflowExecutionSchema })
  .meta({ description: "The workflow execution's details." })
  .meta({ ref: 'AdminWorkflowExecutionResponse' })

export type AdminWorkflowExecutionResponse = z.infer<typeof AdminWorkflowExecutionResponseSchema>

export const ApiKeyResponseSchema = z
  .object({
    id: z.string().meta({ description: "The API key's ID." }),
    token: z.string().meta({ description: "The API key's token." }),
    redacted: z
      .string()
      .meta({
        description:
          "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
      }),
    title: z.string().meta({ description: "The API key's title." }),
    type: z
      .enum(['secret', 'publishable'])
      .meta({
        description:
          "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
      }),
    last_used_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the API key was last used.' }),
    created_by: z.string().meta({ description: 'The ID of the user that created the API key.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the API key was created.' }),
    revoked_by: z.string().meta({ description: 'The ID of the user that revoked the API key.' }),
    revoked_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the API key was revoked.' }),
  })
  .meta({ description: "The API key's details." })
  .meta({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = z.infer<typeof ApiKeyResponseSchema>

export const AuthAdminSessionResponseSchema = z
  .object({ user: AdminUserSchema.meta({ description: 'The logged-in user.' }) })
  .meta({ description: "The authenticated user's details." })
  .meta({ ref: 'AuthAdminSessionResponse' })

export type AuthAdminSessionResponse = z.infer<typeof AuthAdminSessionResponseSchema>

export const AuthCallbackResponseSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'The location to redirect the user to for further authentication with the third-party provider.',
      }),
  })
  .meta({ description: "The authentication's details." })
  .meta({ ref: 'AuthCallbackResponse' })

export type AuthCallbackResponse = z.infer<typeof AuthCallbackResponseSchema>

export const AuthProviderSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
      }),
    identifier: z
      .string()
      .meta({
        description: "The provider's static identifier (for example, `oidc` or `emailpass`).",
      }),
    display_name: z
      .string()
      .meta({ description: 'The name to display for the provider in a frontend application.' }),
    flow: z
      .enum(['credentials', 'redirect'])
      .meta({
        description:
          'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
      }),
  })
  .meta({
    description:
      'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  })
  .meta({ ref: 'AuthProvider' })

export type AuthProvider = z.infer<typeof AuthProviderSchema>

export const AuthProvidersListResponseSchema = z
  .object({
    providers: z.array(AuthProviderSchema).meta({ description: 'The list of auth providers.' }),
  })
  .meta({ description: 'The response of listing the auth providers available.' })
  .meta({ ref: 'AuthProvidersListResponse' })

export type AuthProvidersListResponse = z.infer<typeof AuthProvidersListResponseSchema>

export const AuthResponseSchema = z
  .object({
    token: z
      .string()
      .meta({ description: 'The JWT token used for registration or authentication.' }),
  })
  .meta({ description: "The authentication's details." })
  .meta({ ref: 'AuthResponse' })

export type AuthResponse = z.infer<typeof AuthResponseSchema>

export const StoreCustomerAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    address_name: z.string().meta({ description: "The address's name." }),
    is_default_shipping: z
      .boolean()
      .meta({ description: 'Whether the address is used for shipping by default.' }),
    is_default_billing: z
      .boolean()
      .meta({ description: 'Whether the address is used for billing by default.' }),
    customer_id: z.string().meta({ description: 'The ID of the customer the address belongs to.' }),
    company: z.string().meta({ description: "The address's company." }),
    first_name: z.string().meta({ description: "The address's first name." }),
    last_name: z.string().meta({ description: "The address's last name." }),
    address_1: z.string().meta({ description: "The address's first line." }),
    address_2: z.string().meta({ description: "The address's second line." }),
    city: z.string().meta({ description: "The address's city." }),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['usd'] }),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      }),
    postal_code: z.string().meta({ description: "The address's postal code." }),
    phone: z.string().meta({ description: "The address's phone." }),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: "The customer address's details" })
  .meta({ ref: 'StoreCustomerAddress' })

export type StoreCustomerAddress = z.infer<typeof StoreCustomerAddressSchema>

export const StoreCustomerSchema = z
  .object({
    id: z.string().meta({ description: "The customer's ID." }),
    email: z.email().meta({ description: "The customer's email." }),
    default_billing_address_id: z
      .string()
      .meta({ description: 'The ID of the address used for billing by default.' }),
    default_shipping_address_id: z
      .string()
      .meta({ description: 'The ID of the address used for shipping by default.' }),
    company_name: z.string().meta({ description: "The customer's company name." }),
    first_name: z.string().meta({ description: "The customer's first name." }),
    last_name: z.string().meta({ description: "The customer's last name." }),
    addresses: z
      .array(StoreCustomerAddressSchema)
      .meta({ description: "The customer's addresses." }),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The customer's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the customer was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the customer was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the customer was deleted.' })
      .exactOptional(),
  })
  .meta({ description: "The customer's details." })
  .meta({ ref: 'StoreCustomer' })

export type StoreCustomer = z.infer<typeof StoreCustomerSchema>

export const AuthStoreSessionResponseSchema = z
  .object({ user: StoreCustomerSchema.meta({ description: 'The logged-in customer.' }) })
  .meta({ description: "The authenticated customer's details." })
  .meta({ ref: 'AuthStoreSessionResponse' })

export type AuthStoreSessionResponse = z.infer<typeof AuthStoreSessionResponseSchema>

export const BaseRegionCountrySchema = z
  .object({
    id: z.string().meta({ description: "The country's ID." }),
    iso_2: z
      .string()
      .meta({ description: "The country's iso 2.", examples: ['us'] })
      .exactOptional(),
    iso_3: z
      .string()
      .meta({ description: "The country's iso 3.", examples: ['usa'] })
      .exactOptional(),
    num_code: z
      .string()
      .meta({ description: "The country's num code.", examples: [840] })
      .exactOptional(),
    name: z.string().meta({ description: "The country's name." }).exactOptional(),
    display_name: z.string().meta({ description: "The country's display name." }).exactOptional(),
  })
  .meta({ description: "The country's details." })
  .meta({ ref: 'BaseRegionCountry' })

export type BaseRegionCountry = z.infer<typeof BaseRegionCountrySchema>

export const BaseRegionSchema = z
  .object({
    id: z.string().meta({ description: "The region's ID." }),
    name: z.string().meta({ description: "The region's name." }),
    currency_code: z.string().meta({ description: "The region's currency code." }),
    automatic_taxes: z
      .boolean()
      .meta({ description: "The region's automatic taxes." })
      .exactOptional(),
    countries: z
      .array(BaseRegionCountrySchema)
      .meta({ description: "The region's countries." })
      .exactOptional(),
    payment_providers: z
      .array(AdminPaymentProviderSchema)
      .meta({ description: "The region's payment providers." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The region's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The region's created at." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The region's updated at." })
      .exactOptional(),
  })
  .meta({ description: "The region's details." })
  .meta({ ref: 'BaseRegion' })

export type BaseRegion = z.infer<typeof BaseRegionSchema>

export const BaseCartAddressSchema = z
  .object({})
  .meta({ description: "The cart's shipping address." })
  .meta({ ref: 'BaseCartAddress' })

export type BaseCartAddress = z.infer<typeof BaseCartAddressSchema>

export const BaseShippingMethodTaxLineSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method this tax line belongs to.' }),
    total: z.number().meta({ description: "The method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The method's total excluding taxes, including promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The charged rate.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider used to calculate the tax line.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
  })
  .meta({ description: "The tax line's details" })
  .meta({ ref: 'BaseShippingMethodTaxLine' })

export type BaseShippingMethodTaxLine = z.infer<typeof BaseShippingMethodTaxLineSchema>

export const BaseShippingMethodAdjustmentSchema = z
  .object({
    shipping_method: z.object({}),
    shipping_method_id: z
      .string()
      .meta({ description: 'The ID of the shipping method this adjustment applies on.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    cart_id: z.string().meta({ description: 'The ID of the associated cart.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: 'The ID of the applied promotion.' })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
  })
  .meta({ description: "The adjustment's details." })
  .meta({ ref: 'BaseShippingMethodAdjustment' })

export type BaseShippingMethodAdjustment = z.infer<typeof BaseShippingMethodAdjustmentSchema>

export const BaseCartShippingMethodSchema = z
  .object({
    id: z.string().meta({ description: "The shipping method's ID." }),
    cart_id: z
      .string()
      .meta({ description: 'The ID of the cart this shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount is tax inclusive." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for fulfillment handling by third-party services.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    tax_lines: z
      .array(BaseShippingMethodTaxLineSchema)
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(BaseShippingMethodAdjustmentSchema)
      .meta({ description: "The shipping method's adjustments, such as applied promotions." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
    original_total: z
      .number()
      .meta({
        description: "The shipping method's original total before discounts, including taxes.",
      })
      .exactOptional(),
    original_subtotal: z
      .number()
      .meta({
        description: "The shipping method's original subtotal before discounts, excluding taxes.",
      })
      .exactOptional(),
    original_tax_total: z
      .number()
      .meta({ description: "The shipping method's original tax total before discounts." })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: "The shipping method's total after discounts, including taxes." })
      .exactOptional(),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's subtotal before discounts, excluding taxes." })
      .exactOptional(),
    tax_total: z
      .number()
      .meta({ description: "The shipping method's tax total after discounts." })
      .exactOptional(),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
      })
      .exactOptional(),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
      })
      .exactOptional(),
  })
  .meta({ description: "A cart's shipping method." })
  .meta({ ref: 'BaseCartShippingMethod' })

export type BaseCartShippingMethod = z.infer<typeof BaseCartShippingMethodSchema>

export const BaseCartSchema = z
  .object({
    id: z.string().meta({ description: "The cart's ID." }),
    region: BaseRegionSchema.exactOptional(),
    region_id: z.string().meta({ description: "The cart's region id." }).exactOptional(),
    customer_id: z.string().meta({ description: "The cart's customer id." }).exactOptional(),
    sales_channel_id: z
      .string()
      .meta({ description: "The cart's sales channel id." })
      .exactOptional(),
    email: z.email().meta({ description: "The cart's email." }).exactOptional(),
    currency_code: z.string().meta({ description: "The cart's currency code." }),
    shipping_address: BaseCartAddressSchema.exactOptional(),
    billing_address: BaseCartAddressSchema.exactOptional(),
    items: z.array(z.object({})).meta({ description: "The cart's items." }).exactOptional(),
    shipping_methods: z
      .array(BaseCartShippingMethodSchema)
      .meta({ description: "The cart's shipping methods." })
      .exactOptional(),
    payment_collection: BasePaymentCollectionSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The cart's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The cart's created at." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The cart's updated at." })
      .exactOptional(),
    original_item_total: z
      .number()
      .meta({
        description:
          "The sum of all line items' original totals before discounts, including taxes.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all line items' original subtotals before discounts, excluding taxes.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' original tax totals before discounts." }),
    item_total: z
      .number()
      .meta({ description: "The sum of all line items' totals after discounts, including taxes." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The sum of all line items' subtotals before discounts, excluding taxes.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' tax totals after discounts." }),
    original_total: z
      .number()
      .meta({
        description:
          "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      }),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      }),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      }),
    total: z
      .number()
      .meta({
        description: "The cart's final total after discounts and credit lines, including taxes.",
      }),
    subtotal: z
      .number()
      .meta({
        description:
          "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      }),
    tax_total: z
      .number()
      .meta({
        description:
          "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      }),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the cart, including the tax portion of discounts.',
      }),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
      }),
    gift_card_total: z.number().meta({ description: "The cart's gift card total." }),
    gift_card_tax_total: z.number().meta({ description: "The cart's gift card tax total." }),
    shipping_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' totals after discounts, including taxes.",
      }),
    shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The sum of all shipping methods' tax totals after discounts." }),
    original_shipping_total: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original totals before discounts, including taxes.",
      }),
    original_shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      }),
    original_shipping_tax_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' original tax totals before discounts.",
      }),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the cart was completed.' })
      .exactOptional(),
  })
  .meta({ description: "The item's cart." })
  .meta({ ref: 'BaseCart' })

export type BaseCart = z.infer<typeof BaseCartSchema>

export const BaseLineItemAdjustmentSchema = z
  .object({
    item: z.object({}),
    item_id: z.string().meta({ description: 'The ID of the item this adjustment applies on.' }),
    id: z.string().meta({ description: "The adjustment's ID." }),
    code: z.string().meta({ description: "The adjustment's code." }).exactOptional(),
    amount: z.number().meta({ description: "The adjustment's amount." }),
    cart_id: z.string().meta({ description: 'The ID of the cart this adjustment belongs to.' }),
    description: z.string().meta({ description: "The adjustment's description." }).exactOptional(),
    promotion_id: z
      .string()
      .meta({ description: 'The ID of the promotion applied by this adjustment.' })
      .exactOptional(),
    provider_id: z.string().meta({ description: "The adjustment's provider ID." }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the adjustment was updated.' }),
  })
  .meta({ description: "The adjustment's details." })
  .meta({ ref: 'BaseLineItemAdjustment' })

export type BaseLineItemAdjustment = z.infer<typeof BaseLineItemAdjustmentSchema>

export const BaseCartLineItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    subtitle: z.string().meta({ description: "The item's subtitle." }).exactOptional(),
    thumbnail: z.string().meta({ description: "The item's thumbnail." }).exactOptional(),
    quantity: z.number().meta({ description: "The item's quantity." }),
    product: BaseProductSchema.exactOptional(),
    product_id: z.string().meta({ description: "The item's product id." }).exactOptional(),
    product_title: z.string().meta({ description: "The item's product title." }).exactOptional(),
    product_description: z
      .string()
      .meta({ description: "The item's product description." })
      .exactOptional(),
    product_subtitle: z
      .string()
      .meta({ description: "The item's product subtitle." })
      .exactOptional(),
    product_type: z.string().meta({ description: "The item's product type." }).exactOptional(),
    product_collection: z
      .string()
      .meta({ description: "The item's product collection." })
      .exactOptional(),
    product_handle: z.string().meta({ description: "The item's product handle." }).exactOptional(),
    variant: BaseProductVariantSchema.exactOptional(),
    variant_id: z.string().meta({ description: "The item's variant id." }).exactOptional(),
    variant_sku: z.string().meta({ description: "The item's variant sku." }).exactOptional(),
    variant_barcode: z
      .string()
      .meta({ description: "The item's variant barcode." })
      .exactOptional(),
    variant_title: z.string().meta({ description: "The item's variant title." }).exactOptional(),
    variant_option_values: z
      .object({})
      .meta({ description: "The item's variant option values." })
      .exactOptional(),
    requires_shipping: z.boolean().meta({ description: "The item's requires shipping." }),
    is_discountable: z.boolean().meta({ description: "The item's is discountable." }),
    is_tax_inclusive: z.boolean().meta({ description: "The item's is tax inclusive." }),
    compare_at_unit_price: z
      .number()
      .meta({ description: "The item's compare at unit price." })
      .exactOptional(),
    unit_price: z.number().meta({ description: "The item's unit price." }),
    tax_lines: z.array(z.object({})).meta({ description: "The item's tax lines." }).exactOptional(),
    adjustments: z
      .array(BaseLineItemAdjustmentSchema)
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    cart: BaseCartSchema,
    cart_id: z.string().meta({ description: "The item's cart id." }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The item's created at." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The item's updated at." })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The item's deleted at." })
      .exactOptional(),
    original_total: z
      .number()
      .meta({ description: "The line item's original total before discounts, including taxes." })
      .exactOptional(),
    original_subtotal: z
      .number()
      .meta({ description: "The line item's original subtotal before discounts, excluding taxes." })
      .exactOptional(),
    original_tax_total: z
      .number()
      .meta({ description: "The line item's original tax total before discounts." })
      .exactOptional(),
    item_total: z
      .number()
      .meta({ description: "The line item's total after discounts, including taxes." })
      .exactOptional(),
    item_subtotal: z
      .number()
      .meta({ description: "The line item's subtotal before discounts, excluding taxes." })
      .exactOptional(),
    item_tax_total: z
      .number()
      .meta({ description: "The line item's tax total after discounts." })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: "The line item's total after discounts, including taxes." })
      .exactOptional(),
    subtotal: z
      .number()
      .meta({ description: "The line item's subtotal before discounts, excluding taxes." })
      .exactOptional(),
    tax_total: z
      .number()
      .meta({ description: "The line item's tax total after discounts." })
      .exactOptional(),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts.',
      })
      .exactOptional(),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
      })
      .exactOptional(),
  })
  .meta({ description: "The tax line's item." })
  .meta({ ref: 'BaseCartLineItem' })

export type BaseCartLineItem = z.infer<typeof BaseCartLineItemSchema>

export const BaseFulfillmentProviderSchema = z
  .object({
    id: z.string().meta({ description: "The provider's ID." }),
    is_enabled: z.boolean().meta({ description: 'Whether the provider is enabled.' }),
  })
  .meta({ description: "The fulfillment provider's details." })
  .meta({ ref: 'BaseFulfillmentProvider' })

export type BaseFulfillmentProvider = z.infer<typeof BaseFulfillmentProviderSchema>

export const BaseLineItemTaxLineSchema = z
  .object({
    item: BaseCartLineItemSchema,
    item_id: z.string().meta({ description: 'The ID of the line item this tax line belongs to.' }),
    total: z.number().meta({ description: "The item's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    id: z.string().meta({ description: "The tax line's ID." }),
    description: z.string().meta({ description: "The tax line's description." }).exactOptional(),
    tax_rate_id: z
      .string()
      .meta({ description: 'The ID of the applied tax rate.' })
      .exactOptional(),
    code: z.string().meta({ description: 'The code that the tax rate is identified by.' }),
    rate: z.number().meta({ description: 'The charged rate.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the tax provider used to calculate the tax line.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tax line was updated.' }),
  })
  .meta({ description: "The tax line's details." })
  .meta({ ref: 'BaseLineItemTaxLine' })

export type BaseLineItemTaxLine = z.infer<typeof BaseLineItemTaxLineSchema>

export const CampaignResponseSchema = z
  .object({
    id: z.string().meta({ description: "The campaign's ID." }),
    name: z.string().meta({ description: "The campaign's name." }),
    description: z.string().meta({ description: "The campaign's description." }),
    currency: z.string().meta({ description: "The campaign's currency." }),
    campaign_identifier: z.string().meta({ description: "The campaign's campaign identifier." }),
    starts_at: z.string().meta({ description: "The campaign's starts at." }),
    ends_at: z.string().meta({ description: "The campaign's ends at." }),
    budget: z
      .object({
        id: z.string().meta({ description: "The budget's ID." }),
        type: z.enum(['spend', 'usage']),
        currency_code: z.string().meta({ description: "The budget's currency code." }),
        limit: z.number().meta({ description: "The budget's limit." }),
        used: z.number().meta({ description: "The budget's used." }),
      })
      .meta({ description: "The campaign's budget." }),
  })
  .meta({ description: "The campaign's details." })
  .meta({ ref: 'CampaignResponse' })

export type CampaignResponse = z.infer<typeof CampaignResponseSchema>

export const CreateAddressSchema = z
  .object({
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer this address belongs to.' })
      .exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The address to create.' })
  .meta({ ref: 'CreateAddress' })

export type CreateAddress = z.infer<typeof CreateAddressSchema>

export const CustomerGroupInCustomerFiltersSchema = z
  .object({
    id: z.xor([
      z.string().meta({ description: "Filter by a group's ID." }),
      z
        .array(z.string().meta({ description: "A group's ID." }))
        .meta({ description: 'Filter by group IDs.' }),
    ]),
    name: z.xor([
      z.string().meta({ description: "Filter by a group's name." }),
      z
        .array(z.string().meta({ description: "A group's name." }))
        .meta({ description: 'Filter by group names.' }),
    ]),
    created_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by exact matches.' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter by the group's creation date." }),
    updated_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by exact matches.' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter by the group's update date." }),
    deleted_at: z
      .object({
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $eq: z
          .xor([
            z.string().meta({ description: 'Filter by an exact match.' }),
            z
              .array(z.string().meta({ description: 'Filter by an exact match.' }))
              .meta({ description: 'Filter by exact matches.' }),
          ])
          .exactOptional(),
        $ne: z
          .string()
          .meta({ description: 'Filter by values not equal to this parameter.' })
          .exactOptional(),
        $in: z
          .array(z.string().meta({ description: 'Filter by values in this array.' }))
          .meta({ description: 'Filter by values in this array.' })
          .exactOptional(),
        $nin: z
          .array(z.string().meta({ description: 'Filter by values not in this array.' }))
          .meta({ description: 'Filter by values not in this array.' })
          .exactOptional(),
        $not: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .object({})
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              )
              .meta({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
          ])
          .exactOptional(),
        $gt: z
          .string()
          .meta({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $gte: z
          .string()
          .meta({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lt: z
          .string()
          .meta({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $lte: z
          .string()
          .meta({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          })
          .exactOptional(),
        $like: z
          .string()
          .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
          .exactOptional(),
        $re: z
          .string()
          .meta({ description: 'Apply a regex filter. Useful for strings only.' })
          .exactOptional(),
        $ilike: z
          .string()
          .meta({ description: 'Apply a case-insensitive `like` filter. Useful for strings only.' })
          .exactOptional(),
        $fulltext: z
          .string()
          .meta({ description: 'Filter to apply on full-text properties.' })
          .exactOptional(),
        $overlap: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that have overlapping values with this parameter.' })
          .exactOptional(),
        $contains: z
          .array(
            z
              .string()
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
          )
          .meta({ description: 'Filter arrays that contain some of the values of this parameter.' })
          .exactOptional(),
        $contained: z
          .array(
            z
              .string()
              .meta({ description: 'Filter arrays that contain all values of this parameter.' }),
          )
          .meta({ description: 'Filter arrays that contain all values of this parameter.' })
          .exactOptional(),
        $exists: z
          .boolean()
          .meta({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          })
          .exactOptional(),
      })
      .meta({ description: "Filter by the group's deletion date." }),
  })
  .meta({ description: 'Filter by customer groups to get their associated customers.' })
  .meta({ ref: 'CustomerGroupInCustomerFilters' })

export type CustomerGroupInCustomerFilters = z.infer<typeof CustomerGroupInCustomerFiltersSchema>

export const ErrorSchema = z
  .object({
    code: z
      .enum(['invalid_state_error', 'invalid_request_error', 'api_error', 'unknown_error'])
      .meta({ description: 'A slug code to indicate the type of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Description of the error that occurred.',
        examples: ['first_name must be a string'],
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'A slug indicating the type of the error.' })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const InventoryLevelSchema = z
  .object({
    id: z.string().meta({ description: "The inventory level's ID." }),
    inventory_item_id: z.string().meta({ description: 'The ID of the associated inventory item.' }),
    location_id: z.string().meta({ description: 'The ID of the associated location.' }),
    stocked_quantity: z.number().meta({ description: "The inventory level's stocked quantity." }),
    reserved_quantity: z.number().meta({ description: "The inventory level's reserved quantity." }),
    available_quantity: z
      .number()
      .meta({ description: "The inventory level's available quantity." }),
    incoming_quantity: z.number().meta({ description: "The inventory level's incoming quantity." }),
    metadata: z
      .object({})
      .meta({
        description: "The inventory level's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The inventory level's details" })
  .meta({ ref: 'InventoryLevel' })

export type InventoryLevel = z.infer<typeof InventoryLevelSchema>

export const OrderReturnItemSchema = z
  .object({
    id: z.string().meta({ description: "The return item's ID." }),
    quantity: z.number().meta({ description: "The return item's quantity." }),
    received_quantity: z
      .number()
      .meta({
        description:
          'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
      })
      .exactOptional(),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the return reason associated with the item.' })
      .exactOptional(),
    item_id: z.string().meta({ description: 'The ID of the associated order item.' }),
    return_id: z
      .string()
      .meta({ description: 'The ID of the return this return item belongs to.' }),
    metadata: z
      .object({})
      .meta({
        description: "The return item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    order_id: z.string().meta({ description: 'The ID of the order the return belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' })
      .exactOptional(),
    damaged_quantity: z
      .number()
      .meta({ description: "The item's damaged quantity." })
      .exactOptional(),
  })
  .meta({ description: "The item's items." })
  .meta({ ref: 'OrderReturnItem' })

export type OrderReturnItem = z.infer<typeof OrderReturnItemSchema>

export const OrderClaimSchema = z
  .object({
    id: z.string().meta({ description: "The claim's ID." }),
    order_id: z.string().meta({ description: 'The ID of the order associated with the claim.' }),
    claim_items: z
      .array(BaseClaimItemSchema)
      .meta({ description: 'The order items targetted by the claim.' }),
    additional_items: z
      .array(BaseClaimItemSchema)
      .meta({ description: 'The outbound or new items of the claim.' }),
    return: z.object({}).exactOptional(),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }).exactOptional(),
    no_notification: z
      .boolean()
      .meta({ description: 'Whether the customer should be notified about changes in the claim.' })
      .exactOptional(),
    refund_amount: z.number().meta({ description: 'The amount to be refunded.' }).exactOptional(),
    display_id: z.number().meta({ description: "The claim's display ID." }),
    shipping_methods: z
      .array(OrderShippingMethodSchema)
      .meta({ description: "The claim's shipping methods." })
      .exactOptional(),
    transactions: z
      .array(OrderTransactionSchema)
      .meta({
        description: "The claim's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
          description: 'Learn more about transactions of orders and associated models.',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The claim's metadata, used to store custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The claim's creation date." })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "The claim's update date." })
      .exactOptional(),
    type: z.enum(['replace', 'refund']).meta({ description: "The claim's type." }),
    order: OrderSchema.exactOptional(),
    order_version: z.number().meta({ description: "The claim's order version." }),
    raw_refund_amount: z
      .xor([
        z.string().meta({ description: "The claim's raw refund amount." }),
        z.number().meta({ description: "The claim's raw refund amount." }),
        z.string().meta({ description: "The claim's raw refund amount." }),
        z.number().meta({ description: "The claim's raw refund amount." }),
      ])
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the claim.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was deleted.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the claim was canceled.' })
      .exactOptional(),
  })
  .meta({ description: "The order change's claim." })
  .meta({ ref: 'OrderClaim' })

export type OrderClaim = z.infer<typeof OrderClaimSchema>

export const ReturnSchema = z
  .object({
    id: z.string().meta({ description: "The return's ID." }),
    status: z
      .enum(['canceled', 'requested', 'received', 'partially_received'])
      .meta({ description: "The return's status." }),
    refund_amount: z
      .number()
      .meta({ description: 'The amount refunded by this return.' })
      .exactOptional(),
    order_id: z.string().meta({ description: 'The ID of the associated order.' }),
    items: z.array(OrderReturnItemSchema).meta({ description: "The return's items." }),
    shipping_methods: z
      .array(OrderShippingMethodSchema)
      .meta({ description: "The return's shipping methods." })
      .exactOptional(),
    transactions: z
      .array(OrderTransactionSchema)
      .meta({ description: "The return's transactions." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was updated.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was canceled.' })
      .exactOptional(),
    raw_refund_amount: z
      .xor([
        z.string().meta({ description: "The return order's raw refund amount." }),
        z.number().meta({ description: "The return order's raw refund amount." }),
        z.string().meta({ description: "The return order's raw refund amount." }),
        z.number().meta({ description: "The return order's raw refund amount." }),
      ])
      .exactOptional(),
    order: OrderSchema.exactOptional(),
    exchange_id: z
      .string()
      .meta({ description: 'The ID of the exchange this return belongs to, if any.' })
      .exactOptional(),
    exchange: z.object({}).exactOptional(),
    claim_id: z
      .string()
      .meta({ description: 'The ID of the claim this return belongs to, if any.' })
      .exactOptional(),
    claim: OrderClaimSchema.exactOptional(),
    display_id: z.number().meta({ description: "The return order's display ID." }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the stock location the items are returned to.' })
      .exactOptional(),
    no_notification: z
      .boolean()
      .meta({ description: 'Whether to notify the customer about changes in the return.' })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the return.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was deleted.' })
      .exactOptional(),
    requested_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was requested.' })
      .exactOptional(),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was received.' })
      .exactOptional(),
  })
  .meta({ description: "The return's details." })
  .meta({ ref: 'Return' })

export type Return = z.infer<typeof ReturnSchema>

export const OrderExchangeSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order the exchange is created for.' }),
    additional_items: z
      .array(BaseExchangeItemSchema)
      .meta({ description: 'The new items (outbound) sent by the exchange.' }),
    no_notification: z
      .boolean()
      .meta({
        description: 'Whether to send the customer notifications when the exchange is updated.',
      })
      .exactOptional(),
    difference_due: z
      .number()
      .meta({
        description:
          'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
      })
      .exactOptional(),
    return: ReturnSchema.exactOptional(),
    return_id: z
      .string()
      .meta({ description: 'The ID of the associated exchange.' })
      .exactOptional(),
    id: z.string().meta({ description: "The exchange's ID." }),
    display_id: z.number().meta({ description: "The exchange's display ID." }),
    shipping_methods: z
      .array(OrderShippingMethodSchema)
      .meta({ description: 'The shipping methods used to send the new (outbound) items.' })
      .exactOptional(),
    transactions: z
      .array(OrderTransactionSchema)
      .meta({
        description: "The exchange's transactions.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The exchange's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the exchange was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date that the exchange was updated.' })
      .exactOptional(),
    order: OrderSchema.exactOptional(),
    order_version: z
      .number()
      .meta({ description: 'The version of the order when the exchange is applied.' }),
    raw_difference_due: z
      .xor([
        z.string().meta({ description: "The exchange's raw difference due." }),
        z.number().meta({ description: "The exchange's raw difference due." }),
        z.string().meta({ description: "The exchange's raw difference due." }),
        z.number().meta({ description: "The exchange's raw difference due." }),
      ])
      .exactOptional(),
    allow_backorder: z
      .boolean()
      .meta({
        description:
          'Whether variants that are out of stock can be added to the exchange as outbound items.',
      })
      .exactOptional(),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the exchange.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange was deleted.' })
      .exactOptional(),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange was canceled.' })
      .exactOptional(),
  })
  .meta({ description: "The order change's exchange." })
  .meta({ ref: 'OrderExchange' })

export type OrderExchange = z.infer<typeof OrderExchangeSchema>

export const OrderChangeActionSchema = z
  .object({
    id: z.string().meta({ description: "The action's ID." }),
    order_change_id: z
      .string()
      .meta({ description: 'The ID of the order change that the action belongs to.' }),
    order_change: z.object({}),
    order_id: z.string().meta({ description: 'The ID of the order the associated change is for.' }),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }),
    exchange_id: z.string().meta({ description: 'The ID of the associated exchange.' }),
    order: OrderSchema,
    reference: z
      .enum(['claim', 'exchange', 'return', 'order_shipping_method'])
      .meta({ description: 'The name of the table this action applies on.' }),
    reference_id: z.string().meta({ description: 'The ID of the record in the referenced table.' }),
    action: z
      .enum([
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
      ])
      .meta({ description: 'The applied action.' }),
    details: z
      .object({})
      .meta({
        description: "The action's details.",
        examples: [{ reference_id: 123, quantity: 1 }],
      }),
    internal_note: z.string().meta({ description: "A note that's viewed only by admin users." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the action was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the action was updated.' }),
    ordering: z
      .number()
      .meta({ description: "The action's ordering among other actions in the same order change." }),
  })
  .meta({ description: "The order change action's details." })
  .meta({ ref: 'OrderChangeAction' })

export type OrderChangeAction = z.infer<typeof OrderChangeActionSchema>

export const OrderChangeSchema = z
  .object({
    id: z.string().meta({ description: "The order change's ID." }),
    version: z
      .number()
      .meta({
        description:
          "The order change's version. This will be the order's version when the change is applied.",
      }),
    change_type: z
      .enum(['return', 'exchange', 'claim', 'edit'])
      .meta({ description: "The order change's type." })
      .exactOptional(),
    order_id: z.string().meta({ description: 'The ID of the order this change applies on.' }),
    return_id: z.string().meta({ description: 'The ID of the associated return.' }),
    exchange_id: z.string().meta({ description: 'The ID of the associated exchange.' }),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }),
    order: z.object({}),
    return_order: z.object({}),
    exchange: OrderExchangeSchema,
    claim: OrderClaimSchema,
    actions: z.array(OrderChangeActionSchema).meta({ description: "The order change's actions." }),
    status: z
      .enum(['canceled', 'requested', 'pending', 'confirmed', 'declined'])
      .meta({ description: "The order change's status." }),
    requested_by: z.string().meta({ description: 'The ID of the user that requested the change.' }),
    requested_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was requested.' }),
    confirmed_by: z
      .string()
      .meta({ description: 'The ID of the user that confirmed the order change.' }),
    confirmed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was confirmed.' }),
    declined_by: z
      .string()
      .meta({ description: 'The ID of the user that declined the order change.' }),
    declined_reason: z.string().meta({ description: 'The reason the order change was declined.' }),
    metadata: z
      .object({})
      .meta({
        description: "The order change's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    declined_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was declined.' }),
    canceled_by: z
      .string()
      .meta({ description: 'The ID of the user that canceled the order change.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was canceled.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order change was updated.' }),
    carry_over_promotions: z
      .boolean()
      .meta({
        description:
          'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
      })
      .exactOptional(),
    no_notification: z
      .boolean()
      .meta({
        description:
          "Whether to send notifications to the customer regarding the order change's updates.",
      })
      .exactOptional(),
  })
  .meta({ description: "The order change's details." })
  .meta({ ref: 'OrderChange' })

export type OrderChange = z.infer<typeof OrderChangeSchema>

export const RefundReasonResponseSchema = z
  .object({ refund_reason: AdminRefundReasonSchema })
  .meta({ description: "The refund reason's details." })
  .meta({ ref: 'RefundReasonResponse' })

export type RefundReasonResponse = z.infer<typeof RefundReasonResponseSchema>

export const SearchHighlightOptionsSchema = z
  .object({
    fields: z
      .array(z.string().meta({ description: "A field's dotted path." }))
      .meta({ description: 'The dotted paths of the fields to highlight.' }),
    pre_tag: z
      .string()
      .meta({ description: 'The tag inserted before a matched term. Defaults to `<mark>`.' })
      .exactOptional(),
    post_tag: z
      .string()
      .meta({ description: 'The tag inserted after a matched term. Defaults to `</mark>`.' })
      .exactOptional(),
    snippet: z
      .xor([
        z
          .boolean()
          .meta({
            description:
              "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          }),
        z
          .object({
            length: z.number().meta({ description: 'The length of the cropped fragment.' }),
          })
          .meta({
            description:
              "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
          }),
      ])
      .exactOptional(),
  })
  .meta({ description: "How the matched terms are highlighted in a search result's hits." })
  .meta({ ref: 'SearchHighlightOptions' })

export type SearchHighlightOptions = z.infer<typeof SearchHighlightOptionsSchema>

export const SearchVectorOptionsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
      })
      .exactOptional(),
    value: z
      .array(z.number().meta({ description: 'A component of the embedding.' }))
      .meta({
        description:
          "A pre-computed embedding to search with. It's mutually exclusive with `query`.",
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
      })
      .exactOptional(),
    semantic_ratio: z
      .number()
      .meta({
        description:
          "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The options of a vector, or semantic, search.' })
  .meta({ ref: 'SearchVectorOptions' })

export type SearchVectorOptions = z.infer<typeof SearchVectorOptionsSchema>

export const SearchOptionsSchema = z
  .object({
    attributes_to_search_on: z
      .array(z.string().meta({ description: "A field's dotted path." }))
      .meta({
        description:
          'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
      })
      .exactOptional(),
    match_strategy: z
      .enum(['any', 'all', 'last'])
      .meta({
        description:
          'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
      })
      .exactOptional(),
    typo_tolerance: z
      .boolean()
      .meta({
        description:
          "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
      })
      .exactOptional(),
    facets: z
      .array(
        z.xor([
          z.string().meta({ description: 'A facet to compute alongside the hits.' }),
          z
            .object({
              field: z.string().meta({ description: 'The dotted path of the field to facet on.' }),
              type: z
                .literal('value')
                .meta({
                  description:
                    'Count the documents per distinct value of the field. This is the default\nfacet type.',
                })
                .exactOptional(),
              limit: z
                .number()
                .meta({ description: 'The maximum number of facet values to return.' })
                .exactOptional(),
              sort: z
                .enum(['count', 'alpha'])
                .meta({
                  description:
                    'Whether to order the returned values by their count or alphabetically.',
                })
                .exactOptional(),
              query: z
                .string()
                .meta({
                  description: 'Restrict the returned facet values to those matching this string.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A facet to compute alongside the hits.' }),
          z
            .object({
              field: z.string().meta({ description: 'The dotted path of the field to facet on.' }),
              type: z
                .string()
                .meta({
                  description: 'Count the documents falling in each of the requested `ranges`.',
                }),
              ranges: z
                .array(
                  z
                    .object({
                      key: z
                        .string()
                        .meta({ description: 'A key identifying the range in the result.' })
                        .exactOptional(),
                      from: z
                        .xor([
                          z.string().meta({ description: "The range's inclusive lower bound." }),
                          z.number().meta({ description: "The range's inclusive lower bound." }),
                        ])
                        .exactOptional(),
                      to: z
                        .xor([
                          z.string().meta({ description: "The range's exclusive upper bound." }),
                          z.number().meta({ description: "The range's exclusive upper bound." }),
                        ])
                        .exactOptional(),
                    })
                    .meta({ description: 'A range to count the documents of.' }),
                )
                .meta({ description: 'The ranges to count the documents of.' })
                .exactOptional(),
            })
            .meta({ description: 'A facet to compute alongside the hits.' }),
          z
            .object({
              field: z.string().meta({ description: 'The dotted path of the field to facet on.' }),
              type: z
                .string()
                .meta({
                  description:
                    "Aggregate the field's values, such as its minimum and maximum, over the\nmatching documents.",
                }),
            })
            .meta({ description: 'A facet to compute alongside the hits.' }),
        ]),
      )
      .meta({
        description:
          'The facets to compute alongside the hits. A string is shorthand for a `value` facet on that field.',
      })
      .exactOptional(),
    disjunctive_facets: z
      .boolean()
      .meta({
        description:
          'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
      })
      .exactOptional(),
    highlight: z
      .xor([
        z
          .boolean()
          .meta({
            description:
              "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
          }),
        SearchHighlightOptionsSchema,
      ])
      .exactOptional(),
    distinct: z
      .string()
      .meta({ description: 'Return at most one hit per distinct value of this field.' })
      .exactOptional(),
    min_score: z
      .number()
      .meta({ description: 'Discard the hits scoring below this threshold.' })
      .exactOptional(),
    include_score: z
      .boolean()
      .meta({ description: "Whether to return each hit's relevance score." })
      .exactOptional(),
    locales: z
      .array(z.string().meta({ description: 'A locale in BCP 47 format.' }))
      .meta({
        description:
          'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
      })
      .exactOptional(),
    vector: SearchVectorOptionsSchema.exactOptional(),
    count: z
      .enum(['estimated', 'exact', 'none'])
      .meta({
        description:
          'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The options changing how a search query is matched, scored, and aggregated.',
  })
  .meta({ ref: 'SearchOptions' })

export type SearchOptions = z.infer<typeof SearchOptionsSchema>

export const SearchPaginationSchema = z
  .object({
    skip: z
      .number()
      .meta({
        description:
          "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
      })
      .exactOptional(),
    take: z.number().meta({ description: 'The maximum number of hits to return.' }).exactOptional(),
    order: z
      .object({})
      .meta({
        description:
          "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
      })
      .exactOptional(),
  })
  .meta({ description: "How a search query's results are paginated and sorted." })
  .meta({ ref: 'SearchPagination' })

export type SearchPagination = z.infer<typeof SearchPaginationSchema>

export const SearchResultMetadataSchema = z
  .object({
    skip: z
      .number()
      .meta({ description: 'The number of documents skipped before the returned hits.' }),
    take: z.number().meta({ description: 'The maximum number of hits returned.' }),
    count: z
      .number()
      .meta({
        description:
          "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
      }),
    next_cursor: z
      .string()
      .meta({
        description:
          "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
      })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'The free-text query that the result was computed for.' })
      .exactOptional(),
    processing_time_ms: z
      .number()
      .meta({ description: 'How long the search engine took to run the query, in milliseconds.' })
      .exactOptional(),
  })
  .meta({ description: 'The pagination and timing details of a search result.' })
  .meta({ ref: 'SearchResultMetadata' })

export type SearchResultMetadata = z.infer<typeof SearchResultMetadataSchema>

export const StoreAcceptOrderTransferSchema = z
  .object({
    token: z
      .string()
      .meta({ description: "The order transfer's token issued when the transfer was requested." }),
  })
  .meta({ description: 'The details of accepting the order transfer.' })
  .meta({ ref: 'StoreAcceptOrderTransfer' })

export type StoreAcceptOrderTransfer = z.infer<typeof StoreAcceptOrderTransferSchema>

export const StoreAddCartShippingMethodsBaseSchema = z
  .object({
    option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option to add to the cart.' }),
    data: z
      .object({})
      .meta({
        description:
          'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping#data-request-body-parameter',
          description: 'Learn more about the data parameter.',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'StoreAddCartShippingMethodsBase' })

export type StoreAddCartShippingMethodsBase = z.infer<typeof StoreAddCartShippingMethodsBaseSchema>

export const StoreAddGiftCardToCartSchema = z
  .object({ code: z.string().meta({ description: "The gift card's code." }) })
  .meta({ description: 'The details to add a gift card to the cart.' })
  .meta({ ref: 'StoreAddGiftCardToCart' })

export type StoreAddGiftCardToCart = z.infer<typeof StoreAddGiftCardToCartSchema>

export const StoreAddStoreCreditsToCartSchema = z
  .object({
    amount: z.number().meta({ description: 'The amount of store credits to add to the cart.' }),
  })
  .meta({ description: 'The details to add store credits to the cart.' })
  .meta({ ref: 'StoreAddStoreCreditsToCart' })

export type StoreAddStoreCreditsToCart = z.infer<typeof StoreAddStoreCreditsToCartSchema>

export const StoreCalculatedPriceSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the price set from which the price was selected.' }),
    is_calculated_price_price_list: z
      .boolean()
      .meta({ description: 'Whether the calculated price belongs to a price list.' })
      .exactOptional(),
    is_calculated_price_tax_inclusive: z
      .boolean()
      .meta({
        description: 'Whether the calculated price is tax inclusive.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
      })
      .exactOptional(),
    calculated_amount: z
      .number()
      .meta({
        description:
          "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
      }),
    calculated_amount_with_tax: z
      .number()
      .meta({ description: 'The `calculated_amount` with taxes applied.' })
      .exactOptional(),
    calculated_amount_without_tax: z
      .number()
      .meta({ description: 'The `calculated_amount` without taxes applied.' })
      .exactOptional(),
    is_original_price_price_list: z
      .boolean()
      .meta({ description: 'Whether the original price belongs to a price list.' })
      .exactOptional(),
    is_original_price_tax_inclusive: z
      .boolean()
      .meta({
        description: 'Whether the original price is tax inclusive.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
        },
      })
      .exactOptional(),
    original_amount: z
      .number()
      .meta({
        description:
          "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
      }),
    currency_code: z
      .string()
      .meta({
        description:
          "The currency code of the calculated price, or `null` if there isn't a calculated price.",
      }),
    calculated_price: z
      .object({
        id: z.string().meta({ description: 'The ID of the price.' }),
        price_list_id: z.string().meta({ description: 'The ID of the associated price list.' }),
        price_list_type: z
          .string()
          .meta({ description: "The price list's type. For example, `sale` or `override`." }),
        min_quantity: z
          .number()
          .meta({
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
        max_quantity: z
          .number()
          .meta({
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
      })
      .meta({ description: "The calculated price's details." })
      .exactOptional(),
    original_price: z
      .object({
        id: z.string().meta({ description: 'The ID of the price.' }),
        price_list_id: z.string().meta({ description: 'The ID of the associated price list.' }),
        price_list_type: z
          .string()
          .meta({ description: "The price list's type. For example, `sale` or `override`." }),
        min_quantity: z
          .number()
          .meta({
            description: 'The minimum quantity required in the cart for the price to apply.',
          }),
        max_quantity: z
          .number()
          .meta({
            description: 'The maximum quantity required in the cart for the price to apply.',
          }),
      })
      .meta({ description: "The origin price's details." })
      .exactOptional(),
    original_amount_with_tax: z
      .number()
      .meta({ description: 'The original amount with taxes applied.' }),
    original_amount_without_tax: z
      .number()
      .meta({ description: 'The original amount without taxes.' }),
  })
  .meta({ description: "The shipping option's calculated price." })
  .meta({ ref: 'StoreCalculatedPrice' })

export type StoreCalculatedPrice = z.infer<typeof StoreCalculatedPriceSchema>

export const StoreRegionSchema = z
  .object({
    id: z.string().meta({ description: "The region's ID." }),
    name: z.string().meta({ description: "The region's name." }),
    currency_code: z
      .string()
      .meta({ description: "The region's currency code.", examples: ['usd'] }),
    automatic_taxes: z
      .boolean()
      .meta({
        description:
          'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
      })
      .exactOptional(),
    countries: z
      .array(BaseRegionCountrySchema)
      .meta({ description: "The region's countries." })
      .exactOptional(),
    payment_providers: z
      .array(AdminPaymentProviderSchema)
      .meta({ description: "The region's payment providers." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The region's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the region was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the region was updated.' })
      .exactOptional(),
  })
  .meta({ description: "The region's details." })
  .meta({ ref: 'StoreRegion' })

export type StoreRegion = z.infer<typeof StoreRegionSchema>

export const StoreCartAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer the address belongs to.' })
      .exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: "The address's details." })
  .meta({ ref: 'StoreCartAddress' })

export type StoreCartAddress = z.infer<typeof StoreCartAddressSchema>

export const StoreProductTypeSchema = z
  .object({
    id: z.string().meta({ description: "The product type's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The product type's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product type was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product type was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product type was deleted.' })
      .exactOptional(),
    value: z.string().meta({ description: "The type's value." }),
    external_id: z
      .string()
      .meta({ description: "The type's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The product type's details." })
  .meta({ ref: 'StoreProductType' })

export type StoreProductType = z.infer<typeof StoreProductTypeSchema>

export const StoreProductOptionValueSchema = z
  .object({
    id: z.string().meta({ description: "The value's ID." }),
    value: z.string().meta({ description: 'The value.' }),
    option: z.object({}).exactOptional(),
    option_id: z
      .string()
      .meta({ description: 'The ID of the option this value belongs to.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The value's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the value was deleted.' })
      .exactOptional(),
    rank: z
      .number()
      .meta({ description: 'The rank of the value among other option values.' })
      .exactOptional(),
  })
  .meta({ description: "The product option value's details." })
  .meta({ ref: 'StoreProductOptionValue' })

export type StoreProductOptionValue = z.infer<typeof StoreProductOptionValueSchema>

export const StoreProductOptionSchema = z
  .object({
    id: z.string().meta({ description: "The option's ID." }),
    title: z.string().meta({ description: "The option's title." }),
    product: z.object({}).exactOptional(),
    values: z
      .array(StoreProductOptionValueSchema)
      .meta({ description: "The option's values." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product option was deleted.' })
      .exactOptional(),
    products: z
      .array(BaseProductSchema)
      .meta({ description: 'The products that use the option.' })
      .exactOptional(),
    is_exclusive: z
      .boolean()
      .meta({ description: 'Whether the option is exclusive to a product.' }),
  })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'StoreProductOption' })

export type StoreProductOption = z.infer<typeof StoreProductOptionSchema>

export const StoreProductVariantSchema = z
  .object({
    options: z.array(StoreProductOptionValueSchema).meta({ description: "The variant's options." }),
    product: z.object({}).exactOptional(),
    length: z.number().meta({ description: "The variant's length." }),
    title: z.string().meta({ description: "The variant's title." }),
    metadata: z
      .object({})
      .meta({
        description: "The variant's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    id: z.string().meta({ description: "The variant's ID." }),
    width: z.number().meta({ description: "The variant's width." }),
    weight: z.number().meta({ description: "The variant's weight." }),
    height: z.number().meta({ description: "The variant's height." }),
    origin_country: z.string().meta({ description: "The variant's origin country." }),
    hs_code: z.string().meta({ description: "The variant's HS code." }),
    mid_code: z.string().meta({ description: "The variant's MID code." }),
    material: z.string().meta({ description: "The variant's material." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the variant was deleted.' }),
    product_id: z
      .string()
      .meta({ description: 'The ID of the product this variant belongs to.' })
      .exactOptional(),
    sku: z.string().meta({ description: "The variant's SKU." }),
    barcode: z.string().meta({ description: "The variant's barcode." }),
    ean: z.string().meta({ description: "The variant's EAN." }),
    upc: z.string().meta({ description: "The variant's UPC." }),
    allow_backorder: z
      .boolean()
      .meta({ description: "Whether the variant can be ordered even if it's not in stock." }),
    manage_inventory: z
      .boolean()
      .meta({
        description:
          "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
          description: "Storefront guide: How to retrieve a product variant's inventory details.",
        },
      }),
    inventory_quantity: z
      .number()
      .meta({
        description:
          "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
          description: "Storefront guide: How to retrieve a product variant's inventory details.",
        },
      })
      .exactOptional(),
    variant_rank: z
      .number()
      .meta({ description: "The variant's rank among its siblings." })
      .exactOptional(),
    calculated_price: BaseCalculatedPriceSetSchema.exactOptional(),
    thumbnail: z.string().meta({ description: "The variant's thumbnail." }),
    images: z
      .array(BaseProductImageSchema)
      .meta({ description: "The variant's images." })
      .exactOptional(),
  })
  .meta({ description: "The variant's details." })
  .meta({ ref: 'StoreProductVariant' })

export type StoreProductVariant = z.infer<typeof StoreProductVariantSchema>

export const StoreCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The collection's ID." }),
    title: z.string().meta({ description: "The collection's title." }),
    handle: z.string().meta({ description: "The collection's handle." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the collection was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the collection was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the collection was deleted.' }),
    products: z
      .array(z.object({}))
      .meta({ description: "The collection's products." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The collection's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    external_id: z
      .string()
      .meta({ description: "The collection's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The collection's details." })
  .meta({ ref: 'StoreCollection' })

export type StoreCollection = z.infer<typeof StoreCollectionSchema>

export const StoreProductTagSchema = z
  .object({
    id: z.string().meta({ description: "The tag's ID." }),
    value: z.string().meta({ description: "The tag's value." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the tag was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The tag's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ description: "The tag's external ID used to link it with external systems." })
      .exactOptional(),
  })
  .meta({ description: "The tag's details." })
  .meta({ ref: 'StoreProductTag' })

export type StoreProductTag = z.infer<typeof StoreProductTagSchema>

export const StoreProductImageSchema = z
  .object({
    id: z.string().meta({ description: "The image's ID." }),
    url: z.string().meta({ description: "The image's URL." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the image was deleted.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The image's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    rank: z.number().meta({ description: "The image's rank among its sibling images" }),
  })
  .meta({ description: "The image's details." })
  .meta({ ref: 'StoreProductImage' })

export type StoreProductImage = z.infer<typeof StoreProductImageSchema>

export const StoreProductSchema = z
  .object({
    categories: z
      .array(z.object({}))
      .meta({ description: "The product's categories." })
      .exactOptional(),
    type: StoreProductTypeSchema.exactOptional(),
    length: z.number().meta({ description: "The product's length." }),
    title: z.string().meta({ description: "The product's title." }),
    status: z
      .enum(['draft', 'proposed', 'published', 'rejected'])
      .meta({ description: "The product's status." }),
    options: z.array(StoreProductOptionSchema).meta({ description: "The product's options." }),
    description: z.string().meta({ description: "The product's description." }),
    id: z.string().meta({ description: "The product's ID." }),
    metadata: z
      .object({})
      .meta({
        description: "The product's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was updated.' }),
    variants: z.array(StoreProductVariantSchema).meta({ description: "The product's variants." }),
    handle: z.string().meta({ description: "The product's handle." }),
    subtitle: z.string().meta({ description: "The product's subtitle." }),
    is_giftcard: z.boolean().meta({ description: 'Whether the product is a gift card.' }),
    thumbnail: z.string().meta({ description: "The product's thumbnail URL." }),
    width: z.number().meta({ description: "The product's width." }),
    weight: z.number().meta({ description: "The product's weight." }),
    height: z.number().meta({ description: "The product's height." }),
    origin_country: z.string().meta({ description: "The product's origin country." }),
    hs_code: z.string().meta({ description: "The product's HS code." }),
    mid_code: z.string().meta({ description: "The product's MID code." }),
    material: z.string().meta({ description: "The product's material." }),
    collection: StoreCollectionSchema.exactOptional(),
    collection_id: z
      .string()
      .meta({ description: 'The ID of the collection that the product belongs to.' }),
    type_id: z.string().meta({ description: "The ID of the product's type." }),
    tags: z
      .array(StoreProductTagSchema)
      .meta({ description: "The product's tags." })
      .exactOptional(),
    images: z.array(StoreProductImageSchema).meta({ description: "The product's images." }),
    discountable: z.boolean().meta({ description: 'Whether the product can be discounted.' }),
    external_id: z
      .string()
      .meta({ description: 'The ID of the product in an external service or system.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the product was deleted.' }),
  })
  .meta({ description: "The product's details." })
  .meta({ ref: 'StoreProduct' })

export type StoreProduct = z.infer<typeof StoreProductSchema>

export const StoreCartLineItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    title: z.string().meta({ description: "The item's title." }),
    subtitle: z.string().meta({ description: "The item's subtitle." }).exactOptional(),
    thumbnail: z.string().meta({ description: "The item's thumbnail URL." }).exactOptional(),
    quantity: z.number().meta({ description: "The item's quantity." }),
    product: StoreProductSchema.exactOptional(),
    product_id: z
      .string()
      .meta({ description: 'The ID of the associated product.' })
      .exactOptional(),
    product_title: z.string().meta({ description: "The item's product title." }).exactOptional(),
    product_description: z
      .string()
      .meta({ description: "The item's product description." })
      .exactOptional(),
    product_subtitle: z
      .string()
      .meta({ description: "The item's product subtitle." })
      .exactOptional(),
    product_type: z
      .string()
      .meta({ description: "The ID of the associated product's type." })
      .exactOptional(),
    product_collection: z
      .string()
      .meta({ description: "The ID of the associated product's collection." })
      .exactOptional(),
    product_handle: z.string().meta({ description: "The item's product handle." }).exactOptional(),
    variant: StoreProductVariantSchema.exactOptional(),
    variant_id: z
      .string()
      .meta({ description: 'The ID of the associated product variant.' })
      .exactOptional(),
    variant_sku: z.string().meta({ description: "The item's variant SKU." }).exactOptional(),
    variant_barcode: z
      .string()
      .meta({ description: "The item's variant barcode." })
      .exactOptional(),
    variant_title: z.string().meta({ description: "The item's variant title." }).exactOptional(),
    variant_option_values: z
      .object({})
      .meta({
        description: "The associated variant's value for the product's options.",
        examples: [{ Color: 'Red' }],
      })
      .exactOptional(),
    requires_shipping: z.boolean().meta({ description: 'Whether the item requires shipping.' }),
    is_discountable: z.boolean().meta({ description: 'Whether the item is discountable.' }),
    is_tax_inclusive: z.boolean().meta({ description: "Whether the item's price includes taxes." }),
    compare_at_unit_price: z
      .number()
      .meta({ description: 'The original price of the item before a promotion or sale.' })
      .exactOptional(),
    unit_price: z.number().meta({ description: 'The price of a single quantity of the item.' }),
    tax_lines: z
      .array(
        z
          .intersection(
            BaseLineItemTaxLineSchema,
            z
              .object({
                item: z
                  .object({})
                  .meta({ description: 'The details of the item that the tax line belongs to.' }),
              })
              .meta({ description: "The tax line's details." }),
          )
          .meta({ description: "The tax line's details" }),
      )
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(
        z
          .intersection(
            BaseLineItemAdjustmentSchema,
            z
              .object({
                item: z
                  .object({})
                  .meta({ description: 'The details of the item that the adjustment belongs to.' }),
              })
              .meta({ description: "The adjustment's details." }),
          )
          .meta({ description: "The adjustment's details." }),
      )
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    cart: z.object({}),
    cart_id: z.string().meta({ description: 'The ID of the cart that the line item belongs to.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was deleted.' })
      .exactOptional(),
    original_total: z
      .number()
      .meta({
        description:
          "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    item_total: z
      .number()
      .meta({
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    item_subtotal: z
      .number()
      .meta({
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    item_tax_total: z
      .number()
      .meta({
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    total: z
      .number()
      .meta({
        description:
          "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    subtotal: z
      .number()
      .meta({
        description:
          "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    tax_total: z
      .number()
      .meta({
        description:
          "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
      })
      .exactOptional(),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
      })
      .exactOptional(),
  })
  .meta({ description: "The item's details." })
  .meta({ ref: 'StoreCartLineItem' })

export type StoreCartLineItem = z.infer<typeof StoreCartLineItemSchema>

export const StoreCartShippingMethodSchema = z
  .object({
    id: z.string().meta({ description: "The shipping method's ID." }),
    cart_id: z
      .string()
      .meta({ description: 'The ID of the cart this shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount is tax inclusive." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' })
      .exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for fulfillment handling by third-party services.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    tax_lines: z
      .array(
        z
          .intersection(
            BaseShippingMethodTaxLineSchema,
            z
              .object({
                shipping_method: z
                  .object({})
                  .meta({ description: 'The details of the method that the tax line belongs to.' }),
              })
              .meta({ description: "The tax line's details." }),
          )
          .meta({ description: "The tax line's details." }),
      )
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(
        z
          .intersection(
            BaseShippingMethodAdjustmentSchema,
            z
              .object({
                shipping_method: z
                  .object({})
                  .meta({
                    description: 'The details of the method that the adjustment belongs to.',
                  }),
              })
              .meta({ description: "The adjustment's details." }),
          )
          .meta({ description: "The adjustment's details." }),
      )
      .meta({ description: "The shipping method's adjustments, such as applied promotions." })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
    original_total: z
      .number()
      .meta({
        description:
          "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    total: z
      .number()
      .meta({
        description:
          "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    subtotal: z
      .number()
      .meta({
        description:
          "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    tax_total: z
      .number()
      .meta({
        description:
          "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
      })
      .exactOptional(),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
      })
      .exactOptional(),
  })
  .meta({ description: "A cart's shipping method." })
  .meta({ ref: 'StoreCartShippingMethod' })

export type StoreCartShippingMethod = z.infer<typeof StoreCartShippingMethodSchema>

export const StorePaymentProviderSchema = z
  .object({ id: z.string().meta({ description: "The payment provider's ID." }) })
  .meta({ description: "The payment provider's details" })
  .meta({ ref: 'StorePaymentProvider' })

export type StorePaymentProvider = z.infer<typeof StorePaymentProviderSchema>

export const StorePaymentSessionSchema = z
  .object({
    id: z.string().meta({ description: "The payment session's ID." }),
    amount: z.number().meta({ description: "The payment session's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The payment session's currency code.", examples: ['usd'] }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the payment provider processing this session.' }),
    data: z
      .object({})
      .meta({
        description:
          "The payment session's data, useful for the payment provider processing the payment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        },
      }),
    context: z
      .object({})
      .meta({
        description: "The context around the payment, such as the customer's details.",
        examples: [{ customer: { id: 'cus_123' } }],
      })
      .exactOptional(),
    status: z
      .enum(['authorized', 'captured', 'canceled', 'pending', 'requires_more', 'error'])
      .meta({ description: "The payment session's status." }),
    authorized_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment session was authorized.' })
      .exactOptional(),
    payment_collection: z.object({}).exactOptional(),
    payment: BasePaymentSchema.exactOptional(),
  })
  .meta({ description: "The payment session's details." })
  .meta({ ref: 'StorePaymentSession' })

export type StorePaymentSession = z.infer<typeof StorePaymentSessionSchema>

export const StorePaymentCollectionSchema = z
  .object({
    id: z.string().meta({ description: "The payment collection's ID." }),
    currency_code: z.string().meta({ description: "The payment collection's currency code." }),
    amount: z.number().meta({ description: 'The total amount to be paid.' }),
    authorized_amount: z
      .number()
      .meta({ description: "The total authorized amount of the collection's payments." })
      .exactOptional(),
    captured_amount: z
      .number()
      .meta({ description: "The total captured amount of the collection's payments." })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: "The total refunded amount of the collection's payments." })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was completed.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the payment collection was updated.' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The payment collection's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    status: z
      .enum(['canceled', 'not_paid', 'awaiting', 'authorized', 'partially_authorized'])
      .meta({ description: "The payment collection's status." }),
    payment_providers: z
      .array(StorePaymentProviderSchema)
      .meta({
        description: "The payment provider used to process the collection's payments and sessions.",
      }),
    payment_sessions: z
      .array(StorePaymentSessionSchema)
      .meta({ description: "The payment collection's payment sessions." })
      .exactOptional(),
    payments: z
      .array(BasePaymentSchema)
      .meta({ description: "The payment collection's payments." })
      .exactOptional(),
  })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'StorePaymentCollection' })

export type StorePaymentCollection = z.infer<typeof StorePaymentCollectionSchema>

export const StoreCartPromotionSchema = z
  .object({
    id: z.string().meta({ description: "The promotion's ID." }),
    code: z.string().meta({ description: "The promotion's code." }).exactOptional(),
    is_automatic: z
      .boolean()
      .meta({ description: "The promotion's is automatic." })
      .exactOptional(),
    application_method: z
      .object({
        value: z.string().meta({ description: "The application method's value." }),
        type: z
          .enum(['fixed', 'percentage'])
          .meta({ description: "The application method's type." }),
        currency_code: z.string().meta({ description: "The application method's currency code." }),
      })
      .meta({ description: "The promotion's application method." })
      .exactOptional(),
  })
  .meta({ description: "The promotion's promotions." })
  .meta({ ref: 'StoreCartPromotion' })

export type StoreCartPromotion = z.infer<typeof StoreCartPromotionSchema>

export const StoreCartSchema = z
  .object({
    id: z.string().meta({ description: "The cart's ID." }),
    region: StoreRegionSchema.exactOptional(),
    region_id: z
      .string()
      .meta({ description: 'The ID of the region the cart belongs to.' })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer the cart belongs to.' })
      .exactOptional(),
    sales_channel_id: z
      .string()
      .meta({
        description:
          "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the customer the cart belongs to.' })
      .exactOptional(),
    currency_code: z.string().meta({ description: "The cart's currency code.", examples: ['usd'] }),
    shipping_address: StoreCartAddressSchema.exactOptional(),
    billing_address: StoreCartAddressSchema.exactOptional(),
    items: z
      .array(StoreCartLineItemSchema)
      .meta({ description: "The cart's items." })
      .exactOptional(),
    shipping_methods: z
      .array(StoreCartShippingMethodSchema)
      .meta({ description: "The cart's shipping methods." })
      .exactOptional(),
    payment_collection: StorePaymentCollectionSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The cart's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the cart was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the cart was updated.' })
      .exactOptional(),
    original_item_total: z
      .number()
      .meta({
        description:
          "The sum of all line items' original totals before discounts, including taxes.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all line items' original subtotals before discounts, excluding taxes.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' original tax totals before discounts." }),
    item_total: z
      .number()
      .meta({ description: "The sum of all line items' totals after discounts, including taxes." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The sum of all line items' subtotals before discounts, excluding taxes.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' tax totals after discounts." }),
    original_total: z
      .number()
      .meta({
        description:
          "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      }),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      }),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      }),
    total: z
      .number()
      .meta({
        description: "The cart's final total after discounts and credit lines, including taxes.",
      }),
    subtotal: z
      .number()
      .meta({
        description:
          "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      }),
    tax_total: z
      .number()
      .meta({
        description:
          "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      }),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the cart, including the tax portion of discounts.',
      }),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
      }),
    gift_card_total: z
      .number()
      .meta({ description: 'The total gift card amount applied on the cart.' }),
    gift_card_tax_total: z
      .number()
      .meta({ description: 'The total taxes applied on the gift card amount.' }),
    shipping_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' totals after discounts, including taxes.",
      }),
    shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The sum of all shipping methods' tax totals after discounts." }),
    original_shipping_total: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original totals before discounts, including taxes.",
      }),
    original_shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      }),
    original_shipping_tax_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' original tax totals before discounts.",
      }),
    promotions: z.array(StoreCartPromotionSchema).meta({ description: "The cart's promotions." }),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the cart was completed.' })
      .exactOptional(),
  })
  .meta({ description: "The cart's details." })
  .meta({ ref: 'StoreCart' })

export type StoreCart = z.infer<typeof StoreCartSchema>

export const StoreCartAddPromotionSchema = z
  .object({
    promo_codes: z
      .array(z.string().meta({ description: 'A promotion code.' }))
      .meta({ description: 'Promotion codes to add to the cart.' }),
  })
  .meta({ description: "The promotion's details." })
  .meta({ ref: 'StoreCartAddPromotion' })

export type StoreCartAddPromotion = z.infer<typeof StoreCartAddPromotionSchema>

export const StoreCartRemovePromotionSchema = z
  .object({
    promo_codes: z
      .array(z.string().meta({ description: 'A promotion code to remove from the cart.' }))
      .meta({ description: 'The promotion code to remove from the cart.' }),
  })
  .meta({ description: 'The promotion code to remove from the cart.' })
  .meta({ ref: 'StoreCartRemovePromotion' })

export type StoreCartRemovePromotion = z.infer<typeof StoreCartRemovePromotionSchema>

export const StoreCartResponseSchema = z
  .object({ cart: StoreCartSchema })
  .meta({ description: "The cart's details." })
  .meta({ ref: 'StoreCartResponse' })

export type StoreCartResponse = z.infer<typeof StoreCartResponseSchema>

export const StorePriceRuleSchema = z
  .object({
    id: z.string().meta({ description: "The price rule's ID." }),
    attribute: z.string().meta({ description: "The price rule's attribute." }),
    operator: z
      .enum(['gt', 'lt', 'eq', 'lte', 'gte'])
      .meta({ description: "The price rule's operator." }),
    value: z.string().meta({ description: "The price rule's value." }),
  })
  .meta({ description: "The price rule's details." })
  .meta({ ref: 'StorePriceRule' })

export type StorePriceRule = z.infer<typeof StorePriceRuleSchema>

export const StorePriceSchema = z
  .object({
    id: z.string().meta({ description: "The price's ID." }),
    currency_code: z
      .string()
      .meta({ description: "The price's ISO 2 currency code.", examples: ['usd'] }),
    amount: z.number().meta({ description: "The price's amount." }),
    min_quantity: z
      .number()
      .meta({ description: 'The minimum quantity required in the cart for the price to apply.' }),
    max_quantity: z
      .number()
      .meta({ description: 'The maximum quantity required in the cart for the price to apply.' }),
    price_rules: z
      .array(StorePriceRuleSchema)
      .meta({ description: "The price's rules." })
      .exactOptional(),
  })
  .meta({ description: "The price's details." })
  .meta({ ref: 'StorePrice' })

export type StorePrice = z.infer<typeof StorePriceSchema>

export const StoreCartShippingOptionSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option's ID." }),
    name: z.string().meta({ description: "The shipping option's name." }),
    price_type: z
      .enum(['flat', 'calculated'])
      .meta({
        description:
          "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      }),
    service_zone_id: z
      .string()
      .meta({ description: 'The ID of the service zone the shipping option belongs to.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider handling this option.' }),
    provider: z
      .object({
        id: z.string().meta({ description: "The provider's ID." }),
        is_enabled: z.boolean().meta({ description: 'Whether the provider is enabled.' }),
      })
      .meta({ description: "The fulfillment provider's details." }),
    type: z
      .object({
        id: z.string().meta({ description: "The type's ID." }),
        label: z.string().meta({ description: "The type's label." }),
        description: z.string().meta({ description: "The type's description." }),
        code: z.string().meta({ description: "The type's code." }),
      })
      .meta({ description: "The shipping option type's details." }),
    shipping_profile_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping profile.' }),
    amount: z
      .number()
      .meta({
        description:
          "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
      }),
    data: z
      .object({})
      .meta({
        description: "The shipping option's data, useful for the provider handling fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    prices: z.array(StorePriceSchema).meta({ description: "The shipping option's prices." }),
    calculated_price: StoreCalculatedPriceSchema,
    insufficient_inventory: z
      .boolean()
      .meta({
        description:
          "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
      }),
  })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'StoreCartShippingOption' })

export type StoreCartShippingOption = z.infer<typeof StoreCartShippingOptionSchema>

export const StoreClaimStoreCreditAccountParamsSchema = z
  .object({ code: z.string().meta({ description: "The store credit account's code." }) })
  .meta({ description: 'The parameters required to claim a store credit account.' })
  .meta({ ref: 'StoreClaimStoreCreditAccountParams' })

export type StoreClaimStoreCreditAccountParams = z.infer<
  typeof StoreClaimStoreCreditAccountParamsSchema
>

export const StoreStoreCreditAccountSchema = z
  .object({
    customer: StoreCustomerSchema,
    id: z.string().meta({ description: "The store credit account's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the store credit account belongs to.' })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The store credit account's currency code.", examples: ['usd'] }),
    credits: z.number().meta({ description: "The account's credits." }),
    debits: z.number().meta({ description: "The account's debits." }),
    balance: z.number().meta({ description: "The store credit account's balance." }),
    metadata: z
      .object({})
      .meta({
        description: "The store credit account's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store credit account was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the store credit account was updated.' }),
    code: z.string().meta({ description: "The store credit account's code." }).exactOptional(),
  })
  .meta({ description: "The store credit account's details." })
  .meta({ ref: 'StoreStoreCreditAccount' })

export type StoreStoreCreditAccount = z.infer<typeof StoreStoreCreditAccountSchema>

export const StoreClaimStoreCreditAccountResponseSchema = z
  .object({ store_credit_account: StoreStoreCreditAccountSchema })
  .meta({ description: 'The details of the claimed store credit account.' })
  .meta({ ref: 'StoreClaimStoreCreditAccountResponse' })

export type StoreClaimStoreCreditAccountResponse = z.infer<
  typeof StoreClaimStoreCreditAccountResponseSchema
>

export const StoreCollectionResponseSchema = z
  .object({ collection: StoreCollectionSchema })
  .meta({ description: "The collection's details." })
  .meta({ ref: 'StoreCollectionResponse' })

export type StoreCollectionResponse = z.infer<typeof StoreCollectionResponseSchema>

export const StoreCreateCartSchema = z
  .object({
    region_id: z
      .string()
      .meta({
        description:
          "The ID of the cart's region. This affects the prices and currency of the cart.",
      })
      .exactOptional(),
    shipping_address: StoreCartAddressSchema.exactOptional(),
    billing_address: StoreCartAddressSchema.exactOptional(),
    email: z.email().meta({ description: "The email of the cart's customer." }).exactOptional(),
    currency_code: z
      .string()
      .meta({
        description:
          "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
        examples: ['usd'],
      })
      .exactOptional(),
    items: z
      .array(StoreCartLineItemSchema)
      .meta({ description: "The cart's items." })
      .exactOptional(),
    sales_channel_id: z
      .string()
      .meta({
        description:
          "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The cart's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the cart to be created.' })
  .meta({ ref: 'StoreCreateCart' })

export type StoreCreateCart = z.infer<typeof StoreCreateCartSchema>

export const StoreCreateCustomerSchema = z
  .object({
    email: z.email().meta({ description: "The customer's email." }).exactOptional(),
    company_name: z.string().meta({ description: "The customer's company name." }).exactOptional(),
    first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The customer's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the customer to create.' })
  .meta({ ref: 'StoreCreateCustomer' })

export type StoreCreateCustomer = z.infer<typeof StoreCreateCustomerSchema>

export const StoreCreateCustomerAddressSchema = z
  .object({
    first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z.string().meta({ description: "The address's country code." }).exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    address_name: z.string().meta({ description: "The address's name." }).exactOptional(),
    is_default_shipping: z
      .boolean()
      .meta({ description: 'Whether the address is used by default for shipping during checkout.' })
      .exactOptional(),
    is_default_billing: z
      .boolean()
      .meta({ description: 'Whether the address is used by default for billing during checkout.' })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Holds custom key-value pairs.' }).exactOptional(),
  })
  .meta({ description: "The address's details." })
  .meta({ ref: 'StoreCreateCustomerAddress' })

export type StoreCreateCustomerAddress = z.infer<typeof StoreCreateCustomerAddressSchema>

export const StoreCreatePaymentCollectionSchema = z
  .object({
    cart_id: z.string().meta({ description: 'The ID of the cart this payment collection is for.' }),
  })
  .meta({ description: 'The details of the payment collection to create.' })
  .meta({ ref: 'StoreCreatePaymentCollection' })

export type StoreCreatePaymentCollection = z.infer<typeof StoreCreatePaymentCollectionSchema>

export const StoreCreateReturnItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    reason_id: z
      .string()
      .meta({ description: 'The ID of the associated return reason.' })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'A note with more details about the returned item.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the line item to create.' })
  .meta({ ref: 'StoreCreateReturnItem' })

export type StoreCreateReturnItem = z.infer<typeof StoreCreateReturnItemSchema>

export const StoreCreateReturnShippingSchema = z
  .object({
    option_id: z.string().meta({ description: 'The ID of the shipping option to use.' }),
    price: z.number().meta({ description: "The shipping's price." }).exactOptional(),
  })
  .meta({ description: "The return's shipping details." })
  .meta({ ref: 'StoreCreateReturnShipping' })

export type StoreCreateReturnShipping = z.infer<typeof StoreCreateReturnShippingSchema>

export const StoreCreateReturnSchema = z
  .object({
    order_id: z.string().meta({ description: 'The ID of the order this return is created for.' }),
    items: z.array(StoreCreateReturnItemSchema).meta({ description: "The return's items." }),
    return_shipping: StoreCreateReturnShippingSchema,
    note: z
      .string()
      .meta({ description: 'A note with more details about the return.' })
      .exactOptional(),
    receive_now: z
      .boolean()
      .meta({ description: 'Whether to mark the return as received.' })
      .exactOptional(),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location that items are returned to.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the return to create.' })
  .meta({ ref: 'StoreCreateReturn' })

export type StoreCreateReturn = z.infer<typeof StoreCreateReturnSchema>

export const StoreCurrencySchema = z
  .object({
    code: z.string().meta({ description: "The currency's code.", examples: ['usd'] }),
    symbol: z.string().meta({ description: "The currency's symbol." }),
    symbol_native: z.string().meta({ description: "The currency's symbol native." }),
    name: z.string().meta({ description: "The currency's name." }),
    decimal_digits: z.number().meta({ description: "The currency's decimal digits." }),
    rounding: z.number().meta({ description: "The currency's rounding." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the currency was deleted.' }),
  })
  .meta({ description: "The currency's details." })
  .meta({ ref: 'StoreCurrency' })

export type StoreCurrency = z.infer<typeof StoreCurrencySchema>

export const StoreCurrencyListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total count of items.' }),
    currencies: z.array(StoreCurrencySchema).meta({ description: 'The list of currencies.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of currencies.' })
  .meta({ ref: 'StoreCurrencyListResponse' })

export type StoreCurrencyListResponse = z.infer<typeof StoreCurrencyListResponseSchema>

export const StoreCurrencyResponseSchema = z
  .object({ currency: StoreCurrencySchema })
  .meta({ description: "The currency's details." })
  .meta({ ref: 'StoreCurrencyResponse' })

export type StoreCurrencyResponse = z.infer<typeof StoreCurrencyResponseSchema>

export const StoreCustomerAddressListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    addresses: z.array(StoreCustomerAddressSchema).meta({ description: 'The list of addresses.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of customer addresses.' })
  .meta({ ref: 'StoreCustomerAddressListResponse' })

export type StoreCustomerAddressListResponse = z.infer<
  typeof StoreCustomerAddressListResponseSchema
>

export const StoreCustomerAddressResponseSchema = z
  .object({ address: StoreCustomerAddressSchema })
  .meta({ description: "The address's details." })
  .meta({ ref: 'StoreCustomerAddressResponse' })

export type StoreCustomerAddressResponse = z.infer<typeof StoreCustomerAddressResponseSchema>

export const StoreCustomerResponseSchema = z
  .object({ customer: StoreCustomerSchema })
  .meta({ description: "The customer's details." })
  .meta({ ref: 'StoreCustomerResponse' })

export type StoreCustomerResponse = z.infer<typeof StoreCustomerResponseSchema>

export const StoreDeclineOrderTransferSchema = z
  .object({
    token: z
      .string()
      .meta({ description: "The order transfer's token issued when the transfer was requested." }),
  })
  .meta({ description: 'The details of declining the order transfer request.' })
  .meta({ ref: 'StoreDeclineOrderTransfer' })

export type StoreDeclineOrderTransfer = z.infer<typeof StoreDeclineOrderTransferSchema>

export const StoreFulfillmentAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    company: z.string().meta({ description: "The address's company." }),
    address_1: z.string().meta({ description: 'The first line of the address.' }),
    address_2: z.string().meta({ description: 'The second line of the address.' }),
    city: z.string().meta({ description: "The address's city." }),
    country_code: z.string().meta({ description: "The address's country code.", examples: ['us'] }),
    province: z.string().meta({ description: "The address's province." }),
    postal_code: z.string().meta({ description: "The address's postal code." }),
    phone: z.string().meta({ description: "The address's phone." }),
    metadata: z
      .object({})
      .meta({ description: "The address's metadata. Can hold custom key-value pairs." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was deleted.' }),
  })
  .meta({ description: "The location's address details." })
  .meta({ ref: 'StoreFulfillmentAddress' })

export type StoreFulfillmentAddress = z.infer<typeof StoreFulfillmentAddressSchema>

export const StoreOrderLineItemSchema = z
  .object({
    variant: StoreProductVariantSchema.exactOptional(),
    product: StoreProductSchema.exactOptional(),
    tax_lines: z
      .array(
        z.intersection(
          BaseOrderLineItemTaxLineSchema,
          z.object({ item: z.object({}) }).meta({ description: "The tax line's tax lines." }),
        ),
      )
      .meta({ description: "The item's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(
        z.intersection(
          BaseOrderLineItemAdjustmentSchema,
          z.object({ item: z.object({}) }).meta({ description: "The adjustment's adjustments." }),
        ),
      )
      .meta({ description: "The item's adjustments." })
      .exactOptional(),
    detail: z.intersection(
      BaseOrderItemDetailSchema,
      z.object({ item: z.object({}) }).meta({ description: "The item's detail." }),
    ),
    title: z.string().meta({ description: "The item's title." }),
    id: z.string().meta({ description: "The item's ID." }),
    metadata: z
      .object({})
      .meta({
        description: 'Custom key-value pairs of the item.',
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was updated.' }),
    original_total: z
      .number()
      .meta({ description: "The item's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, excluding promotions.' }),
    item_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    item_subtotal: z
      .number()
      .meta({ description: "The item's total excluding taxes, including promotions." }),
    item_tax_total: z
      .number()
      .meta({ description: 'The total taxes of the item, including promotions.' }),
    total: z.number().meta({ description: "The item's total, including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The item's subtotal excluding taxes, including promotions." }),
    tax_total: z.number().meta({ description: 'The tax total of the item including promotions.' }),
    discount_total: z.number().meta({ description: 'The total discount amount of the item.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The total taxes applied on the discounted amount.' }),
    refundable_total: z
      .number()
      .meta({ description: "The total refundable amount of the item's total." }),
    refundable_total_per_unit: z
      .number()
      .meta({
        description: "The total refundable amount of the item's total for a single quantity.",
      }),
    subtitle: z.string().meta({ description: "The item's subtitle." }),
    thumbnail: z.string().meta({ description: "The item's thumbnail." }),
    variant_id: z.string().meta({ description: 'The ID of the associated variant.' }),
    product_id: z.string().meta({ description: 'The ID of the associated product.' }),
    product_title: z.string().meta({ description: 'The title of the associated product.' }),
    product_description: z
      .string()
      .meta({ description: 'The description of the associated product.' }),
    product_subtitle: z.string().meta({ description: 'The subtitle of the associated product.' }),
    product_type: z.string().meta({ description: 'The type of the associated product.' }),
    product_collection: z
      .string()
      .meta({ description: "The ID of the associated product's collection." }),
    product_handle: z.string().meta({ description: 'The handle of the associated product.' }),
    variant_sku: z.string().meta({ description: 'The SKU of the associated variant.' }),
    variant_barcode: z.string().meta({ description: 'The barcode of the associated variant.' }),
    variant_title: z.string().meta({ description: 'The title of the associated variant.' }),
    variant_option_values: z
      .object({})
      .meta({
        description:
          'The option values of the associated variant, where the key is the option name and the value is the option value.',
      }),
    requires_shipping: z
      .boolean()
      .meta({ description: 'Whether the associated variant requires shipping.' }),
    is_discountable: z
      .boolean()
      .meta({ description: 'Whether the associated variant is discountable.' }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the associated variant's price includes taxes." }),
    compare_at_unit_price: z
      .number()
      .meta({ description: "The item's compare at unit price." })
      .exactOptional(),
    unit_price: z.number().meta({ description: 'The price of a single quantity of the item.' }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    product_type_id: z.string().meta({ description: "The ID of the associated product's type." }),
  })
  .meta({ description: "The item's details." })
  .meta({ ref: 'StoreOrderLineItem' })

export type StoreOrderLineItem = z.infer<typeof StoreOrderLineItemSchema>

export const StoreGiftCardSchema = z
  .object({
    customer: StoreCustomerSchema,
    line_item: StoreOrderLineItemSchema,
    id: z.string().meta({ description: "The gift card's ID." }),
    code: z.string().meta({ description: "The gift card's code." }),
    status: z.enum(['pending', 'redeemed']).meta({ description: "The gift card's status." }),
    value: z.number().meta({ description: "The gift card's amount." }),
    currency_code: z
      .string()
      .meta({ description: "The gift card's currency code.", examples: ['usd'] }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the gift card belongs to.' }),
    reference_id: z.string().meta({ description: "The gift card's reference ID." }),
    note: z.string().meta({ description: 'A note with more information about the gift card.' }),
    reference: z.string().meta({ description: "The gift card's reference." }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the gift card expires.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the gift card was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the gift card was updated.' }),
  })
  .meta({ description: "The gift card's details." })
  .meta({ ref: 'StoreGiftCard' })

export type StoreGiftCard = z.infer<typeof StoreGiftCardSchema>

export const StoreInitializePaymentSessionSchema = z
  .object({
    provider_id: z
      .string()
      .meta({
        description: 'The ID of the payment provider the customer chose.',
        examples: ['pp_stripe_stripe'],
      }),
    data: z
      .object({})
      .meta({
        description: 'Any data necessary for the payment provider to process the payment.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
          description: "Learn more about the payment session's data property",
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The payment session's details." })
  .meta({ ref: 'StoreInitializePaymentSession' })

export type StoreInitializePaymentSession = z.infer<typeof StoreInitializePaymentSessionSchema>

export const StoreLocaleSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
        examples: ['en-US'],
      }),
    name: z
      .string()
      .meta({ description: "The locale's display name.", examples: ['English (United States)'] }),
  })
  .meta({ description: "The store locale's details." })
  .meta({ ref: 'StoreLocale' })

export type StoreLocale = z.infer<typeof StoreLocaleSchema>

export const StoreLocaleListResponseSchema = z
  .object({
    locales: z
      .array(StoreLocaleSchema)
      .meta({ description: 'The list of supported locales in the store.' }),
  })
  .meta({ description: 'The list of supported locales in the store.' })
  .meta({ ref: 'StoreLocaleListResponse' })

export type StoreLocaleListResponse = z.infer<typeof StoreLocaleListResponseSchema>

export const StoreRegionCountrySchema = z
  .object({
    id: z.string().meta({ description: "The country's ID." }),
    iso_2: z
      .string()
      .meta({ description: "The country's ISO 2.", examples: ['us'] })
      .exactOptional(),
    iso_3: z
      .string()
      .meta({ description: "The country's ISO 3.", examples: ['usa'] })
      .exactOptional(),
    num_code: z
      .string()
      .meta({ description: "The country's num code.", examples: [840] })
      .exactOptional(),
    name: z.string().meta({ description: "The country's name." }).exactOptional(),
    display_name: z.string().meta({ description: "The country's display name." }).exactOptional(),
  })
  .meta({ description: "The country's details." })
  .meta({ ref: 'StoreRegionCountry' })

export type StoreRegionCountry = z.infer<typeof StoreRegionCountrySchema>

export const StoreOrderAddressSchema = z
  .object({
    id: z.string().meta({ description: "The address's ID." }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer this address belongs to.' })
      .exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['us'] })
      .exactOptional(),
    country: StoreRegionCountrySchema.exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's lower-case ISO 3166-2 province code.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the address was updated.' }),
  })
  .meta({ description: 'An order address' })
  .meta({ ref: 'StoreOrderAddress' })

export type StoreOrderAddress = z.infer<typeof StoreOrderAddressSchema>

export const StoreOrderShippingMethodSchema = z
  .object({
    tax_lines: z
      .array(
        z.intersection(
          BaseOrderShippingMethodTaxLineSchema,
          z
            .object({ shipping_method: z.object({}) })
            .meta({ description: "The tax line's details." }),
        ),
      )
      .meta({ description: "The shipping method's tax lines." })
      .exactOptional(),
    adjustments: z
      .array(
        z.intersection(
          BaseOrderShippingMethodAdjustmentSchema,
          z
            .object({ shipping_method: z.object({}) })
            .meta({ description: "The adjustment's details." }),
        ),
      )
      .meta({ description: "The shipping method's adjustments." })
      .exactOptional(),
    detail: z
      .intersection(
        BaseOrderShippingDetailSchema,
        z
          .object({ shipping_method: z.object({}) })
          .meta({ description: "The shipping method's detail." }),
      )
      .exactOptional(),
    id: z.string().meta({ description: "The shipping method's ID." }),
    order_id: z
      .string()
      .meta({ description: 'The ID of the order the shipping method belongs to.' }),
    name: z.string().meta({ description: "The shipping method's name." }),
    description: z
      .string()
      .meta({ description: "The shipping method's description." })
      .exactOptional(),
    amount: z.number().meta({ description: "The shipping method's amount." }),
    is_tax_inclusive: z
      .boolean()
      .meta({ description: "Whether the shipping method's amount includes applied taxes." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the shipping option this method was created from.' }),
    data: z
      .object({})
      .meta({
        description:
          "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping method's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    original_total: z
      .number()
      .meta({ description: "The shipping method's total including taxes, excluding promotions." }),
    original_subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    original_tax_total: z
      .number()
      .meta({ description: "The shipping method's total taxes excluding promotions." }),
    total: z
      .number()
      .meta({ description: "The shipping method's total including taxes and promotions." }),
    subtotal: z
      .number()
      .meta({ description: "The shipping method's total excluding taxes, including promotions." }),
    tax_total: z
      .number()
      .meta({ description: "The shipping method's tax total including promotions." }),
    discount_total: z
      .number()
      .meta({ description: 'The total discounts applied on the shipping method.' }),
    discount_tax_total: z
      .number()
      .meta({ description: 'The taxes applied on the discount amount.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the shipping method was updated.' }),
  })
  .meta({ description: "The shipping method's details." })
  .meta({ ref: 'StoreOrderShippingMethod' })

export type StoreOrderShippingMethod = z.infer<typeof StoreOrderShippingMethodSchema>

export const StoreOrderFulfillmentSchema = z
  .object({
    id: z.string().meta({ description: "The fulfillment's ID." }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the items are fulfilled from.' }),
    packed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were packed.' }),
    shipped_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were shipped.' }),
    delivered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were delivered.' }),
    canceled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the items were canceled.' }),
    data: z
      .object({})
      .meta({
        description:
          'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider used to handle the fulfillment.' }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    metadata: z
      .object({})
      .meta({
        description: "The fulfillment's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the fulfillment was updated.' }),
    requires_shipping: z.boolean().meta({ description: "The fulfillment's requires shipping." }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user that created the fulfillment.' }),
    marked_shipped_by: z
      .string()
      .meta({ description: 'The ID of the user that marked the fulfillment as shipped.' }),
  })
  .meta({ description: "The fulfillment's details." })
  .meta({ ref: 'StoreOrderFulfillment' })

export type StoreOrderFulfillment = z.infer<typeof StoreOrderFulfillmentSchema>

export const StoreOrderSchema = z
  .object({
    id: z.string().meta({ description: "The order's ID." }),
    region_id: z.string().meta({ description: 'The ID of the associated region.' }),
    customer_id: z.string().meta({ description: 'The ID of the customer that placed the order.' }),
    sales_channel_id: z
      .string()
      .meta({ description: 'The ID of the sales channel the order was placed in.' }),
    email: z.email().meta({ description: 'The email of the customer that placed the order.' }),
    currency_code: z
      .string()
      .meta({ description: "The order's currency code.", examples: ['usd'] }),
    display_id: z.number().meta({ description: "The order's display ID." }).exactOptional(),
    shipping_address: StoreOrderAddressSchema.exactOptional(),
    billing_address: StoreOrderAddressSchema.exactOptional(),
    items: z.array(StoreOrderLineItemSchema).meta({ description: "The order's items." }),
    shipping_methods: z
      .array(StoreOrderShippingMethodSchema)
      .meta({ description: "The order's shipping methods." }),
    payment_collections: z
      .array(StorePaymentCollectionSchema)
      .meta({ description: "The order's payment collections." })
      .exactOptional(),
    payment_status: z
      .enum([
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
      ])
      .meta({ description: "The order's payment status." }),
    fulfillments: z
      .array(StoreOrderFulfillmentSchema)
      .meta({ description: "The order's fulfillments." })
      .exactOptional(),
    fulfillment_status: z
      .enum([
        'canceled',
        'not_fulfilled',
        'partially_fulfilled',
        'fulfilled',
        'partially_shipped',
        'shipped',
        'partially_delivered',
        'delivered',
      ])
      .meta({ description: "The order's fulfillment status." }),
    summary: BaseOrderSummarySchema,
    metadata: z
      .object({})
      .meta({
        description: "The order's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the order was updated.' }),
    original_item_total: z
      .number()
      .meta({
        description:
          "The sum of all line items' original totals before discounts, including taxes.",
      }),
    original_item_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all line items' original subtotals before discounts, excluding taxes.",
      }),
    original_item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' original tax totals before discounts." }),
    item_total: z
      .number()
      .meta({ description: "The sum of all line items' totals after discounts, including taxes." }),
    item_subtotal: z
      .number()
      .meta({
        description: "The sum of all line items' subtotals before discounts, excluding taxes.",
      }),
    item_tax_total: z
      .number()
      .meta({ description: "The sum of all line items' tax totals after discounts." }),
    original_total: z
      .number()
      .meta({
        description:
          "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
      }),
    original_subtotal: z
      .number()
      .meta({
        description:
          "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
      }),
    original_tax_total: z
      .number()
      .meta({
        description:
          "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
      }),
    total: z
      .number()
      .meta({
        description: "The order's final total after discounts and credit lines, including taxes.",
      }),
    subtotal: z
      .number()
      .meta({
        description:
          "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
      }),
    tax_total: z
      .number()
      .meta({
        description:
          "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
      }),
    discount_total: z
      .number()
      .meta({
        description:
          'The total amount of discounts applied to the order, including the tax portion of discounts.',
      }),
    discount_tax_total: z
      .number()
      .meta({
        description:
          "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
      }),
    gift_card_total: z.number().meta({ description: "The order's gift card total." }),
    gift_card_tax_total: z
      .number()
      .meta({ description: "The total taxes applied on the gift card's amount." }),
    shipping_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' totals after discounts, including taxes.",
      }),
    shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
      }),
    shipping_tax_total: z
      .number()
      .meta({ description: "The sum of all shipping methods' tax totals after discounts." }),
    original_shipping_total: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original totals before discounts, including taxes.",
      }),
    original_shipping_subtotal: z
      .number()
      .meta({
        description:
          "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
      }),
    original_shipping_tax_total: z
      .number()
      .meta({
        description: "The sum of all shipping methods' original tax totals before discounts.",
      }),
    customer: StoreCustomerSchema.exactOptional(),
    transactions: z
      .array(BaseOrderTransactionSchema)
      .meta({ description: "The order's transactions." })
      .exactOptional(),
    status: z.string().meta({ description: "The order's status." }),
    credit_line_total: z
      .number()
      .meta({
        description:
          'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
      }),
    item_discount_total: z
      .number()
      .meta({
        description:
          'The sum of all discounts applied to line items, including the tax portion of discounts.',
      }),
    shipping_discount_total: z
      .number()
      .meta({
        description:
          'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
      }),
    custom_display_id: z
      .string()
      .meta({
        description: 'The custom display ID of the order.',
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The order's details." })
  .meta({ ref: 'StoreOrder' })

export type StoreOrder = z.infer<typeof StoreOrderSchema>

export const StoreOrderResponseSchema = z
  .object({ order: StoreOrderSchema })
  .meta({ description: "The order's details." })
  .meta({ ref: 'StoreOrderResponse' })

export type StoreOrderResponse = z.infer<typeof StoreOrderResponseSchema>

export const StorePaymentCollectionResponseSchema = z
  .object({ payment_collection: StorePaymentCollectionSchema })
  .meta({ description: "The payment collection's details." })
  .meta({ ref: 'StorePaymentCollectionResponse' })

export type StorePaymentCollectionResponse = z.infer<typeof StorePaymentCollectionResponseSchema>

export const StoreProductCategorySchema = z
  .object({
    id: z.string().meta({ description: "The category's ID." }),
    name: z.string().meta({ description: "The category's name." }),
    description: z.string().meta({ description: "The category's description." }),
    handle: z.string().meta({ description: "The category's handle." }),
    rank: z.number().meta({ description: "The category's rank." }),
    parent_category_id: z.string().meta({ description: "The ID of the category's parent." }),
    parent_category: z.object({}),
    category_children: z.array(z.object({})).meta({ description: "The category's children." }),
    metadata: z
      .object({})
      .meta({
        description: "The category's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the category was deleted.' }),
    products: z
      .array(StoreProductSchema)
      .meta({ description: "The category's products." })
      .exactOptional(),
  })
  .meta({ description: "The category's details." })
  .meta({ ref: 'StoreProductCategory' })

export type StoreProductCategory = z.infer<typeof StoreProductCategorySchema>

export const StoreProductCategoryListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items skipped before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items.' }),
    product_categories: z
      .array(StoreProductCategorySchema)
      .meta({ description: 'The list of product categories.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product categories.' })
  .meta({ ref: 'StoreProductCategoryListResponse' })

export type StoreProductCategoryListResponse = z.infer<
  typeof StoreProductCategoryListResponseSchema
>

export const StoreProductCategoryResponseSchema = z
  .object({ product_category: StoreProductCategorySchema })
  .meta({ description: "The product category's details." })
  .meta({ ref: 'StoreProductCategoryResponse' })

export type StoreProductCategoryResponse = z.infer<typeof StoreProductCategoryResponseSchema>

export const StoreProductListResponseSchema = z
  .intersection(
    z
      .object({
        limit: z.number().meta({ description: 'The maximum number of items returned.' }),
        offset: z
          .number()
          .meta({
            description: 'The number of items skipped before retrieving the returned items.',
          }),
        count: z.number().meta({ description: 'The total count of items.' }),
        estimate_count: z
          .number()
          .meta({
            description:
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Pagination details' }),
    z
      .object({
        products: z.array(StoreProductSchema).meta({ description: 'The list of products.' }),
      })
      .meta({ description: 'The list of products.' }),
  )
  .meta({ description: 'The paginated list of products.' })
  .meta({ ref: 'StoreProductListResponse' })

export type StoreProductListResponse = z.infer<typeof StoreProductListResponseSchema>

export const StoreProductOptionResponseSchema = z
  .object({ product_option: StoreProductOptionSchema })
  .meta({ description: "The product option's details." })
  .meta({ ref: 'StoreProductOptionResponse' })

export type StoreProductOptionResponse = z.infer<typeof StoreProductOptionResponseSchema>

export const StoreProductResponseSchema = z
  .object({ product: StoreProductSchema })
  .meta({ description: "The product's details." })
  .meta({ ref: 'StoreProductResponse' })

export type StoreProductResponse = z.infer<typeof StoreProductResponseSchema>

export const StoreProductTagListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items to skip before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items available.' }),
    product_tags: z.array(StoreProductTagSchema).meta({ description: 'The list of product tags.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product tags.' })
  .meta({ ref: 'StoreProductTagListResponse' })

export type StoreProductTagListResponse = z.infer<typeof StoreProductTagListResponseSchema>

export const StoreProductTagResponseSchema = z
  .object({ product_tag: StoreProductTagSchema })
  .meta({ description: "The product tag's details." })
  .meta({ ref: 'StoreProductTagResponse' })

export type StoreProductTagResponse = z.infer<typeof StoreProductTagResponseSchema>

export const StoreProductTypeListResponseSchema = z
  .object({
    limit: z.number().meta({ description: 'The maximum number of items returned.' }),
    offset: z
      .number()
      .meta({ description: 'The number of items to skip before retrieving the returned items.' }),
    count: z.number().meta({ description: 'The total number of items available.' }),
    product_types: z
      .array(StoreProductTypeSchema)
      .meta({ description: 'The list of product types.' }),
    estimate_count: z
      .number()
      .meta({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of product types.' })
  .meta({ ref: 'StoreProductTypeListResponse' })

export type StoreProductTypeListResponse = z.infer<typeof StoreProductTypeListResponseSchema>

export const StoreProductTypeResponseSchema = z
  .object({ product_type: StoreProductTypeSchema })
  .meta({ description: "The product type's details." })
  .meta({ ref: 'StoreProductTypeResponse' })

export type StoreProductTypeResponse = z.infer<typeof StoreProductTypeResponseSchema>

export const StoreRemoveGiftCardFromCartSchema = z
  .object({ code: z.string().meta({ description: 'The gift card code to remove from the cart.' }) })
  .meta({ description: 'The details to remove a gift card from the cart.' })
  .meta({ ref: 'StoreRemoveGiftCardFromCart' })

export type StoreRemoveGiftCardFromCart = z.infer<typeof StoreRemoveGiftCardFromCartSchema>

export const StoreRequestOrderTransferSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          "The transfer's description, which can be shown to the other customer receiving the request.",
      })
      .exactOptional(),
    update_order_email: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of requesting the order transfer.' })
  .meta({ ref: 'StoreRequestOrderTransfer' })

export type StoreRequestOrderTransfer = z.infer<typeof StoreRequestOrderTransferSchema>

export const StoreReturnItemSchema = z
  .object({
    id: z.string().meta({ description: "The item's ID." }),
    quantity: z.number().meta({ description: "The item's quantity." }),
    received_quantity: z.number().meta({ description: "The item's received quantity." }),
    damaged_quantity: z.number().meta({ description: "The item's damaged quantity." }),
    reason_id: z.string().meta({ description: "The ID of the item's reason." }).exactOptional(),
    note: z
      .string()
      .meta({ description: 'A note with more details on why the item is returned.' })
      .exactOptional(),
    item_id: z.string().meta({ description: 'The ID of the item in the order.' }),
    return_id: z.string().meta({ description: 'The ID of the return this item belongs to.' }),
    metadata: z
      .object({})
      .meta({
        description: "The item's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: "The return item's details." })
  .meta({ ref: 'StoreReturnItem' })

export type StoreReturnItem = z.infer<typeof StoreReturnItemSchema>

export const StoreReturnSchema = z
  .object({
    items: z.array(StoreReturnItemSchema).meta({ description: "The return's items." }),
    status: z
      .enum(['received', 'canceled', 'requested', 'open', 'partially_received'])
      .meta({ description: "The return's status." })
      .exactOptional(),
    id: z.string().meta({ description: "The return's ID." }),
    display_id: z.number().meta({ description: "The return's display ID." }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return was created.' }),
    order_id: z.string().meta({ description: 'The ID of the order this return belongs to.' }),
    location_id: z
      .string()
      .meta({ description: 'The ID of the location the return items are being returned to.' })
      .exactOptional(),
    canceled_at: z.string().meta({ description: 'The date the return was canceled.' }),
    exchange_id: z
      .string()
      .meta({ description: 'The ID of the associated exchange.' })
      .exactOptional(),
    claim_id: z.string().meta({ description: 'The ID of the associated claim.' }).exactOptional(),
    refund_amount: z.number().meta({ description: 'The amount to be refunded.' }).exactOptional(),
    received_at: z.string().meta({ description: 'The date the return items were received.' }),
    created_by: z.string().meta({ description: 'The ID of the user that created the return.' }),
    requested_at: z.string().meta({ description: 'The date the return was requested.' }),
  })
  .meta({ description: "The return's details." })
  .meta({ ref: 'StoreReturn' })

export type StoreReturn = z.infer<typeof StoreReturnSchema>

export const StoreReturnReasonSchema = z
  .object({
    id: z.string().meta({ description: "The return reason's ID." }),
    value: z.string().meta({ description: "The return reason's value." }),
    label: z.string().meta({ description: "The return reason's label." }),
    description: z
      .string()
      .meta({ description: "The return reason's description." })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The return reason's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return reason was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the return reason was updated.' }),
  })
  .meta({ description: "The return reason's details." })
  .meta({ ref: 'StoreReturnReason' })

export type StoreReturnReason = z.infer<typeof StoreReturnReasonSchema>

export const StoreReturnReasonResponseSchema = z
  .object({ return_reason: StoreReturnReasonSchema })
  .meta({ description: "The return reason's details." })
  .meta({ ref: 'StoreReturnReasonResponse' })

export type StoreReturnReasonResponse = z.infer<typeof StoreReturnReasonResponseSchema>

export const StoreReturnResponseSchema = z
  .object({ return: StoreReturnSchema })
  .meta({ description: "The return's details." })
  .meta({ ref: 'StoreReturnResponse' })

export type StoreReturnResponse = z.infer<typeof StoreReturnResponseSchema>

export const StoreShippingOptionTypeSchema = z
  .object({
    id: z.string().meta({ description: "The type's ID." }),
    label: z.string().meta({ description: "The type's label." }),
    description: z.string().meta({ description: "The type's description." }),
    code: z.string().meta({ description: "The type's code." }),
    shipping_option_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping option.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was updated.' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the type was deleted.' }),
  })
  .meta({ description: "The shipping option type's details." })
  .meta({ ref: 'StoreShippingOptionType' })

export type StoreShippingOptionType = z.infer<typeof StoreShippingOptionTypeSchema>

export const StoreShippingOptionSchema = z
  .object({
    id: z.string().meta({ description: "The shipping option's ID." }),
    name: z.string().meta({ description: "The shipping option's name." }),
    price_type: z
      .enum(['flat', 'calculated'])
      .meta({
        description:
          "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
      }),
    service_zone_id: z
      .string()
      .meta({ description: 'The ID of the service zone the shipping option belongs to.' }),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the fulfillment provider handling this option.' }),
    provider: BaseFulfillmentProviderSchema,
    shipping_option_type_id: z
      .string()
      .meta({ description: "The ID of the shipping option's type." }),
    type: StoreShippingOptionTypeSchema,
    shipping_profile_id: z
      .string()
      .meta({ description: 'The ID of the associated shipping profile.' }),
    amount: z
      .number()
      .meta({
        description:
          "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
      }),
    is_tax_inclusive: z.boolean().meta({ description: 'Whether the amount includes taxes.' }),
    data: z
      .object({})
      .meta({
        description: "The shipping option's data, useful for the provider handling fulfillment.",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        },
      }),
    metadata: z
      .object({})
      .meta({
        description: "The shipping option's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      }),
  })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'StoreShippingOption' })

export type StoreShippingOption = z.infer<typeof StoreShippingOptionSchema>

export const StoreShippingOptionListResponseSchema = z
  .object({
    shipping_options: z
      .array(
        z
          .intersection(
            StoreCartShippingOptionSchema,
            z
              .object({
                service_zone: z
                  .object({
                    id: z.string().meta({ description: "The service zone's ID." }),
                    fulfillment_set_id: z
                      .string()
                      .meta({ description: "The ID of the service zone's fulfillment set." }),
                    fulfillment_set: z
                      .object({
                        id: z.string().meta({ description: "The fulfillment set's ID." }),
                        type: z.string().meta({ description: "The fulfillment set's type." }),
                        location: z
                          .object({
                            id: z.string().meta({ description: "The location's ID." }),
                            address: StoreFulfillmentAddressSchema,
                          })
                          .meta({ description: "The fulfillment set's location details." }),
                      })
                      .meta({ description: "The service zone's fulfillment set." }),
                  })
                  .meta({ description: "The shipping option's service zone." }),
              })
              .meta({ description: "The shipping option's details." }),
          )
          .meta({ description: "The shipping option's details." }),
      )
      .meta({ description: 'The list of shipping options.' }),
  })
  .meta({ description: 'The list of shipping options.' })
  .meta({ ref: 'StoreShippingOptionListResponse' })

export type StoreShippingOptionListResponse = z.infer<typeof StoreShippingOptionListResponseSchema>

export const StoreShippingOptionResponseSchema = z
  .object({ shipping_option: StoreCartShippingOptionSchema })
  .meta({ description: "The shipping option's details." })
  .meta({ ref: 'StoreShippingOptionResponse' })

export type StoreShippingOptionResponse = z.infer<typeof StoreShippingOptionResponseSchema>

export const StoreStoreCreditAccountResponseSchema = z
  .object({ store_credit_account: StoreStoreCreditAccountSchema })
  .meta({ description: "The store credit account's details." })
  .meta({ ref: 'StoreStoreCreditAccountResponse' })

export type StoreStoreCreditAccountResponse = z.infer<typeof StoreStoreCreditAccountResponseSchema>

export const StoreStoreCreditAccountsResponseSchema = z
  .object({
    limit: z
      .number()
      .meta({ description: 'The maximum number of store credit accounts to return.' }),
    offset: z
      .number()
      .meta({
        description: 'The number of store credit accounts to skip before retrieving the results.',
      }),
    count: z.number().meta({ description: 'The total number of store credit accounts available.' }),
    store_credit_accounts: z
      .array(StoreStoreCreditAccountSchema)
      .meta({ description: 'The list of store credit accounts.' }),
    estimate_count: z
      .number()
      .meta({ description: "The store credit account's estimate count.", deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'The paginated list of store credit accounts.' })
  .meta({ ref: 'StoreStoreCreditAccountsResponse' })

export type StoreStoreCreditAccountsResponse = z.infer<
  typeof StoreStoreCreditAccountsResponseSchema
>

export const StoreUpdateCustomerSchema = z
  .object({
    company_name: z.string().meta({ description: "The customer's company name." }).exactOptional(),
    first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The customer's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the customer.' })
  .meta({ ref: 'StoreUpdateCustomer' })

export type StoreUpdateCustomer = z.infer<typeof StoreUpdateCustomerSchema>

export const StoreUpdateCustomerAddressSchema = z
  .object({
    first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
    phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z.string().meta({ description: "The address's country code." }).exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    address_name: z.string().meta({ description: "The address's name." }).exactOptional(),
    is_default_shipping: z
      .boolean()
      .meta({ description: 'Whether the address is used by default for shipping during checkout.' })
      .exactOptional(),
    is_default_billing: z
      .boolean()
      .meta({ description: 'Whether the address is used by default for billing during checkout.' })
      .exactOptional(),
    metadata: z.object({}).meta({ description: 'Holds custom key-value pairs.' }).exactOptional(),
  })
  .meta({ description: 'The properties to update in the address.' })
  .meta({ ref: 'StoreUpdateCustomerAddress' })

export type StoreUpdateCustomerAddress = z.infer<typeof StoreUpdateCustomerAddressSchema>

export const StoreUpdatePaymentSessionSchema = z
  .object({
    client_data: z
      .object({})
      .meta({
        description:
          "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
      }),
  })
  .meta({ description: 'The client data to merge into the payment session.' })
  .meta({ ref: 'StoreUpdatePaymentSession' })

export type StoreUpdatePaymentSession = z.infer<typeof StoreUpdatePaymentSessionSchema>

export const UpdateAddressSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of an existing address to update.' }),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that this address belongs to.' })
      .exactOptional(),
    company: z.string().meta({ description: "The address's company." }).exactOptional(),
    first_name: z.string().meta({ description: "The address's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "The address's last name." }).exactOptional(),
    address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
    address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
    city: z.string().meta({ description: "The address's city." }).exactOptional(),
    country_code: z
      .string()
      .meta({ description: "The address's country code.", examples: ['usd'] })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: "The address's ISO 3166-2 province code. Must be lower-case.",
        examples: ['us-ca'],
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
      })
      .exactOptional(),
    postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
    phone: z.string().meta({ description: "The address's phone." }).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The address's metadata, can hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in the address.' })
  .meta({ ref: 'UpdateAddress' })

export type UpdateAddress = z.infer<typeof UpdateAddressSchema>

export const UpdateCartDataSchema = z
  .object({
    region_id: z
      .string()
      .meta({
        description:
          'The ID of the associated region. This can affect the prices and currency code of the cart.',
      })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'The ID of the customer that the cart belongs to.' })
      .exactOptional(),
    sales_channel_id: z
      .string()
      .meta({
        description:
          "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
        },
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'The email of the customer that the cart belongs to.' })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: "The cart's currency code.", examples: ['usd'] })
      .exactOptional(),
    shipping_address_id: z
      .string()
      .meta({ description: "The ID of the cart's shipping address." })
      .exactOptional(),
    billing_address_id: z
      .string()
      .meta({ description: "The ID of the cart's billing address." })
      .exactOptional(),
    billing_address: z.xor([CreateAddressSchema, UpdateAddressSchema]).exactOptional(),
    shipping_address: z.xor([CreateAddressSchema, UpdateAddressSchema]).exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: "The cart's metadata, ca hold custom key-value pairs.",
        externalDocs: {
          url: 'https://docs.medusajs.com/api/store#manage-metadata',
          description: 'Learn how to manage metadata',
        },
      })
      .exactOptional(),
  })
  .meta({ description: 'The details to update in a cart.' })
  .meta({ ref: 'UpdateCartData' })

export type UpdateCartData = z.infer<typeof UpdateCartDataSchema>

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
  content: {
    'text/plain': {
      schema: resolver(
        z
          .string()
          .default('Unauthorized')
          .meta({ examples: ['Unauthorized'] }),
      ),
    },
  },
}
export const IncorrectCredentialsResponse = {
  description: 'User does not exist or incorrect credentials',
  content: {
    'text/plain': {
      schema: resolver(
        z
          .string()
          .default('Unauthorized')
          .meta({ examples: ['Unauthorized'] }),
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
