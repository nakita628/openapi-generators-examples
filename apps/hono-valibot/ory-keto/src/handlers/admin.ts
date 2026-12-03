import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateRelationshipBodySchema, RelationshipPatchSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/relation-tuples', sValidator('json', CreateRelationshipBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/relation-tuples',
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/admin/relation-tuples', sValidator('json', v.array(RelationshipPatchSchema)), (c) => { throw new Error('Not implemented') })
