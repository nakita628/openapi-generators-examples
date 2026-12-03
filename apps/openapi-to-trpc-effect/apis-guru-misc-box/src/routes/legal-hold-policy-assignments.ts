import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  FileVersionLegalHoldsSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

const t = initTRPC.create()

export const legalHoldPolicyAssignmentsRouter = t.router({
  getLegalHoldPolicyAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          assign_to_type: Schema.optionalKey(
            Schema.Literals(['file', 'file_version', 'folder', 'user']),
          ),
          assign_to_id: Schema.optionalKey(Schema.String),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicyAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assign_to: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of item to assign the policy to',
              jsonSchemaExamples: ['6564564'],
            }),
            type: Schema.Literals(['file', 'file_version', 'folder', 'user']).annotate({
              description: 'The type of item to assign the policy to',
              jsonSchemaExamples: ['folder'],
            }),
          }).annotate({ description: 'The item to assign the policy to' }),
          policy_id: Schema.String.annotate({
            description: 'The ID of the policy to assign.',
            jsonSchemaExamples: ['123244'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LegalHoldPolicyAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ legal_hold_policy_assignment_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_hold_policy_assignment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionLegalHoldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_hold_policy_assignment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionLegalHoldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
