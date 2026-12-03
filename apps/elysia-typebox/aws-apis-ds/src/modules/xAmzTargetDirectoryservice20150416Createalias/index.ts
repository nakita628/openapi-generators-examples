import { Elysia } from 'elysia'
import {
  AliasNameSchema,
  ClientExceptionSchema,
  CreateAliasRequestSchema,
  CreateAliasResultSchema,
  DirectoryIdSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatealiasModel } from './model'

export const xAmzTargetDirectoryservice20150416Createalias = new Elysia()
  .model({
    AliasName: AliasNameSchema,
    ClientException: ClientExceptionSchema,
    CreateAliasRequest: CreateAliasRequestSchema,
    CreateAliasResult: CreateAliasResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.CreateAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416CreatealiasModel.CreateAliasHeaders,
    body: 'CreateAliasRequest',
    response: {
      200: 'CreateAliasResult',
      480: 'EntityAlreadyExistsException',
      481: 'EntityDoesNotExistException',
      482: 'InvalidParameterException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>.</p> <important> <p>After an alias has been created, it cannot be deleted or reused, so this operation should only be used when absolutely necessary.</p> </important>',
      operationId: 'CreateAlias',
    },
  })
