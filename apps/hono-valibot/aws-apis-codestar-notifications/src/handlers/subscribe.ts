import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TargetTypeSchema, TargetAddressSchema } from '../components'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        ),
      ),
      Target: v.pipe(
        v.partial(
          v.object({
            TargetType: v.intersect([
              TargetTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
                ),
              ),
            ]),
            TargetAddress: v.intersect([
              TargetAddressSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w:\/-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
