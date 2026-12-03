import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConnectorTypeSchema } from '../components'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      connectorTypes: z
        .array(ConnectorTypeSchema)
        .min(0)
        .max(100)
        .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'The maximum number of items that should be returned in the result set. The default is 20.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/\S+/)
        .max(2048)
        .meta({ description: ' The pagination token for the next page of data. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
