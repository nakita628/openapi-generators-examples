import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

export const webResourceHandler = new Hono()
  .get(
    '/webResource',
    describeRoute({
      description: 'Get the list of your verified websites and domains.',
      operationId: 'siteVerification.webResource.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SiteVerificationWebResourceListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
      tags: ['webResource'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webResource',
    describeRoute({
      description: 'Attempt verification of a website or domain.',
      operationId: 'siteVerification.webResource.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SiteVerificationWebResourceResourceSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification.verify_only'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification.verify_only'],
        },
      ],
      tags: ['webResource'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        verificationMethod: 'string',
      }),
    ),
    validator('json', SiteVerificationWebResourceResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webResource/:id',
    describeRoute({
      description: 'Get the most current data for a website or domain.',
      operationId: 'siteVerification.webResource.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SiteVerificationWebResourceResourceSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
      tags: ['webResource'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webResource/:id',
    describeRoute({
      description: 'Modify the list of owners for your website or domain.',
      operationId: 'siteVerification.webResource.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SiteVerificationWebResourceResourceSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
      tags: ['webResource'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', SiteVerificationWebResourceResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webResource/:id',
    describeRoute({
      description: 'Relinquish ownership of a website or domain.',
      operationId: 'siteVerification.webResource.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
      tags: ['webResource'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webResource/:id',
    describeRoute({
      description:
        'Modify the list of owners for your website or domain. This method supports patch semantics.',
      operationId: 'siteVerification.webResource.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SiteVerificationWebResourceResourceSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
      tags: ['webResource'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', SiteVerificationWebResourceResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
