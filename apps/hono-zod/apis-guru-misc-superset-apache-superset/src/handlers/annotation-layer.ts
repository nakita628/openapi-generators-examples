import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
} from '../components'

export const annotationLayerHandler = new Hono()
  .get('/annotation_layer/', (c) => { throw new Error('Not implemented') })
  .post('/annotation_layer/', sValidator('json', AnnotationLayerRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/annotation_layer/', (c) => { throw new Error('Not implemented') })
  .get('/annotation_layer/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/annotation_layer/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationLayerRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
