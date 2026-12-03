import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const analyzeHandler = new Hono().post(
  '/analyze',
  sValidator(
    'query',
    type({
      'visualFeatures?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ImageType' | 'Faces' | 'Adult' | 'Categories' | 'Color' | 'Tags' | 'Description' | 'Objects' | 'Brands'",
        ).array(),
      ),
      'details?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Celebrities' | 'Landmarks'").array(),
      ),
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
