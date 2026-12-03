import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const describeHandler = new Hono().post(
  '/describe',
  sValidator(
    'query',
    type({
      'maxCandidates?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
      'descriptionExclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Celebrities' | 'Landmarks'").array(),
      ),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
