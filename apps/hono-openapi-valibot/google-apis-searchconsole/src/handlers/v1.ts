import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('json', RunMobileFriendlyTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
