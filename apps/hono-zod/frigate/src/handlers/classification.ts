import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GenerateObjectExamplesBodySchema, GenerateStateExamplesBodySchema } from '../components'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/attributes',
    sValidator(
      'query',
      z.object({
        object_type: z.string().exactOptional(),
        group_by_model: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/:name/train',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    sValidator('param', z.object({ name: z.string(), category: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    sValidator('param', z.object({ name: z.string(), category: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    sValidator('param', z.object({ name: z.string(), old_category: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    sValidator('param', z.object({ name: z.string(), category: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/state',
    sValidator('json', GenerateStateExamplesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/object',
    sValidator('json', GenerateObjectExamplesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/classification/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
