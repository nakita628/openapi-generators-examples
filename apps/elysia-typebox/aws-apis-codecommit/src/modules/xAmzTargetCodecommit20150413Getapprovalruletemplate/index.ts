import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateSchema,
  ApprovalRuleTemplateContentSchema,
  ApprovalRuleTemplateDescriptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateIdSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  ArnSchema,
  CreationDateSchema,
  GetApprovalRuleTemplateInputSchema,
  GetApprovalRuleTemplateOutputSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  LastModifiedDateSchema,
  RuleContentSha256Schema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413GetapprovalruletemplateModel } from './model'

export const xAmzTargetCodecommit20150413Getapprovalruletemplate = new Elysia()
  .model({
    ApprovalRuleTemplate: ApprovalRuleTemplateSchema,
    ApprovalRuleTemplateContent: ApprovalRuleTemplateContentSchema,
    ApprovalRuleTemplateDescription: ApprovalRuleTemplateDescriptionSchema,
    ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
    ApprovalRuleTemplateId: ApprovalRuleTemplateIdSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    Arn: ArnSchema,
    CreationDate: CreationDateSchema,
    GetApprovalRuleTemplateInput: GetApprovalRuleTemplateInputSchema,
    GetApprovalRuleTemplateOutput: GetApprovalRuleTemplateOutputSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    RuleContentSha256: RuleContentSha256Schema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodecommit20150413GetapprovalruletemplateModel.GetApprovalRuleTemplateHeaders,
    body: 'GetApprovalRuleTemplateInput',
    response: {
      200: 'GetApprovalRuleTemplateOutput',
      480: 'ApprovalRuleTemplateNameRequiredException',
      481: 'InvalidApprovalRuleTemplateNameException',
      482: 'ApprovalRuleTemplateDoesNotExistException',
    },
    detail: {
      tags: [],
      description: 'Returns information about a specified approval rule template.',
      operationId: 'GetApprovalRuleTemplate',
    },
  })
