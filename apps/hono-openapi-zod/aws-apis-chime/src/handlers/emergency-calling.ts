import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ValidateE911AddressResponseSchema,
} from '../components'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
  describeRoute({
    operationId: 'ValidateE911Address',
    description:
      'Validates an address to be used for 911 calls made with Amazon Chime Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ValidateE911AddressResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedClientException',
        content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '483': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '484': {
        description: 'ThrottledClientException',
        content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '486': {
        description: 'ServiceFailureException',
        content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      AwsAccountId: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The AWS account ID.' }),
      StreetNumber: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
        }),
      StreetInfo: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
      City: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address city, such as <code>Portland</code>.' }),
      State: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address state, such as <code>ME</code>.' }),
      Country: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address country, such as <code>US</code>. ' }),
      PostalCode: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address postal code, such as <code>04352</code>.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
