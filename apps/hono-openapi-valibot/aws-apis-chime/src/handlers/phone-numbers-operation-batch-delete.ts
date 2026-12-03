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
  BatchDeletePhoneNumberResponseSchema,
  StringSchema,
} from '../components'

export const phoneNumbersOperationBatchDeleteHandler = new Hono().post(
  '/phone-numbers#operation=batch-delete',
  describeRoute({
    operationId: 'BatchDeletePhoneNumber',
    description:
      '<p> Moves phone numbers into the <b>Deletion queue</b>. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. </p> <p> Phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDeletePhoneNumberResponseSchema) } },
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
  validator('query', v.object({ operation: v.literal('batch-delete') })),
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
      PhoneNumberIds: v.pipe(
        v.pipe(v.array(StringSchema), v.minLength(1)),
        v.description('List of phone number IDs.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
