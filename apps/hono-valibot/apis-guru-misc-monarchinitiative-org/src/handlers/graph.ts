import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        depth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        direction: v.optional(v.picklist(['INCOMING', 'OUTGOING', 'BOTH']), 'BOTH'),
        relationship_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        entail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        graph: v.optional(v.picklist(['data', 'ontology']), 'data'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/graph/node/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
