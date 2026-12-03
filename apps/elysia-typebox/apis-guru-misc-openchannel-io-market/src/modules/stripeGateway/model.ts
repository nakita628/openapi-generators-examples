import { t, type UnwrapSchema } from 'elysia'

export const StripeGatewayModel = {
  getStripeGatewayDeveloperByDeveloperIdAccountsParams: t.Object({ developerId: t.String() }),
  postStripeGatewayDeveloperByDeveloperIdAccountsParams: t.Object({ developerId: t.String() }),
  postStripeGatewayDeveloperByDeveloperIdAccountsQuery: t.Object({ redirectUrl: t.String() }),
  deleteStripeGatewayDeveloperByDeveloperIdAccountsByStripeIdParams: t.Object({
    developerId: t.String(),
    stripeId: t.String(),
  }),
  getStripeGatewayUserByUserIdCardsParams: t.Object({ userId: t.String() }),
  postStripeGatewayUserByUserIdCardsParams: t.Object({ userId: t.String() }),
  postStripeGatewayUserByUserIdCardsQuery: t.Object({
    token: t.String(),
    isDefault: t.Optional(t.Boolean()),
  }),
  postStripeGatewayUserByUserIdCardsByCardIdParams: t.Object({
    userId: t.String(),
    cardId: t.String(),
  }),
  postStripeGatewayUserByUserIdCardsByCardIdQuery: t.Object({
    isDefault: t.Optional(t.Boolean()),
    address_city: t.Optional(t.String()),
    address_country: t.Optional(t.String()),
    address_line1: t.Optional(t.String()),
    address_line2: t.Optional(t.String()),
    address_state: t.Optional(t.String()),
    address_zip: t.Optional(t.String()),
  }),
  deleteStripeGatewayUserByUserIdCardsByCardIdParams: t.Object({
    userId: t.String(),
    cardId: t.String(),
  }),
} as const

export type StripeGatewayModel = {
  [k in keyof typeof StripeGatewayModel]: UnwrapSchema<(typeof StripeGatewayModel)[k]>
}
