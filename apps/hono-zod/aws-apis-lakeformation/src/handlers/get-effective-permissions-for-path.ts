import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getEffectivePermissionsForPathHandler = new Hono().post(
  '/GetEffectivePermissionsForPath',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        }),
      NextToken: z
        .string()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The maximum number of results to return.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
