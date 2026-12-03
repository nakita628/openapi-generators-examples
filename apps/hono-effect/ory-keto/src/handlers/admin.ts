import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateRelationshipBodySchema, RelationshipPatchSchema } from '../components'

export const adminHandler = new Hono()
  .put(
    '/admin/relation-tuples',
    sValidator('json', Schema.toStandardSchemaV1(CreateRelationshipBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/relation-tuples',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/relation-tuples',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RelationshipPatchSchema))),
    (c) => { throw new Error('Not implemented') },
  )
