import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescriptorTypeSchema, DescriptorTypeWithPlainSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ includeVersions: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id',
    sValidator('param', z.object({ id: z.string(), version_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        toolClass: z.string().exactOptional(),
        descriptorType: DescriptorTypeSchema.exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          )
          .exactOptional(),
        registry: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        name: z.string().exactOptional(),
        toolname: z.string().exactOptional(),
        description: z.string().exactOptional(),
        author: z.string().exactOptional(),
        checker: z.stringbool().exactOptional(),
        includeVersions: z.stringbool().default(true).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    sValidator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: z.string(),
        relative_path: z.string().regex(/.+/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    sValidator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    sValidator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeSchema, version_id: z.string() }),
    ),
    sValidator('query', z.object({ format: z.literal('zip').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    sValidator('param', z.object({ id: z.string(), version_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
