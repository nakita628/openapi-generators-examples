import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('json', VerifyChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
