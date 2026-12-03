import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    sValidator(
      'param',
      v.object({ builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    sValidator(
      'param',
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          versionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
          'filters[{field}]': v.pipe(v.string(), v.metadata({ examples: ['published'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    sValidator(
      'param',
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
        'document-id': v.pipe(
          v.string(),
          v.metadata({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          versionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
