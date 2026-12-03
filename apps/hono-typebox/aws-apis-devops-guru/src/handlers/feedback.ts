import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InsightIdSchema, InsightFeedbackOptionSchema } from '../components'

export const feedbackHandler = new Hono()
  .put(
    '/feedback',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InsightFeedback: Type.Optional(
          Type.Object(
            {
              Id: Type.Optional(
                Type.Intersect([
                  InsightIdSchema,
                  Type.Any({ description: ' The insight feedback ID. ' }),
                ]),
              ),
              Feedback: Type.Optional(
                Type.Intersect([
                  InsightFeedbackOptionSchema,
                  Type.Any({ description: ' The feedback provided by the customer. ' }),
                ]),
              ),
            },
            { description: ' Information about insight feedback received from a customer. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feedback',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InsightId: Type.Optional(
          Type.String({
            pattern: '^[\\w-]*$',
            minLength: 1,
            maxLength: 100,
            description: ' The ID of the insight for which the feedback was provided. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
