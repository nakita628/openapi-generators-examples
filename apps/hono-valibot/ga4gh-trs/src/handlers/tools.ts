import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescriptorTypeSchema, DescriptorTypeWithPlainSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        includeVersions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        offset: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id',
    sValidator('param', v.object({ id: v.string(), version_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools',
    sValidator(
      'query',
      v.object({
        id: v.optional(v.string()),
        alias: v.optional(v.string()),
        toolClass: v.optional(v.string()),
        descriptorType: v.optional(DescriptorTypeSchema),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
          ),
        ),
        registry: v.optional(v.string()),
        organization: v.optional(v.string()),
        name: v.optional(v.string()),
        toolname: v.optional(v.string()),
        description: v.optional(v.string()),
        author: v.optional(v.string()),
        checker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeVersions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offset: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    sValidator(
      'param',
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: v.string(),
        relative_path: v.pipe(v.string(), v.regex(/.+/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    sValidator(
      'param',
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    sValidator(
      'param',
      v.object({ id: v.string(), type: DescriptorTypeSchema, version_id: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ format: v.literal('zip') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    sValidator('param', v.object({ id: v.string(), version_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
