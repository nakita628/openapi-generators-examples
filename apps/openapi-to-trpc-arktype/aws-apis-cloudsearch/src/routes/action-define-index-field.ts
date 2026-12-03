import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateArrayOptionsSchema,
  DateOptionsSchema,
  DoubleArrayOptionsSchema,
  DoubleOptionsSchema,
  DynamicFieldNameSchema,
  IndexFieldTypeSchema,
  IntArrayOptionsSchema,
  IntOptionsSchema,
  LatLonOptionsSchema,
  LiteralArrayOptionsSchema,
  LiteralOptionsSchema,
  TextArrayOptionsSchema,
  TextOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDefineIndexFieldRouter = t.router({
  getActionDefineIndexField: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        IndexField: type({
          IndexFieldName: type(DynamicFieldNameSchema).and(
            type('unknown').describe(
              "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
            ),
          ),
          IndexFieldType: IndexFieldTypeSchema,
          'IntOptions?': IntOptionsSchema,
          'DoubleOptions?': DoubleOptionsSchema,
          'LiteralOptions?': LiteralOptionsSchema,
          'TextOptions?': TextOptionsSchema,
          'DateOptions?': DateOptionsSchema,
          'LatLonOptions?': LatLonOptionsSchema,
          'IntArrayOptions?': IntArrayOptionsSchema,
          'DoubleArrayOptions?': DoubleArrayOptionsSchema,
          'LiteralArrayOptions?': LiteralArrayOptionsSchema,
          'TextArrayOptions?': TextArrayOptionsSchema,
          'DateArrayOptions?': DateArrayOptionsSchema,
        }).describe(
          'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
        ),
        Action: "'DefineIndexField'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineIndexField: t.procedure
    .input(type({ Action: "'DefineIndexField'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
