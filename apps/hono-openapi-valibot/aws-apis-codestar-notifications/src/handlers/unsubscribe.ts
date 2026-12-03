import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ValidationExceptionSchema, UnsubscribeResultSchema } from '../components'

export const unsubscribeHandler = new Hono().post(
  '/unsubscribe',
  describeRoute({
    operationId: 'Unsubscribe',
    description:
      'Removes an association between a notification rule and an Chatbot topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UnsubscribeResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the notification rule.'),
      ),
      TargetAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
        v.description('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
