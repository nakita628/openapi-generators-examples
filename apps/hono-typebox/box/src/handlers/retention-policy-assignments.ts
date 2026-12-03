import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    tbValidator(
      'json',
      Type.Object({
        policy_id: Type.String({
          description: 'The ID of the retention policy to assign.',
          examples: ['173463'],
        }),
        assign_to: Type.Object(
          {
            type: Type.Union(
              [
                Type.Literal('enterprise'),
                Type.Literal('folder'),
                Type.Literal('metadata_template'),
              ],
              {
                description: 'The type of item to assign the policy to.',
                examples: ['metadata_template'],
              },
            ),
            id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                  examples: ['6564564'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The item to assign the policy to.' },
        ),
        filter_fields: Type.Optional(
          Type.Array(
            Type.Object({
              field: Type.Optional(
                Type.String({
                  description: 'The metadata attribute key id.',
                  examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                }),
              ),
              value: Type.Optional(
                Type.String({
                  description:
                    'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                }),
              ),
            }),
            {
              description:
                'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            },
          ),
        ),
        start_date_field: Type.Optional(
          Type.String({
            description:
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            examples: ['upload_date'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    tbValidator('param', Type.Object({ retention_policy_assignment_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    tbValidator('param', Type.Object({ retention_policy_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    tbValidator('param', Type.Object({ retention_policy_assignment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    tbValidator('param', Type.Object({ retention_policy_assignment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
