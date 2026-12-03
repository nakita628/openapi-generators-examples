import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        verificationMethod: v.string(),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    validator('json', SiteVerificationWebResourceResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
