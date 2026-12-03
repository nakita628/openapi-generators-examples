import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { RoleAssignmentRequestSchema } from '../components'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          contact: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role-assignments',
    sValidator('json', Schema.toStandardSchemaV1(RoleAssignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role-assignments/:assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assignment_id: Schema.String.annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/role-assignments/:assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assignment_id: Schema.String.annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
