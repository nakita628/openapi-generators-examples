import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const humanLoopsFlowDefinitionArnHandler = new Hono().get(
  '/human-loops#FlowDefinitionArn',
  sValidator(
    'query',
    z.object({
      CreationTimeAfter: z.iso.datetime({ offset: true }).exactOptional(),
      CreationTimeBefore: z.iso.datetime({ offset: true }).exactOptional(),
      FlowDefinitionArn: z
        .string()
        .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .max(1024),
      SortOrder: z.enum(['Ascending', 'Descending']).exactOptional(),
      NextToken: z.string().regex(/.*/).max(8192).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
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
  (c) => { throw new Error('Not implemented') },
)
