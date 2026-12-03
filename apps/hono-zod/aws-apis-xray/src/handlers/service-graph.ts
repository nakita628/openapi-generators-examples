import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const serviceGraphHandler = new Hono().post(
  '/ServiceGraph',
  sValidator('query', z.object({ NextToken: z.string().exactOptional() })),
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
      StartTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start of the time frame for which to generate a graph.' }),
      EndTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end of the timeframe for which to generate a graph.' }),
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: 'The name of a group based on which you want to generate a graph.' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        })
        .exactOptional(),
      NextToken: z.string().meta({ description: 'Pagination token.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
