import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CriterionSchema,
  FindingIdSchema,
  GetFindingResponseSchema,
  ListFindingsResponseSchema,
  OrderBySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const findingRouter = t.router({
  getFindingIdAnalyzerArn: t.procedure
    .input(
      type({
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        id: 'string',
      }),
    )
    .output(GetFindingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFinding: t.procedure
    .input(
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          ),
        status: type("'ACTIVE' | 'ARCHIVED'").describe(
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        ),
        'ids?': type(FindingIdSchema).array().describe('The IDs of the findings to update.'),
        'resourceArn?': type('string')
          .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .describe('The ARN of the resource identified in the finding.'),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinding: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          ),
        'filter?': type({ '[string]': CriterionSchema }).describe(
          'A filter to match for the findings to return.',
        ),
        'sort?': type({
          'attributeName?': type(StringSchema).and(
            type('unknown').describe('The name of the attribute to sort on.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe('The sort order, ascending or descending.'),
          ),
        }).describe('The criteria used to sort.'),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
