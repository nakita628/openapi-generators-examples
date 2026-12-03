import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  AssignmentCopySchema,
  AssignmentCreationSchema,
  AssignmentSubmissionCommentCreationSchema,
  AssignmentSubmissionUpdateSchema,
  ClassCreationSchema,
  ClassUpdateSchema,
} from '../components'

export const classesHandler = new Hono()
  .get(
    '/classes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['active', 'inactive', 'archived']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/classes', sValidator('json', Schema.toStandardSchemaV1(ClassCreationSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/classes/enroll/:enrollmentCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ enrollmentCode: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ClassUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/archive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/archive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentCopySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/excel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/assignments/:assignment/submissions/:submission/comments/:comment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/assignments/:assignment/submissions/:submission/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classes/:class/students/:user/submissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classes/:class/users/:user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classes/:class/users/:user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
