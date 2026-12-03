import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InspectUrlIndexRequestSchema,
  InspectUrlIndexResponseSchema,
  RunMobileFriendlyTestRequestSchema,
  RunMobileFriendlyTestResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/urlInspection/index:inspect',
    describeRoute({
      description: 'Index inspection.',
      operationId: 'searchconsole.urlInspection.index.inspect',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InspectUrlIndexResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
      tags: ['urlInspection'],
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
    validator('json', InspectUrlIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/urlTestingTools/mobileFriendlyTest:run',
    describeRoute({
      description: 'Runs Mobile-Friendly Test for a given URL.',
      operationId: 'searchconsole.urlTestingTools.mobileFriendlyTest.run',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RunMobileFriendlyTestResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['urlTestingTools'],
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
    validator('json', RunMobileFriendlyTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
