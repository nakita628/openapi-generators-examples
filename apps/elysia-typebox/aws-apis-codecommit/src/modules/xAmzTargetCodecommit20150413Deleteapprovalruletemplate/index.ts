import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateIdSchema,
  ApprovalRuleTemplateInUseExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  DeleteApprovalRuleTemplateInputSchema,
  DeleteApprovalRuleTemplateOutputSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DeleteapprovalruletemplateModel } from './model'

export const xAmzTargetCodecommit20150413Deleteapprovalruletemplate = new Elysia()
  .model({
    ApprovalRuleTemplateId: ApprovalRuleTemplateIdSchema,
    ApprovalRuleTemplateInUseException: ApprovalRuleTemplateInUseExceptionSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    DeleteApprovalRuleTemplateInput: DeleteApprovalRuleTemplateInputSchema,
    DeleteApprovalRuleTemplateOutput: DeleteApprovalRuleTemplateOutputSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413DeleteapprovalruletemplateModel.DeleteApprovalRuleTemplateHeaders,
      body: 'DeleteApprovalRuleTemplateInput',
      response: {
        200: 'DeleteApprovalRuleTemplateOutput',
        480: 'ApprovalRuleTemplateNameRequiredException',
        481: 'InvalidApprovalRuleTemplateNameException',
        482: 'ApprovalRuleTemplateInUseException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.',
        operationId: 'DeleteApprovalRuleTemplate',
      },
    },
  )
