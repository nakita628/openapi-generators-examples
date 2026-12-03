import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRelationshipBodySchema, RelationshipPatchSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/relation-tuples', sValidator('json', CreateRelationshipBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/relation-tuples',
    sValidator(
      'query',
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/relation-tuples',
    sValidator('json', type(RelationshipPatchSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
