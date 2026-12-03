import { t, type UnwrapSchema } from 'elysia'

export const RechargeModel = {
  UpdateCreditCardInfoBody: t.Object(
    {
      bank_name: t.String({ description: "Your bank's name that issued the credit card." }),
      cvc: t.Number({ description: 'Your CVC digits.' }),
      expiry_month: t.Number({ description: 'Your credit card expiry month.' }),
      expiry_year: t.Optional(t.Number({ description: 'Your credit card expiry year.' })),
      name: t.String({ description: 'Your name.' }),
      number: t.Optional(t.Number({ description: 'Your credit card no.' })),
    },
    {
      example: {
        bank_name: 'Robotic Banking',
        cvc: '123',
        expiry_month: '05',
        expiry_year: '2016',
        name: 'Roland Robot',
        number: '5520000000000000',
      },
    },
  ),
  ListOfPackagesParams: t.Object({ country: t.String() }),
  PurchaseAPackageParams: t.Object({ package_id: t.Number() }),
  GetASpecificTransactionParams: t.Object({ transaction_id: t.String() }),
} as const

export type RechargeModel = {
  [k in keyof typeof RechargeModel]: UnwrapSchema<(typeof RechargeModel)[k]>
}
