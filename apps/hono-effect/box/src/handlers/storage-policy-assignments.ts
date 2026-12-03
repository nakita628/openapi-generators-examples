import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          resolved_for_type: Schema.Literals(['user', 'enterprise']),
          resolved_for_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage_policy_assignments',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage_policy: Schema.Struct({
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise.' }),
          assigned_to: Schema.Struct({
            type: Schema.Literals(['user', 'enterprise']).annotate({
              description: 'The type to assign the policy to.',
              jsonSchemaExamples: ['user'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the user or enterprise.',
              jsonSchemaExamples: ['9987987'],
            }),
          }).annotate({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage_policy: Schema.Struct({
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
