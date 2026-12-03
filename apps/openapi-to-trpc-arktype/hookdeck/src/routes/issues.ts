import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttemptErrorCodesSchema,
  IssueCountSchema,
  IssueSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  getIssues: t.procedure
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
          .describe('Filter by Issue IDs'),
        'issue_trigger_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Issue trigger ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Issue trigger ID'),
            ).array(),
          )
          .describe('Filter by Issue trigger IDs'),
        'type?': type(type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'))
          .or(
            type(
              type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
            ).array(),
          )
          .describe('Filter by Issue types'),
        'status?': type(
          type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
        )
          .or(
            type(
              type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
            ).array(),
          )
          .describe('Filter by Issue statuses'),
        'merged_with?': type(type('string').describe('Issue ID'))
          .or(type(type('string').describe('Issue ID')).array())
          .describe('Filter by Merged Issue IDs'),
        'aggregation_keys?': type({
          'webhook_id?': 'string | string[]',
          'response_status?': type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).or(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ),
          'error_code?': type(AttemptErrorCodesSchema).or(type(AttemptErrorCodesSchema).array()),
          '+': 'reject',
        }).describe('Filter by aggregation keys'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by created dates'),
        'first_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by first seen dates'),
        'last_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last seen dates'),
        'dismissed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by dismissed dates'),
        'order_by?': type(
          "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
        )
          .or(
            type(
              type(
                "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
              ).array(),
            ).and(type('unknown[] == 2')),
          )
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
    .output(IssueWithDataPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesCount: t.procedure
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
          .describe('Filter by Issue IDs'),
        'issue_trigger_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Issue trigger ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Issue trigger ID'),
            ).array(),
          )
          .describe('Filter by Issue trigger IDs'),
        'type?': type(type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'))
          .or(
            type(
              type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
            ).array(),
          )
          .describe('Filter by Issue types'),
        'status?': type(
          type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
        )
          .or(
            type(
              type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
            ).array(),
          )
          .describe('Filter by Issue statuses'),
        'merged_with?': type(type('string').describe('Issue ID'))
          .or(type(type('string').describe('Issue ID')).array())
          .describe('Filter by Merged Issue IDs'),
        'aggregation_keys?': type({
          'webhook_id?': 'string | string[]',
          'response_status?': type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).or(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ),
          'error_code?': type(AttemptErrorCodesSchema).or(type(AttemptErrorCodesSchema).array()),
          '+': 'reject',
        }).describe('Filter by aggregation keys'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by created dates'),
        'first_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by first seen dates'),
        'last_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last seen dates'),
        'dismissed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by dismissed dates'),
        'order_by?': type(
          "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
        )
          .or(
            type(
              type(
                "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
              ).array(),
            ).and(type('unknown[] == 2')),
          )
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
    .output(IssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesId: t.procedure
    .input(type({ id: type('string').describe('Issue ID') }))
    .output(IssueWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssuesId: t.procedure
    .input(
      type({
        id: type('string').describe('Issue ID'),
        status: type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('New status'),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssuesId: t.procedure
    .input(type({ id: type('string').describe('Issue ID') }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
