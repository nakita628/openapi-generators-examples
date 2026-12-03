import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationSchema,
  CreateAccessPreviewResponseSchema,
  CriterionSchema,
  GetAccessPreviewResponseSchema,
  ListAccessPreviewFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessPreviewRouter = t.router({
  putAccessPreview: t.procedure
    .input(
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          ),
        configurations: type({ '[string]': ConfigurationSchema }).describe(
          'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
        ),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .output(CreateAccessPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessPreviewAccessPreviewIdAnalyzerArn: t.procedure
    .input(
      type({
        accessPreviewId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      }),
    )
    .output(GetAccessPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessPreviewAccessPreviewId: t.procedure
    .input(
      type({
        accessPreviewId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        'maxResults?': 'string',
        'nextToken?': 'string',
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          ),
        'filter?': type({ '[string]': CriterionSchema }).describe(
          'Criteria to filter the returned findings.',
        ),
      }),
    )
    .output(ListAccessPreviewFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
