import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ rootDomain: 'string' })),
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
    validator('param', type({ rootDomain: 'string' })),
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
    validator('json', RotateChallengesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
