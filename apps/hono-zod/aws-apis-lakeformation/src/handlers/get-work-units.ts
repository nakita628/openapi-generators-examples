import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  sValidator(
    'query',
    z.object({ PageSize: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      NextToken: z
        .string()
        .meta({ description: 'A continuation token, if this is a continuation call.' })
        .exactOptional(),
      PageSize: z
        .int()
        .meta({
          description:
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
        })
        .exactOptional(),
      QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
