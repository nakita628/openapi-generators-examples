import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InsightIdSchema, InsightFeedbackOptionSchema } from '../components'

export const feedbackHandler = new Hono()
  .put(
    '/feedback',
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
      v.partial(
        v.object({
          InsightFeedback: v.pipe(
            v.partial(
              v.object({
                Id: v.intersect([
                  InsightIdSchema,
                  v.pipe(v.any(), v.description(' The insight feedback ID. ')),
                ]),
                Feedback: v.intersect([
                  InsightFeedbackOptionSchema,
                  v.pipe(v.any(), v.description(' The feedback provided by the customer. ')),
                ]),
              }),
            ),
            v.description(' Information about insight feedback received from a customer. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feedback',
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
      v.partial(
        v.object({
          InsightId: v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(' The ID of the insight for which the feedback was provided. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
