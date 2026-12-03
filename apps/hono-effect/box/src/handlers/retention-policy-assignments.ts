import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String.annotate({
            description: 'The ID of the retention policy to assign.',
            jsonSchemaExamples: ['173463'],
          }),
          assign_to: Schema.Struct({
            type: Schema.Literals(['enterprise', 'folder', 'metadata_template']).annotate({
              description: 'The type of item to assign the policy to.',
              jsonSchemaExamples: ['metadata_template'],
            }),
            id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                jsonSchemaExamples: ['6564564'],
              }),
            ),
          }).annotate({ description: 'The item to assign the policy to.' }),
          filter_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The metadata attribute key id.',
                    jsonSchemaExamples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    jsonSchemaExamples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            }),
          ),
          start_date_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
              jsonSchemaExamples: ['upload_date'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_assignment_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_assignment_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_assignment_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
