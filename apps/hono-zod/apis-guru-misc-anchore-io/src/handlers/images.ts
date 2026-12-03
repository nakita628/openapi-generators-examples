import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageAnalysisRequestSchema } from '../components'

export const imagesHandler = new Hono()
  .get(
    '/images',
    sValidator(
      'query',
      z.object({
        history: z.stringbool().exactOptional(),
        fulltag: z.string().exactOptional(),
        image_status: z.enum(['all', 'active', 'deleting']).default('active').exactOptional(),
        analysis_status: z
          .enum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images',
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        autosubscribe: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', ImageAnalysisRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images',
    sValidator(
      'query',
      z.object({
        imageDigests: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        force: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/by_id/:imageId',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/check',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator(
      'query',
      z.object({
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.stringbool().exactOptional(),
        history: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/files',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/java',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/:ctype',
    sValidator('param', z.object({ imageId: z.string(), ctype: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln',
    sValidator('param', z.object({ imageId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln/:vtype',
    sValidator('param', z.object({ imageId: z.string(), vtype: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:imageDigest',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/file_content_search',
    sValidator('param', z.object({ imageDigest: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/retrieved_files',
    sValidator('param', z.object({ imageDigest: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/secret_search',
    sValidator('param', z.object({ imageDigest: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/check',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator(
      'query',
      z.object({
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.stringbool().exactOptional(),
        history: z.stringbool().exactOptional(),
        interactive: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/files',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/java',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/malware',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/:ctype',
    sValidator('param', z.object({ imageDigest: z.string(), ctype: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata/:mtype',
    sValidator('param', z.object({ imageDigest: z.string(), mtype: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/sboms/native',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln/:vtype',
    sValidator('param', z.object({ imageDigest: z.string(), vtype: z.string() })),
    sValidator(
      'query',
      z.object({
        force_refresh: z.stringbool().exactOptional(),
        vendor_only: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
