import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddRegionRequestSchema,
  AddRegionResultSchema,
  ClientExceptionSchema,
  DirectoryAlreadyInRegionExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DirectoryVpcSettingsSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RegionLimitExceededExceptionSchema,
  RegionNameSchema,
  ServiceExceptionSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  UnsupportedOperationExceptionSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416AddregionModel } from './model'

export const xAmzTargetDirectoryservice20150416Addregion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddRegionRequest: AddRegionRequestSchema,
    AddRegionResult: AddRegionResultSchema,
    ClientException: ClientExceptionSchema,
    DirectoryAlreadyInRegionException: DirectoryAlreadyInRegionExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DirectoryVpcSettings: DirectoryVpcSettingsSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegionLimitExceededException: RegionLimitExceededExceptionSchema,
    RegionName: RegionNameSchema,
    ServiceException: ServiceExceptionSchema,
    SubnetId: SubnetIdSchema,
    SubnetIds: SubnetIdsSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    VpcId: VpcIdSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.AddRegion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416AddregionModel.AddRegionHeaders,
    body: 'AddRegionRequest',
    response: {
      200: 'AddRegionResult',
      480: 'DirectoryUnavailableException',
      481: 'InvalidParameterException',
      482: 'EntityDoesNotExistException',
      483: 'DirectoryAlreadyInRegionException',
      484: 'UnsupportedOperationException',
      485: 'DirectoryDoesNotExistException',
      486: 'RegionLimitExceededException',
      487: 'AccessDeniedException',
      488: 'ClientException',
      489: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Adds two domain controllers in the specified Region for the specified directory.',
      operationId: 'AddRegion',
    },
  })
