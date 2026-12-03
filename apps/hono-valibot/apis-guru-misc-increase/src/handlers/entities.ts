import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/entities', sValidator('json', CreateAnEntityParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/:entity_id',
    sValidator(
      'param',
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    sValidator(
      'param',
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
    ),
    sValidator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
