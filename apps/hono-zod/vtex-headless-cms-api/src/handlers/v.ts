import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    sValidator('param', z.object({ builderId: z.string().meta({ examples: ['faststore'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    sValidator(
      'param',
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
        'filters[{field}]': z
          .string()
          .meta({ examples: ['published'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    sValidator(
      'param',
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
        'document-id': z.string().meta({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
