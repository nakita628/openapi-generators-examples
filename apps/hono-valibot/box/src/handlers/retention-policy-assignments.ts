import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    sValidator(
      'json',
      v.object({
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the retention policy to assign.'),
          v.metadata({ examples: ['173463'] }),
        ),
        assign_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['enterprise', 'folder', 'metadata_template']),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['metadata_template'] }),
            ),
            id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                ),
                v.metadata({ examples: ['6564564'] }),
              ),
            ),
          }),
          v.description('The item to assign the policy to.'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(
                    v.string(),
                    v.description('The metadata attribute key id.'),
                    v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    ),
                    v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            ),
          ),
        ),
        start_date_field: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            ),
            v.metadata({ examples: ['upload_date'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator('param', v.object({ retention_policy_assignment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    sValidator('param', v.object({ retention_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    sValidator('param', v.object({ retention_policy_assignment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    sValidator('param', v.object({ retention_policy_assignment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
