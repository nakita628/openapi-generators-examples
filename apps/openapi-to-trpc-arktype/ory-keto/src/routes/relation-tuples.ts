import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ExpandedPermissionTreeSchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from '../components'

const t = initTRPC.create()

export const relationTuplesRouter = t.router({
  getRelationTuples: t.procedure
    .input(
      type({
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
      }),
    )
    .output(RelationshipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesBatchCheck: t.procedure
    .input(
      type({
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tuples?': type(RelationshipSchema).array(),
      }),
    )
    .output(BatchCheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheck: t.procedure
    .input(
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheck: t.procedure
    .input(
      type({
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespace?': type('string').describe('Namespace to query'),
        'object?': type('string').describe('Object to query'),
        'relation?': type('string').describe('Relation to query'),
        'subject_id?': type('string').describe(
          'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
        ),
        'subject_set?': SubjectSetSchema,
      }),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheckOpenapi: t.procedure
    .input(
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CheckPermissionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheckOpenapi: t.procedure
    .input(
      type({
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespace?': type('string').describe('Namespace to query'),
        'object?': type('string').describe('Object to query'),
        'relation?': type('string').describe('Relation to query'),
        'subject_id?': type('string').describe(
          'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
        ),
        'subject_set?': SubjectSetSchema,
      }),
    )
    .output(CheckPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesExpand: t.procedure
    .input(
      type({
        namespace: 'string',
        object: 'string',
        relation: 'string',
        'max-depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ExpandedPermissionTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
