import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileSchema } from '../components'

export const reportsHandler = new Hono().get(
  '/reports/:reportId/files/:fileId',
  describeRoute({
    description:
      'Retrieves a report file by its report ID and file ID. This method supports media download.',
    operationId: 'dfareporting.files.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FileSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
        Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
      },
    ],
    tags: ['files'],
  }),
  validator('param', z.object({ reportId: z.string(), fileId: z.string() })),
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
