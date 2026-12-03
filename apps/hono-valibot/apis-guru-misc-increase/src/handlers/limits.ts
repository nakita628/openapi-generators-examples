import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateALimitParametersSchema, UpdateALimitParametersSchema } from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          model_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The model to retrieve limits for.'),
          ),
          status: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The status to retrieve limits for.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/limits', sValidator('json', CreateALimitParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/limits/:limit_id',
    sValidator(
      'param',
      v.object({
        limit_id: v.pipe(v.string(), v.description('The identifier of the Limit to retrieve.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    sValidator(
      'param',
      v.object({ limit_id: v.pipe(v.string(), v.description('The limit to update.')) }),
    ),
    sValidator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
