import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DesiredNumberOfDomainControllersSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DomainControllerLimitExceededExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UpdateNumberOfDomainControllersRequestSchema,
  UpdateNumberOfDomainControllersResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdatenumberofdomaincontrollersModel } from './model'

export const xAmzTargetDirectoryservice20150416Updatenumberofdomaincontrollers = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DesiredNumberOfDomainControllers: DesiredNumberOfDomainControllersSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DomainControllerLimitExceededException: DomainControllerLimitExceededExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UpdateNumberOfDomainControllersRequest: UpdateNumberOfDomainControllersRequestSchema,
    UpdateNumberOfDomainControllersResult: UpdateNumberOfDomainControllersResultSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416UpdatenumberofdomaincontrollersModel.UpdateNumberOfDomainControllersHeaders,
      body: 'UpdateNumberOfDomainControllersRequest',
      response: {
        200: 'UpdateNumberOfDomainControllersResult',
        480: 'EntityDoesNotExistException',
        481: 'DirectoryUnavailableException',
        482: 'DomainControllerLimitExceededException',
        483: 'InvalidParameterException',
        484: 'UnsupportedOperationException',
        485: 'ClientException',
        486: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.',
        operationId: 'UpdateNumberOfDomainControllers',
      },
    },
  )
