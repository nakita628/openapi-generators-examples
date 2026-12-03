import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GenerateObjectExamplesBodySchema, GenerateStateExamplesBodySchema } from '../components'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/attributes',
    sValidator(
      'query',
      v.object({
        object_type: v.optional(v.string()),
        group_by_model: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/:name/train',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    sValidator('param', v.object({ name: v.string(), category: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    sValidator('param', v.object({ name: v.string(), category: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    sValidator('param', v.object({ name: v.string(), old_category: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    sValidator('param', v.object({ name: v.string(), category: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.any()),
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
  .delete('/classification/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
