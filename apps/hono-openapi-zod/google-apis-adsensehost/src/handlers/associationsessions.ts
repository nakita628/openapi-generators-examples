import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        productCode: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
        ),
        websiteUrl: z.string(),
        callbackUrl: z.string().exactOptional(),
        userLocale: z.string().exactOptional(),
        websiteLocale: z.string().exactOptional(),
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
