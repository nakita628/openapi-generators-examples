import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListRepositoriesForApprovalRuleTemplateInputSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  RepositoryNameSchema,
  RepositoryNameListSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListrepositoriesforapprovalruletemplateModel } from './model'

export const xAmzTargetCodecommit20150413Listrepositoriesforapprovalruletemplate = new Elysia()
  .model({
    ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    InvalidContinuationTokenException: InvalidContinuationTokenExceptionSchema,
    InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
    ListRepositoriesForApprovalRuleTemplateInput:
      ListRepositoriesForApprovalRuleTemplateInputSchema,
    ListRepositoriesForApprovalRuleTemplateOutput:
      ListRepositoriesForApprovalRuleTemplateOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameList: RepositoryNameListSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetCodecommit20150413ListrepositoriesforapprovalruletemplateModel.ListRepositoriesForApprovalRuleTemplateQuery,
      headers:
        XAmzTargetCodecommit20150413ListrepositoriesforapprovalruletemplateModel.ListRepositoriesForApprovalRuleTemplateHeaders,
      body: 'ListRepositoriesForApprovalRuleTemplateInput',
      response: {
        200: 'ListRepositoriesForApprovalRuleTemplateOutput',
        480: 'ApprovalRuleTemplateNameRequiredException',
        481: 'InvalidApprovalRuleTemplateNameException',
        482: 'ApprovalRuleTemplateDoesNotExistException',
        483: 'InvalidMaxResultsException',
        484: 'InvalidContinuationTokenException',
        485: 'EncryptionIntegrityChecksFailedException',
        486: 'EncryptionKeyAccessDeniedException',
        487: 'EncryptionKeyDisabledException',
        488: 'EncryptionKeyNotFoundException',
        489: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description: 'Lists all repositories associated with the specified approval rule template.',
        operationId: 'ListRepositoriesForApprovalRuleTemplate',
      },
    },
  )
