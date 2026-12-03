import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  ListRepositorySyncDefinitionsInputSchema,
  ListRepositorySyncDefinitionsOutputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  RepositorySyncDefinitionSchema,
  RepositorySyncDefinitionListSchema,
  StringSchema,
  SyncTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListrepositorysyncdefinitionsModel } from './model'

export const xAmzTargetAwsproton20200720Listrepositorysyncdefinitions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListRepositorySyncDefinitionsInput: ListRepositorySyncDefinitionsInputSchema,
    ListRepositorySyncDefinitionsOutput: ListRepositorySyncDefinitionsOutputSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    RepositorySyncDefinition: RepositorySyncDefinitionSchema,
    RepositorySyncDefinitionList: RepositorySyncDefinitionListSchema,
    String: StringSchema,
    SyncType: SyncTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListrepositorysyncdefinitionsModel.ListRepositorySyncDefinitionsQuery,
      headers:
        XAmzTargetAwsproton20200720ListrepositorysyncdefinitionsModel.ListRepositorySyncDefinitionsHeaders,
      body: 'ListRepositorySyncDefinitionsInput',
      response: {
        200: 'ListRepositorySyncDefinitionsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List repository sync definitions with detail data.',
        operationId: 'ListRepositorySyncDefinitions',
      },
    },
  )
