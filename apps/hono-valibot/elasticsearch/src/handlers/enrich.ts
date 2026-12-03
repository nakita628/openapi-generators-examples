import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema, TypesNameSchema, EnrichTypesPolicySchema } from '../components'

export const enrichHandler = new Hono()
  .get(
    '/_enrich/policy/:name',
    sValidator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          geo_match: v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches enrich data to incoming documents based on a `geo_shape` query.',
            ),
          ),
          match: v.pipe(
            EnrichTypesPolicySchema,
            v.description('Matches enrich data to incoming documents based on a `term` query.'),
          ),
          range: v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_enrich/policy/:name',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name/_execute',
    sValidator('param', v.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/policy',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/_stats',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
