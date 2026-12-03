import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GenerateObjectExamplesBodySchema, GenerateStateExamplesBodySchema } from '../components'

export const classificationHandler = new Hono()
  .get('/classification/:name/dataset', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/classification/attributes',
    sValidator(
      'query',
      type({
        'object_type?': 'string',
        'group_by_model?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classification/:name/train', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/classification/:name/train', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/classification/:name/dataset/:category/delete',
    sValidator('param', type({ name: 'string', category: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    sValidator('param', type({ name: 'string', category: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    sValidator('param', type({ name: 'string', old_category: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    sValidator('param', type({ name: 'string', category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type('unknown')),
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
  .delete('/classification/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
