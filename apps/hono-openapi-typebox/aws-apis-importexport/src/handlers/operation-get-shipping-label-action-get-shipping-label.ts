import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidAddressExceptionSchema,
  GetShippingLabelOutputSchema,
  GenericStringSchema,
} from '../components'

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

export const operationGetShippingLabelActionGetShippingLabelHandler = new Hono()
  .get(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    describeRoute({
      operationId: 'GET_GetShippingLabel',
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetShippingLabelOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAddressExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
              description:
                'Specifies the name of the person responsible for shipping this package.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    describeRoute({
      operationId: 'POST_GetShippingLabel',
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetShippingLabelOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAddressExceptionSchema)) },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
