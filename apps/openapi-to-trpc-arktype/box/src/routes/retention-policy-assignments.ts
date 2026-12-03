import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilesUnderRetentionSchema, RetentionPolicyAssignmentSchema } from '../components'

const t = initTRPC.create()

export const retentionPolicyAssignmentsRouter = t.router({
  postRetentionPolicyAssignments: t.procedure
    .input(
      type({
        policy_id: type('string').describe('The ID of the retention policy to assign.'),
        assign_to: type({
          type: type("'enterprise' | 'folder' | 'metadata_template'").describe(
            'The type of item to assign the policy to.',
          ),
          'id?': type('string | null').describe(
            'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
          ),
        }).describe('The item to assign the policy to.'),
        'filter_fields?': type(
          type({
            'field?': type('string').describe('The metadata attribute key id.'),
            'value?': type('string').describe(
              'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
            ),
          }),
        )
          .array()
          .describe(
            'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          ),
        'start_date_field?': type('string').describe(
          "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        ),
      }),
    )
    .output(RetentionPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(type({ retention_policy_assignment_id: 'string', 'fields?': 'string[]' }))
    .output(RetentionPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(type({ retention_policy_assignment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention: t.procedure
    .input(
      type({
        retention_policy_assignment_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention: t.procedure
    .input(
      type({
        retention_policy_assignment_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
