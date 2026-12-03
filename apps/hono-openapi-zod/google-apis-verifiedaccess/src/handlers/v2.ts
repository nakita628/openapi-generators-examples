import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('json', VerifyChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
