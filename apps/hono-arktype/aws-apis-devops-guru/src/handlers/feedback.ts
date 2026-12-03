import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InsightIdSchema, InsightFeedbackOptionSchema } from '../components'

export const feedbackHandler = new Hono()
  .put(
    '/feedback',
    sValidator(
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
    sValidator(
      'json',
      type({
        'InsightFeedback?': type({
          'Id?': type(InsightIdSchema).and(type('unknown').describe(' The insight feedback ID. ')),
          'Feedback?': type(InsightFeedbackOptionSchema).and(
            type('unknown').describe(' The feedback provided by the customer. '),
          ),
        }).describe(' Information about insight feedback received from a customer. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feedback',
    sValidator(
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
    sValidator(
      'json',
      type({
        'InsightId?': type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the insight for which the feedback was provided. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
