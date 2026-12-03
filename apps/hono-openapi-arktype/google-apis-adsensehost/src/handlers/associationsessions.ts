import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationSessionSchema } from '../components'

export const associationsessionsHandler = new Hono()
  .get(
    '/associationsessions/start',
    describeRoute({
      description:
        'Create an association session for initiating an association with an AdSense user.',
      operationId: 'adsensehost.associationsessions.start',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssociationSessionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['associationsessions'],
    }),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        productCode: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'AFC' | 'AFG' | 'AFMC' | 'AFS' | 'AFV'").array(),
        ),
        websiteUrl: 'string',
        'callbackUrl?': 'string',
        'userLocale?': 'string',
        'websiteLocale?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/associationsessions/verify',
    describeRoute({
      description:
        'Verify an association session after the association callback returns from AdSense signup.',
      operationId: 'adsensehost.associationsessions.verify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssociationSessionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['associationsessions'],
    }),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
