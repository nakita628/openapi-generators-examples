import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        jobIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(GenericStringSchema),
        ),
        name: z
          .string()
          .meta({
            description: 'Specifies the name of the person responsible for shipping this package.',
          })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: 'Specifies the name of the company that will ship this package.' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Specifies the phone number of the person responsible for shipping this package.',
          })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'Specifies the name of your country for the return address.' })
          .exactOptional(),
        stateOrProvince: z
          .string()
          .meta({
            description:
              'Specifies the name of your state or your province for the return address.',
          })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: 'Specifies the name of your city for the return address.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'Specifies the postal code for the return address.' })
          .exactOptional(),
        street1: z
          .string()
          .meta({
            description:
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
          })
          .exactOptional(),
        street2: z
          .string()
          .meta({
            description:
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
          })
          .exactOptional(),
        street3: z
          .string()
          .meta({
            description:
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
          })
          .exactOptional(),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('GetShippingLabel'),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('GetShippingLabel'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
