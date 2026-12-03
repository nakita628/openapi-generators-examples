import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query/ast',
    sValidator(
      'header',
      v.partial(
        v.object({ 'zap-trace-span': v.string(), 'content-type': v.literal('application/json') }),
      ),
    ),
    sValidator('json', LanguageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    sValidator(
      'header',
      v.partial(
        v.object({ 'zap-trace-span': v.string(), 'content-type': v.literal('application/json') }),
      ),
    ),
    sValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query',
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'accept-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
        'content-type': v.optional(v.picklist(['application/json', 'application/vnd.flux'])),
      }),
    ),
    sValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
