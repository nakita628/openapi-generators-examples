import { t, type UnwrapSchema } from 'elysia'
import {
  BusinessMerchantCategorySchema,
  CardInvitationsResponseSchema,
  MccControlsSchemaSchema,
  MerchantControlsSchemaSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
} from '../../components/schemas'

export const CardInvitationsModel = {
  getCardInvitationsQuery: t.Object({
    created_before: t.Optional(t.Date({ default: 'the date-time at which the request is made' })),
    limit: t.Optional(t.Number({ format: 'integer', minimum: 1, maximum: 100, default: 100 })),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['created', 'expired', 'failed', 'redeemed'], {
          description:
            'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
          default: undefined,
        }),
        { uniqueItems: true },
      ),
    ),
  }),
  getCardInvitationsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getCardInvitationsResponse200: t.Array(CardInvitationsResponseSchema),
  createCardInvitationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  createCardInvitationBody: t.Object({
    request_id: t.String({
      maxLength: 40,
      description:
        'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
    }),
    expiry_period: t.Optional(
      t.String({
        pattern: '^P\\d+D$',
        example: 'P3D',
        description:
          "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
        default: 'P90D',
      }),
    ),
    holder_id: t.String({
      format: 'uuid',
      description:
        "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
    }),
    virtual: t.Literal(true, {
      description:
        'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
    }),
    label: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
        default: 'Virtual',
      }),
    ),
    spending_limits: t.Optional(SpendingLimitsSchemaSchema),
    spending_period: t.Optional(SpendingPeriodSchemaSchema),
    categories: t.Optional(
      t.Array(BusinessMerchantCategorySchema, {
        description:
          'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
      }),
    ),
    merchant_controls: t.Optional(MerchantControlsSchemaSchema),
    mcc_controls: t.Optional(MccControlsSchemaSchema),
    countries: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z]{2}$', example: 'GB' }), {
        description:
          'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
      }),
    ),
    accounts: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      }),
    ),
  }),
  getCardInvitationParams: t.Object({ card_invitation_id: t.String({ format: 'uuid' }) }),
  getCardInvitationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateCardInvitationParams: t.Object({ card_invitation_id: t.String({ format: 'uuid' }) }),
  updateCardInvitationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateCardInvitationBody: t.Object({
    label: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
        default: "Default label according to card's type",
      }),
    ),
    spending_limits: t.Optional(SpendingLimitsSchemaSchema),
    spending_period: t.Optional(SpendingPeriodSchemaSchema),
    categories: t.Optional(
      t.Array(BusinessMerchantCategorySchema, {
        description:
          'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
      }),
    ),
    merchant_controls: t.Optional(MerchantControlsSchemaSchema),
    mcc_controls: t.Optional(t.Union([MccControlsSchemaSchema, t.Null()])),
    countries: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z]{2}$', example: 'GB' }), {
        description:
          'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
      }),
    ),
    accounts: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      }),
    ),
  }),
  cancelCardInvitationParams: t.Object({ card_invitation_id: t.String({ format: 'uuid' }) }),
  cancelCardInvitationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
} as const

export type CardInvitationsModel = {
  [k in keyof typeof CardInvitationsModel]: UnwrapSchema<(typeof CardInvitationsModel)[k]>
}
