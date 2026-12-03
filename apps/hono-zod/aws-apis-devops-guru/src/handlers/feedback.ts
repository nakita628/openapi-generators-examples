import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InsightIdSchema, InsightFeedbackOptionSchema } from '../components'

export const feedbackHandler = new Hono()
  .put(
    '/feedback',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        InsightFeedback: z
          .object({
            Id: z
              .intersection(
                InsightIdSchema,
                z.any().meta({ description: ' The insight feedback ID. ' }),
              )
              .exactOptional(),
            Feedback: z
              .intersection(
                InsightFeedbackOptionSchema,
                z.any().meta({ description: ' The feedback provided by the customer. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Information about insight feedback received from a customer. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feedback',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        InsightId: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100)
          .meta({ description: ' The ID of the insight for which the feedback was provided. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
