import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(GetShippingLabelOutputSchema) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAddressExceptionSchema) } },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetShippingLabel'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        jobIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GenericStringSchema).array(),
        ),
        'name?': type('string').describe(
          'Specifies the name of the person responsible for shipping this package.',
        ),
        'company?': type('string').describe(
          'Specifies the name of the company that will ship this package.',
        ),
        'phoneNumber?': type('string').describe(
          'Specifies the phone number of the person responsible for shipping this package.',
        ),
        'country?': type('string').describe(
          'Specifies the name of your country for the return address.',
        ),
        'stateOrProvince?': type('string').describe(
          'Specifies the name of your state or your province for the return address.',
        ),
        'city?': type('string').describe('Specifies the name of your city for the return address.'),
        'postalCode?': type('string').describe('Specifies the postal code for the return address.'),
        'street1?': type('string').describe(
          'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
        ),
        'street2?': type('string').describe(
          'Specifies the optional second part of the street address for the return address, for example Suite 100.',
        ),
        'street3?': type('string').describe(
          'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'GetShippingLabel'",
      }),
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
          content: { 'text/xml': { schema: resolver(GetShippingLabelOutputSchema) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '483': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '484': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAddressExceptionSchema) } },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
        '486': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetShippingLabel'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'GetShippingLabel'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
