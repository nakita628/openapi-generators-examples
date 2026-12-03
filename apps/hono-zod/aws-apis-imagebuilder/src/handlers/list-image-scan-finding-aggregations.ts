import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FilterNameSchema, FilterValuesSchema } from '../components'

export const listImageScanFindingAggregationsHandler = new Hono().post(
  '/ListImageScanFindingAggregations',
  sValidator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      filter: z
        .object({
          name: z
            .intersection(
              FilterNameSchema,
              z
                .any()
                .meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
            )
            .exactOptional(),
          values: z
            .intersection(
              FilterValuesSchema,
              z.any().meta({ description: 'The filter values. Filter values are case-sensitive.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
        })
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
