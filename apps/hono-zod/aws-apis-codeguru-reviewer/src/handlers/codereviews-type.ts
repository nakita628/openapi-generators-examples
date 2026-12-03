import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProviderTypeSchema, JobStateSchema, NameSchema } from '../components'

export const codereviewsTypeHandler = new Hono().get(
  '/codereviews#Type',
  sValidator(
    'query',
    z.object({
      ProviderTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProviderTypeSchema).min(1).max(3),
        )
        .exactOptional(),
      States: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(JobStateSchema).min(1).max(3),
        )
        .exactOptional(),
      RepositoryNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NameSchema).min(1).max(100),
        )
        .exactOptional(),
      Type: z.enum(['PullRequest', 'RepositoryAnalysis']),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(2048).exactOptional(),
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
