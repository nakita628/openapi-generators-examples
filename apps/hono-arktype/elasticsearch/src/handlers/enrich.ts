import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, TypesNameSchema, EnrichTypesPolicySchema } from '../components'

export const enrichHandler = new Hono()
  .get(
    '/_enrich/policy/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'geo_match?': EnrichTypesPolicySchema.describe(
          'Matches enrich data to incoming documents based on a `geo_shape` query.',
        ),
        'match?': EnrichTypesPolicySchema.describe(
          'Matches enrich data to incoming documents based on a `term` query.',
        ),
        'range?': EnrichTypesPolicySchema.describe(
          'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_enrich/policy/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name/_execute',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'master_timeout?': TypesDurationSchema,
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/policy',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/_stats',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
