import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LiasettingsCustomBatchRequestSchema,
  LiasettingsCustomBatchResponseSchema,
  LiasettingsListPosDataProvidersResponseSchema,
} from '../components'

export const liasettingsHandler = new Hono()
  .post(
    '/liasettings/batch',
    describeRoute({
      description:
        'Retrieves and/or updates the LIA settings of multiple accounts in a single request.',
      operationId: 'content.liasettings.custombatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiasettingsCustomBatchResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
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
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', LiasettingsCustomBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/liasettings/posdataproviders',
    describeRoute({
      description:
        'Retrieves the list of POS data providers that have active settings for the all eiligible countries.',
      operationId: 'content.liasettings.listposdataproviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiasettingsListPosDataProvidersResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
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
    (c) => { throw new Error('Not implemented') },
  )
