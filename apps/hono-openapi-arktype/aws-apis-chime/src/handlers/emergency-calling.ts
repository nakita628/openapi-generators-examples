import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      AwsAccountId: type('string')
        .and(/.*\S.*/)
        .describe('The AWS account ID.'),
      StreetNumber: type('string')
        .and(/.*\S.*/)
        .describe('The address street number, such as <code>200</code> or <code>2121</code>.'),
      StreetInfo: type('string')
        .and(/.*\S.*/)
        .describe('The address street information, such as <code>8th Avenue</code>.'),
      City: type('string')
        .and(/.*\S.*/)
        .describe('The address city, such as <code>Portland</code>.'),
      State: type('string')
        .and(/.*\S.*/)
        .describe('The address state, such as <code>ME</code>.'),
      Country: type('string')
        .and(/.*\S.*/)
        .describe('The address country, such as <code>US</code>. '),
      PostalCode: type('string')
        .and(/.*\S.*/)
        .describe('The address postal code, such as <code>04352</code>.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
