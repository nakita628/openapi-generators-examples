import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AnnotationRequestSchema } from '../components'

export const annotationsHandler = new Hono()
  .post('/annotations/', sValidator('json', AnnotationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/annotations/accId/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:includeChildren',
    sValidator('param', z.object({ accId: z.string(), includeChildren: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren',
    sValidator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren/:objectType',
    sValidator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
        objectType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/reference/:refRgdId',
    sValidator(
      'param',
      z.object({
        refRgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId/:ontologyPrefix',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ontologyPrefix: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:rgdId',
    sValidator(
      'param',
      z.object({
        accId: z.string(),
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:speciesTypeKey/:includeChildren',
    sValidator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
