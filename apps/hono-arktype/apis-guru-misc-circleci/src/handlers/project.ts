import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BuildParametersSchema, ParallelSchema, RevisionSchema, TagSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    sValidator('param', type({ username: 'string', project: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': "'completed' | 'successful' | 'failed' | 'running'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    sValidator('param', type({ username: 'string', project: 'string' })),
    sValidator(
      'json',
      type({
        'build_parameters?': BuildParametersSchema,
        'parallel?': ParallelSchema,
        'revision?': RevisionSchema,
        'tag?': TagSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/build-cache',
    sValidator('param', type({ username: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    sValidator('param', type({ username: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    sValidator('param', type({ username: 'string', project: 'string' })),
    sValidator('json', type("'deploy-key' | 'github-user-key'")),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator('param', type({ username: 'string', project: 'string', fingerprint: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator('param', type({ username: 'string', project: 'string', fingerprint: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    sValidator('param', type({ username: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    sValidator('param', type({ username: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    sValidator('param', type({ username: 'string', project: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    sValidator('param', type({ username: 'string', project: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/ssh-key',
    sValidator('param', type({ username: 'string', project: 'string' })),
    sValidator('header', type({ 'content-type': "'application/json'" })),
    sValidator('json', type({ 'hostname?': 'string', 'private_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/tree/:branch',
    sValidator('param', type({ username: 'string', project: 'string', branch: 'string' })),
    sValidator(
      'json',
      type({
        'build_parameters?': BuildParametersSchema,
        'parallel?': ParallelSchema,
        'revision?': RevisionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num',
    sValidator(
      'param',
      type({
        username: 'string',
        project: 'string',
        build_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/artifacts',
    sValidator(
      'param',
      type({
        username: 'string',
        project: 'string',
        build_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/cancel',
    sValidator(
      'param',
      type({
        username: 'string',
        project: 'string',
        build_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/retry',
    sValidator(
      'param',
      type({
        username: 'string',
        project: 'string',
        build_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/tests',
    sValidator(
      'param',
      type({
        username: 'string',
        project: 'string',
        build_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
