import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NoSuchEntityExceptionSchema, GetAccessKeyLastUsedResponseSchema } from '../components'

export const actionGetAccessKeyLastUsedHandler = new Hono()
  .get(
    '/#Action=GetAccessKeyLastUsed',
    describeRoute({
      operationId: 'GET_GetAccessKeyLastUsed',
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAccessKeyLastUsedResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AccessKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(16),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetAccessKeyLastUsed'),
        Version: v.literal('2010-05-08'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetAccessKeyLastUsed',
    describeRoute({
      operationId: 'POST_GetAccessKeyLastUsed',
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAccessKeyLastUsedResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetAccessKeyLastUsed'), Version: v.literal('2010-05-08') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
