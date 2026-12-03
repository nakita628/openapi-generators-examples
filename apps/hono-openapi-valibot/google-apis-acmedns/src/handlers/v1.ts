import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ rootDomain: v.string() })),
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
    validator('param', v.object({ rootDomain: v.string() })),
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
    validator('json', RotateChallengesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
