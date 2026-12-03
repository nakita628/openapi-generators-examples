import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/entities', tbValidator('json', CreateAnEntityParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/entities/:entity_id',
    tbValidator(
      'param',
      Type.Object({
        entity_id: Type.String({ description: 'The identifier of the Entity to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    tbValidator(
      'param',
      Type.Object({
        entity_id: Type.String({ description: 'The identifier of the Entity to retrieve.' }),
      }),
    ),
    tbValidator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
