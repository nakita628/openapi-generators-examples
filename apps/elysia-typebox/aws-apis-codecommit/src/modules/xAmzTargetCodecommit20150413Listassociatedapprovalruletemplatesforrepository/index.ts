import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameListSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListassociatedapprovalruletemplatesforrepositoryModel } from './model'

export const xAmzTargetCodecommit20150413Listassociatedapprovalruletemplatesforrepository =
  new Elysia()
    .model({
      ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
      ApprovalRuleTemplateNameList: ApprovalRuleTemplateNameListSchema,
      EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
      EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
      EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
      EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
      EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
      InvalidContinuationTokenException: InvalidContinuationTokenExceptionSchema,
      InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
      InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
      ListAssociatedApprovalRuleTemplatesForRepositoryInput:
        ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema,
      ListAssociatedApprovalRuleTemplatesForRepositoryOutput:
        ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
      RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetCodecommit20150413ListassociatedapprovalruletemplatesforrepositoryModel.ListAssociatedApprovalRuleTemplatesForRepositoryQuery,
        headers:
          XAmzTargetCodecommit20150413ListassociatedapprovalruletemplatesforrepositoryModel.ListAssociatedApprovalRuleTemplatesForRepositoryHeaders,
        body: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput',
        response: {
          200: 'ListAssociatedApprovalRuleTemplatesForRepositoryOutput',
          480: 'RepositoryNameRequiredException',
          481: 'InvalidRepositoryNameException',
          482: 'RepositoryDoesNotExistException',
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
          description:
            'Lists all approval rule templates that are associated with a specified repository.',
          operationId: 'ListAssociatedApprovalRuleTemplatesForRepository',
        },
      },
    )
