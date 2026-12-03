import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    sValidator(
      'json',
      z.object({
        policy_id: z
          .string()
          .meta({ description: 'The ID of the retention policy to assign.', examples: ['173463'] }),
        assign_to: z
          .object({
            type: z
              .enum(['enterprise', 'folder', 'metadata_template'])
              .meta({
                description: 'The type of item to assign the policy to.',
                examples: ['metadata_template'],
              }),
            id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                examples: ['6564564'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The item to assign the policy to.' }),
        filter_fields: z
          .array(
            z.object({
              field: z
                .string()
                .meta({
                  description: 'The metadata attribute key id.',
                  examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          })
          .exactOptional(),
        start_date_field: z
          .string()
          .meta({
            description:
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            examples: ['upload_date'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator('param', z.object({ retention_policy_assignment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator('param', z.object({ retention_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    sValidator('param', z.object({ retention_policy_assignment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    sValidator('param', z.object({ retention_policy_assignment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
