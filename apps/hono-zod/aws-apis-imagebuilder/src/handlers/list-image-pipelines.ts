import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const listImagePipelinesHandler = new Hono().post(
  '/ListImagePipelines',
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
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(25)
        .meta({ description: 'The maximum items to return in a request.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(1)
        .max(65535)
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
