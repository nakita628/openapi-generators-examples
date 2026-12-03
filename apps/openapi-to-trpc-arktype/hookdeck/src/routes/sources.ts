import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(
      type({
        'id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by source IDs'),
        'name?': type(
          type(
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
          ).or(OperatorsSchema),
        )
          .or(
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).array(),
          )
          .describe('The source name'),
        'disabled?': type('boolean').describe('Include disabled resources in the response'),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the source was disabled'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(SourcePaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSources: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesId: t.procedure
    .input(type({ 'include?': "'verification.configs'", id: type('string').describe('Source ID') }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesId: t.procedure
    .input(
      type({
        id: type('string').describe('Source ID'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ id: type('string').describe('ID of the source'), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdDisable: t.procedure
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdArchive: t.procedure
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdEnable: t.procedure
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdUnarchive: t.procedure
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
