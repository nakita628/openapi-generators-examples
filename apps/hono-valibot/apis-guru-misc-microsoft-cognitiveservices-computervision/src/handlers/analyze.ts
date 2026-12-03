import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageUrlSchema } from '../components'

export const analyzeHandler = new Hono().post(
  '/analyze',
  sValidator(
    'query',
    v.object({
      visualFeatures: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'ImageType',
              'Faces',
              'Adult',
              'Categories',
              'Color',
              'Tags',
              'Description',
              'Objects',
              'Brands',
            ]),
          ),
        ),
      ),
      details: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Celebrities', 'Landmarks'])),
        ),
      ),
      language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
      descriptionExclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Celebrities', 'Landmarks'])),
        ),
      ),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
