import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/entities', sValidator('json', CreateAnEntityParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/:entity_id',
    sValidator(
      'param',
      type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    sValidator(
      'param',
      type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }),
    ),
    sValidator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
