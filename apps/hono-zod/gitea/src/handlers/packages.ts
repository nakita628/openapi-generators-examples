import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    sValidator('param', z.object({ owner: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name',
    sValidator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name',
    sValidator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    sValidator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    sValidator(
      'param',
      z.object({ owner: z.string(), type: z.string(), name: z.string(), repo_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    sValidator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    sValidator(
      'param',
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
