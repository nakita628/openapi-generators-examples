import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateSchema,
  ApprovalRuleTemplateContentSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  ApprovalRuleTemplateDescriptionSchema,
  ApprovalRuleTemplateIdSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  ArnSchema,
  CreateApprovalRuleTemplateInputSchema,
  CreateApprovalRuleTemplateOutputSchema,
  CreationDateSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  InvalidApprovalRuleTemplateDescriptionExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  LastModifiedDateSchema,
  NumberOfRuleTemplatesExceededExceptionSchema,
  RuleContentSha256Schema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413CreateapprovalruletemplateModel } from './model'

export const xAmzTargetCodecommit20150413Createapprovalruletemplate = new Elysia()
  .model({
    ApprovalRuleTemplate: ApprovalRuleTemplateSchema,
    ApprovalRuleTemplateContent: ApprovalRuleTemplateContentSchema,
    ApprovalRuleTemplateContentRequiredException:
      ApprovalRuleTemplateContentRequiredExceptionSchema,
    ApprovalRuleTemplateDescription: ApprovalRuleTemplateDescriptionSchema,
    ApprovalRuleTemplateId: ApprovalRuleTemplateIdSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameAlreadyExistsException:
      ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    Arn: ArnSchema,
    CreateApprovalRuleTemplateInput: CreateApprovalRuleTemplateInputSchema,
    CreateApprovalRuleTemplateOutput: CreateApprovalRuleTemplateOutputSchema,
    CreationDate: CreationDateSchema,
    InvalidApprovalRuleTemplateContentException: InvalidApprovalRuleTemplateContentExceptionSchema,
    InvalidApprovalRuleTemplateDescriptionException:
      InvalidApprovalRuleTemplateDescriptionExceptionSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    NumberOfRuleTemplatesExceededException: NumberOfRuleTemplatesExceededExceptionSchema,
    RuleContentSha256: RuleContentSha256Schema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413CreateapprovalruletemplateModel.CreateApprovalRuleTemplateHeaders,
      body: 'CreateApprovalRuleTemplateInput',
      response: {
        200: 'CreateApprovalRuleTemplateOutput',
        480: 'ApprovalRuleTemplateNameRequiredException',
        481: 'InvalidApprovalRuleTemplateNameException',
        482: 'ApprovalRuleTemplateNameAlreadyExistsException',
        483: 'ApprovalRuleTemplateContentRequiredException',
        484: 'InvalidApprovalRuleTemplateContentException',
        485: 'InvalidApprovalRuleTemplateDescriptionException',
        486: 'NumberOfRuleTemplatesExceededException',
      },
      detail: {
        tags: [],
        description:
          'Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.',
        operationId: 'CreateApprovalRuleTemplate',
      },
    },
  )
