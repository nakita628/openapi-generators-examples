import { t, type UnwrapSchema } from 'elysia'

export const OperationGetshippinglabelActionGetshippinglabelModel = {
  GET_GetShippingLabelQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    jobIds: t.Array(t.String()),
    name: t.Optional(
      t.String({
        description: 'Specifies the name of the person responsible for shipping this package.',
      }),
    ),
    company: t.Optional(
      t.String({ description: 'Specifies the name of the company that will ship this package.' }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Specifies the phone number of the person responsible for shipping this package.',
      }),
    ),
    country: t.Optional(
      t.String({ description: 'Specifies the name of your country for the return address.' }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description: 'Specifies the name of your state or your province for the return address.',
      }),
    ),
    city: t.Optional(
      t.String({ description: 'Specifies the name of your city for the return address.' }),
    ),
    postalCode: t.Optional(
      t.String({ description: 'Specifies the postal code for the return address.' }),
    ),
    street1: t.Optional(
      t.String({
        description:
          'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
      }),
    ),
    street2: t.Optional(
      t.String({
        description:
          'Specifies the optional second part of the street address for the return address, for example Suite 100.',
      }),
    ),
    street3: t.Optional(
      t.String({
        description:
          'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
      }),
    ),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('GetShippingLabel'),
    Action: t.Literal('GetShippingLabel'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_GetShippingLabelQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Operation: t.Literal('GetShippingLabel'),
    Action: t.Literal('GetShippingLabel'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationGetshippinglabelActionGetshippinglabelModel = {
  [k in keyof typeof OperationGetshippinglabelActionGetshippinglabelModel]: UnwrapSchema<
    (typeof OperationGetshippinglabelActionGetshippinglabelModel)[k]
  >
}
