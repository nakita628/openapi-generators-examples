import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SuggestCommentScoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
