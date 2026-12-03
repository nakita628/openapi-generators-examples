import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameListSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListApprovalRuleTemplatesInputSchema,
  ListApprovalRuleTemplatesOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListapprovalruletemplatesModel } from './model'

export const xAmzTargetCodecommit20150413Listapprovalruletemplates = new Elysia()
  .model({
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameList: ApprovalRuleTemplateNameListSchema,
    InvalidContinuationTokenException: InvalidContinuationTokenExceptionSchema,
    InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
    ListApprovalRuleTemplatesInput: ListApprovalRuleTemplatesInputSchema,
    ListApprovalRuleTemplatesOutput: ListApprovalRuleTemplatesOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetCodecommit20150413ListapprovalruletemplatesModel.ListApprovalRuleTemplatesQuery,
      headers:
        XAmzTargetCodecommit20150413ListapprovalruletemplatesModel.ListApprovalRuleTemplatesHeaders,
      body: 'ListApprovalRuleTemplatesInput',
      response: {
        200: 'ListApprovalRuleTemplatesOutput',
        480: 'InvalidMaxResultsException',
        481: 'InvalidContinuationTokenException',
      },
      detail: {
        tags: [],
        description:
          'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
        operationId: 'ListApprovalRuleTemplates',
      },
    },
  )
