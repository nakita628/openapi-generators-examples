import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateRelationshipBodySchema, RelationshipPatchSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/relation-tuples', sValidator('json', CreateRelationshipBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/relation-tuples',
    sValidator(
      'query',
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/admin/relation-tuples', sValidator('json', z.array(RelationshipPatchSchema)), (c) => { throw new Error('Not implemented') })
