import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GenericStringSchema } from '../components'

export const operationGetShippingLabelActionGetShippingLabelHandler = new Hono()
  .get(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('GetShippingLabel'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        jobIds: Type.Array(GenericStringSchema),
        name: Type.Optional(
          Type.String({
            description: 'Specifies the name of the person responsible for shipping this package.',
          }),
        ),
        company: Type.Optional(
          Type.String({
            description: 'Specifies the name of the company that will ship this package.',
          }),
        ),
        phoneNumber: Type.Optional(
          Type.String({
            description:
              'Specifies the phone number of the person responsible for shipping this package.',
          }),
        ),
        country: Type.Optional(
          Type.String({
            description: 'Specifies the name of your country for the return address.',
          }),
        ),
        stateOrProvince: Type.Optional(
          Type.String({
            description:
              'Specifies the name of your state or your province for the return address.',
          }),
        ),
        city: Type.Optional(
          Type.String({ description: 'Specifies the name of your city for the return address.' }),
        ),
        postalCode: Type.Optional(
          Type.String({ description: 'Specifies the postal code for the return address.' }),
        ),
        street1: Type.Optional(
          Type.String({
            description:
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
          }),
        ),
        street2: Type.Optional(
          Type.String({
            description:
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
          }),
        ),
        street3: Type.Optional(
          Type.String({
            description:
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
          }),
        ),
        APIVersion: Type.Optional(
          Type.String({ description: 'Specifies the version of the client tool.' }),
        ),
        Operation: Type.Literal('GetShippingLabel'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('GetShippingLabel'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        Operation: Type.Literal('GetShippingLabel'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
