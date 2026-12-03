import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateRelationshipBodySchema, RelationshipPatchSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/relation-tuples', tbValidator('json', CreateRelationshipBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/relation-tuples',
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String()),
        object: Type.Optional(Type.String()),
        relation: Type.Optional(Type.String()),
        subject_id: Type.Optional(Type.String()),
        'subject_set.namespace': Type.Optional(Type.String()),
        'subject_set.object': Type.Optional(Type.String()),
        'subject_set.relation': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/relation-tuples',
    tbValidator('json', Type.Array(RelationshipPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
