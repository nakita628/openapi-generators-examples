import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateSchema,
  ApprovalRuleTemplateContentSchema,
  ApprovalRuleTemplateDescriptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateIdSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  ArnSchema,
  CreationDateSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  LastModifiedDateSchema,
  RuleContentSha256Schema,
  UpdateApprovalRuleTemplateNameInputSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdateapprovalruletemplatenameModel } from './model'

export const xAmzTargetCodecommit20150413Updateapprovalruletemplatename = new Elysia()
  .model({
    ApprovalRuleTemplate: ApprovalRuleTemplateSchema,
    ApprovalRuleTemplateContent: ApprovalRuleTemplateContentSchema,
    ApprovalRuleTemplateDescription: ApprovalRuleTemplateDescriptionSchema,
    ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
    ApprovalRuleTemplateId: ApprovalRuleTemplateIdSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameAlreadyExistsException:
      ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    Arn: ArnSchema,
    CreationDate: CreationDateSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    RuleContentSha256: RuleContentSha256Schema,
    UpdateApprovalRuleTemplateNameInput: UpdateApprovalRuleTemplateNameInputSchema,
    UpdateApprovalRuleTemplateNameOutput: UpdateApprovalRuleTemplateNameOutputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413UpdateapprovalruletemplatenameModel.UpdateApprovalRuleTemplateNameHeaders,
      body: 'UpdateApprovalRuleTemplateNameInput',
      response: {
        200: 'UpdateApprovalRuleTemplateNameOutput',
        480: 'InvalidApprovalRuleTemplateNameException',
        481: 'ApprovalRuleTemplateNameRequiredException',
        482: 'ApprovalRuleTemplateDoesNotExistException',
        483: 'ApprovalRuleTemplateNameAlreadyExistsException',
      },
      detail: {
        tags: [],
        description: 'Updates the name of a specified approval rule template.',
        operationId: 'UpdateApprovalRuleTemplateName',
      },
    },
  )
