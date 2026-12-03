import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    describeRoute({
      operationId: 'SendFeedback',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeldonMessageSchema) } },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      }),
    ),
    validator('json', FeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    describeRoute({
      operationId: 'Predict',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeldonMessageSchema) } },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      }),
    ),
    validator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
