import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FileVersionLegalHoldsSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

const t = initTRPC.create()

export const legalHoldPolicyAssignmentsRouter = t.router({
  getLegalHoldPolicyAssignments: t.procedure
    .input(
      type({
        policy_id: 'string',
        'assign_to_type?': "'file' | 'file_version' | 'folder' | 'user'",
        'assign_to_id?': 'string',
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
        'fields?': 'string[]',
      }),
    )
    .output(LegalHoldPolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicyAssignments: t.procedure
    .input(
      type({
        assign_to: type({
          id: type('string').describe('The ID of item to assign the policy to'),
          type: type("'file' | 'file_version' | 'folder' | 'user'").describe(
            'The type of item to assign the policy to',
          ),
        }).describe('The item to assign the policy to'),
        policy_id: type('string').describe('The ID of the policy to assign.'),
      }),
    )
    .output(LegalHoldPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(type({ legal_hold_policy_assignment_id: 'string' }))
    .output(LegalHoldPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(type({ legal_hold_policy_assignment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold: t.procedure
    .input(
      type({
        legal_hold_policy_assignment_id: 'string',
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
        'fields?': 'string[]',
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold: t.procedure
    .input(
      type({
        legal_hold_policy_assignment_id: 'string',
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
        'fields?': 'string[]',
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
