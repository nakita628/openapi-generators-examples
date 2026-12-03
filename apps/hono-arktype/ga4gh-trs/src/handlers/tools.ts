import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescriptorTypeSchema, DescriptorTypeWithPlainSchema } from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id',
    sValidator('param', type({ id: 'string', version_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'alias?': 'string',
        'toolClass?': 'string',
        'descriptorType?': DescriptorTypeSchema,
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] >= 1')),
        ),
        'registry?': 'string',
        'organization?': 'string',
        'name?': 'string',
        'toolname?': 'string',
        'description?': 'string',
        'author?': 'string',
        'checker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    sValidator(
      'param',
      type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    sValidator(
      'param',
      type({
        id: 'string',
        type: DescriptorTypeWithPlainSchema,
        version_id: 'string',
        relative_path: type('string').and(/.+/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    sValidator(
      'param',
      type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    sValidator('param', type({ id: 'string', type: DescriptorTypeSchema, version_id: 'string' })),
    sValidator('query', type({ 'format?': "'zip'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    sValidator('param', type({ id: 'string', version_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
