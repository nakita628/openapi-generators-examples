import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OperationOverrideDTOSchema, MetadataSchema } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          messages: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/services/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/services/:id/operation',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ operationName: v.string() })),
    sValidator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/labels', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/search',
    sValidator('query', v.object({ queryMap: v.record(v.string(), v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
