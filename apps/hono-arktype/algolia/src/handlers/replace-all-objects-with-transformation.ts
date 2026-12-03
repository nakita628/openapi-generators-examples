import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScopeTypeSchema } from '../components'

export const replaceAllObjectsWithTransformationHandler = new Hono().get(
  '/replaceAllObjectsWithTransformation',
  sValidator(
    'query',
    type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScopeTypeSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
