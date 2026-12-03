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
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  describeRoute({
    operationId: 'BatchUpdatePhoneNumber',
    description:
      '<p>Updates phone number product types or calling names. You can update one attribute at a time for each <code>UpdatePhoneNumberRequestItem</code>. For example, you can update the product type or the calling name.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take up to 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchUpdatePhoneNumberResponseSchema) } },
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
  validator('query', v.object({ operation: v.literal('batch-update') })),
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
      UpdatePhoneNumberRequestItems: v.pipe(
        v.array(UpdatePhoneNumberRequestItemSchema),
        v.description(
          'The request containing the phone number IDs and product types or calling names to update.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
