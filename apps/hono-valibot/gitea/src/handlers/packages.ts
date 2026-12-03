import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    sValidator('param', v.object({ owner: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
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
          ]),
          q: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name',
    sValidator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name',
    sValidator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    sValidator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    sValidator(
      'param',
      v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    sValidator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    sValidator(
      'param',
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
