import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetShippingLabelOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAddressExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetShippingLabel'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          jobIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(GenericStringSchema)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name of the person responsible for shipping this package.',
            }),
          ),
          company: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of the company that will ship this package.',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the phone number of the person responsible for shipping this package.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of your country for the return address.',
            }),
          ),
          stateOrProvince: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name of your state or your province for the return address.',
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of your city for the return address.',
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the postal code for the return address.',
            }),
          ),
          street1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
            }),
          ),
          street2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the optional second part of the street address for the return address, for example Suite 100.',
            }),
          ),
          street3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
            }),
          ),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('GetShippingLabel'),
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetShippingLabelOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAddressExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetShippingLabel'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('GetShippingLabel'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
