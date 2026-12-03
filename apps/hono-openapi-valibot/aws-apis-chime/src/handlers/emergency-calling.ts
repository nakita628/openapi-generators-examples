import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      AwsAccountId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The AWS account ID.'),
      ),
      StreetNumber: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address street number, such as <code>200</code> or <code>2121</code>.'),
      ),
      StreetInfo: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address street information, such as <code>8th Avenue</code>.'),
      ),
      City: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address city, such as <code>Portland</code>.'),
      ),
      State: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address state, such as <code>ME</code>.'),
      ),
      Country: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address country, such as <code>US</code>. '),
      ),
      PostalCode: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address postal code, such as <code>04352</code>.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
