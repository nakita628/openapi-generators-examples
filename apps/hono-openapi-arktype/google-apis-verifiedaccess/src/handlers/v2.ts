import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChallengeSchema,
  EmptySchema,
  VerifyChallengeResponseRequestSchema,
  VerifyChallengeResponseResultSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/challenge:generate',
    describeRoute({
      description: 'Generates a new challenge.',
      operationId: 'verifiedaccess.challenge.generate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChallengeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/verifiedaccess'],
          Oauth2c: ['https://www.googleapis.com/auth/verifiedaccess'],
        },
      ],
      tags: ['challenge'],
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
    validator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/challenge:verify',
    describeRoute({
      description: 'Verifies the challenge response.',
      operationId: 'verifiedaccess.challenge.verify',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyChallengeResponseResultSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/verifiedaccess'],
          Oauth2c: ['https://www.googleapis.com/auth/verifiedaccess'],
        },
      ],
      tags: ['challenge'],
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
    validator('json', VerifyChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
