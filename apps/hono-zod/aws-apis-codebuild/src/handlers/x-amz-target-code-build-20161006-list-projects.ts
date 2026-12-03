import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListProjectsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListProjects',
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListProjects'),
    }),
  ),
  sValidator('json', ListProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
