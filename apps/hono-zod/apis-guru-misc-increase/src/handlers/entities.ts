import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/entities', sValidator('json', CreateAnEntityParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/:entity_id',
    sValidator(
      'param',
      z.object({
        entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    sValidator(
      'param',
      z.object({
        entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
      }),
    ),
    sValidator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
