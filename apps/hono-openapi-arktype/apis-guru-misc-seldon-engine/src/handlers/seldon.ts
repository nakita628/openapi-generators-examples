import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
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
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
      }),
    ),
    validator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
