import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AnalyzeCommentRequestSchema,
  AnalyzeCommentResponseSchema,
  SuggestCommentScoreRequestSchema,
  SuggestCommentScoreResponseSchema,
} from '../components'

export const v1alpha1Handler = new Hono()
  .post(
    '/v1alpha1/comments:analyze',
    describeRoute({
      description: 'Analyzes the provided text and returns scores for requested attributes.',
      operationId: 'commentanalyzer.comments.analyze',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnalyzeCommentResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AnalyzeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1alpha1/comments:suggestscore',
    describeRoute({
      description: 'Suggest comment scores as training data.',
      operationId: 'commentanalyzer.comments.suggestscore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SuggestCommentScoreResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['comments'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SuggestCommentScoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
