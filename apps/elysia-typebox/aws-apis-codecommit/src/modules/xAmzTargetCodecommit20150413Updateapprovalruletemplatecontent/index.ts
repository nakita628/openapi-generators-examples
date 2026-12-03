import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateSchema,
  ApprovalRuleTemplateContentSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  ApprovalRuleTemplateDescriptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateIdSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  ArnSchema,
  CreationDateSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  InvalidRuleContentSha256ExceptionSchema,
  LastModifiedDateSchema,
  RuleContentSha256Schema,
  UpdateApprovalRuleTemplateContentInputSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdateapprovalruletemplatecontentModel } from './model'

export const xAmzTargetCodecommit20150413Updateapprovalruletemplatecontent = new Elysia()
  .model({
    ApprovalRuleTemplate: ApprovalRuleTemplateSchema,
    ApprovalRuleTemplateContent: ApprovalRuleTemplateContentSchema,
    ApprovalRuleTemplateContentRequiredException:
      ApprovalRuleTemplateContentRequiredExceptionSchema,
    ApprovalRuleTemplateDescription: ApprovalRuleTemplateDescriptionSchema,
    ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
    ApprovalRuleTemplateId: ApprovalRuleTemplateIdSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    Arn: ArnSchema,
    CreationDate: CreationDateSchema,
    InvalidApprovalRuleTemplateContentException: InvalidApprovalRuleTemplateContentExceptionSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    InvalidRuleContentSha256Exception: InvalidRuleContentSha256ExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    RuleContentSha256: RuleContentSha256Schema,
    UpdateApprovalRuleTemplateContentInput: UpdateApprovalRuleTemplateContentInputSchema,
    UpdateApprovalRuleTemplateContentOutput: UpdateApprovalRuleTemplateContentOutputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413UpdateapprovalruletemplatecontentModel.UpdateApprovalRuleTemplateContentHeaders,
      body: 'UpdateApprovalRuleTemplateContentInput',
      response: {
        200: 'UpdateApprovalRuleTemplateContentOutput',
        480: 'InvalidApprovalRuleTemplateNameException',
        481: 'ApprovalRuleTemplateNameRequiredException',
        482: 'ApprovalRuleTemplateDoesNotExistException',
        483: 'InvalidApprovalRuleTemplateContentException',
        484: 'InvalidRuleContentSha256Exception',
        485: 'ApprovalRuleTemplateContentRequiredException',
      },
      detail: {
        tags: [],
        description:
          'Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.',
        operationId: 'UpdateApprovalRuleTemplateContent',
      },
    },
  )
