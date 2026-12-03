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
  InvalidApprovalRuleTemplateDescriptionExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  LastModifiedDateSchema,
  RuleContentSha256Schema,
  UpdateApprovalRuleTemplateDescriptionInputSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel } from './model'

export const xAmzTargetCodecommit20150413Updateapprovalruletemplatedescription = new Elysia()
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
    InvalidApprovalRuleTemplateDescriptionException:
      InvalidApprovalRuleTemplateDescriptionExceptionSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    RuleContentSha256: RuleContentSha256Schema,
    UpdateApprovalRuleTemplateDescriptionInput: UpdateApprovalRuleTemplateDescriptionInputSchema,
    UpdateApprovalRuleTemplateDescriptionOutput: UpdateApprovalRuleTemplateDescriptionOutputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel.UpdateApprovalRuleTemplateDescriptionHeaders,
      body: 'UpdateApprovalRuleTemplateDescriptionInput',
      response: {
        200: 'UpdateApprovalRuleTemplateDescriptionOutput',
        480: 'InvalidApprovalRuleTemplateNameException',
        481: 'ApprovalRuleTemplateNameRequiredException',
        482: 'ApprovalRuleTemplateDoesNotExistException',
        483: 'InvalidApprovalRuleTemplateDescriptionException',
      },
      detail: {
        tags: [],
        description: 'Updates the description for a specified approval rule template.',
        operationId: 'UpdateApprovalRuleTemplateDescription',
      },
    },
  )
