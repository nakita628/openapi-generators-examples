import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    sValidator(
      'query',
      v.object({
        policy_id: v.string(),
        assign_to_type: v.optional(v.picklist(['file', 'file_version', 'folder', 'user'])),
        assign_to_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_hold_policy_assignments',
    sValidator(
      'json',
      v.object({
        assign_to: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of item to assign the policy to'),
              v.metadata({ examples: ['6564564'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'file_version', 'folder', 'user']),
              v.description('The type of item to assign the policy to'),
              v.metadata({ examples: ['folder'] }),
            ),
          }),
          v.description('The item to assign the policy to'),
        ),
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the policy to assign.'),
          v.metadata({ examples: ['123244'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    sValidator('param', v.object({ legal_hold_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    sValidator('param', v.object({ legal_hold_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    sValidator('param', v.object({ legal_hold_policy_assignment_id: v.string() })),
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
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    sValidator('param', v.object({ legal_hold_policy_assignment_id: v.string() })),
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
