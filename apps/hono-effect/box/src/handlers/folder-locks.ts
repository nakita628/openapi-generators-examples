import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const folderLocksHandler = new Hono()
  .get(
    '/folder_locks',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folder_locks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locked_operations: Schema.optionalKey(
            Schema.Struct({
              move: Schema.Boolean.annotate({
                description: 'Whether moving the folder should be locked.',
                jsonSchemaExamples: [true],
              }),
              delete: Schema.Boolean.annotate({
                description: 'Whether deleting the folder should be locked.',
                jsonSchemaExamples: [true],
              }),
            }).annotate({
              description:
                'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            }),
          ),
          folder: Schema.Struct({
            type: Schema.String.annotate({
              description:
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              jsonSchemaExamples: ['folder'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the folder.',
              jsonSchemaExamples: ['1234567890'],
            }),
          }).annotate({ description: 'The folder to apply the lock to.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ folder_lock_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
