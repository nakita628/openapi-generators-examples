import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AcmeChallengeSetSchema, RotateChallengesRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/acmeChallengeSets/:rootDomain',
    describeRoute({
      description:
        'Gets the ACME challenge set for a given domain name. Domain names must be provided in Punycode.',
      operationId: 'acmedns.acmeChallengeSets.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeChallengeSetSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['acmeChallengeSets'],
    }),
    validator('param', z.object({ rootDomain: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/acmeChallengeSets/:rootDomain:rotateChallenges',
    describeRoute({
      description:
        'Rotate the ACME challenges for a given domain name. By default, removes any challenges that are older than 30 days. Domain names must be provided in Punycode.',
      operationId: 'acmedns.acmeChallengeSets.rotateChallenges',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeChallengeSetSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['acmeChallengeSets'],
    }),
    validator('param', z.object({ rootDomain: z.string() })),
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
    validator('json', RotateChallengesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
