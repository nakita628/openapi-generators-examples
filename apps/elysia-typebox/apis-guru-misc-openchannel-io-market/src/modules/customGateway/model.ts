import { t, type UnwrapSchema } from 'elysia'

export const CustomGatewayModel = {
  postCustomGatewayPaymentByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  postCustomGatewayPaymentByOwnershipIdQuery: t.Object({
    amount: t.Integer({ maximum: 9007199254740991 }),
    date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    feeAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    marketplaceAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    developerAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    customData: t.Optional(t.String()),
  }),
  postCustomGatewayRefundByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  postCustomGatewayRefundByOwnershipIdQuery: t.Object({
    amount: t.Integer({ maximum: 9007199254740991 }),
    date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    feeAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    marketplaceAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    developerAmount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    customData: t.Optional(t.String()),
  }),
} as const

export type CustomGatewayModel = {
  [k in keyof typeof CustomGatewayModel]: UnwrapSchema<(typeof CustomGatewayModel)[k]>
}
