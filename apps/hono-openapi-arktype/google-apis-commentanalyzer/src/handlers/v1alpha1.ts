import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', SuggestCommentScoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
