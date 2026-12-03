import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  ClientRequestTokenSchema,
  DeleteStorageVirtualMachineRequestSchema,
  DeleteStorageVirtualMachineResponseSchema,
  IncompatibleParameterErrorSchema,
  InternalServerErrorSchema,
  StorageVirtualMachineIdSchema,
  StorageVirtualMachineLifecycleSchema,
  StorageVirtualMachineNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletestoragevirtualmachineModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletestoragevirtualmachine = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DeleteStorageVirtualMachineRequest: DeleteStorageVirtualMachineRequestSchema,
    DeleteStorageVirtualMachineResponse: DeleteStorageVirtualMachineResponseSchema,
    IncompatibleParameterError: IncompatibleParameterErrorSchema,
    InternalServerError: InternalServerErrorSchema,
    StorageVirtualMachineId: StorageVirtualMachineIdSchema,
    StorageVirtualMachineLifecycle: StorageVirtualMachineLifecycleSchema,
    StorageVirtualMachineNotFound: StorageVirtualMachineNotFoundSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssimbaapiserviceV20180301DeletestoragevirtualmachineModel.DeleteStorageVirtualMachineHeaders,
      body: 'DeleteStorageVirtualMachineRequest',
      response: {
        200: 'DeleteStorageVirtualMachineResponse',
        480: 'BadRequest',
        481: 'IncompatibleParameterError',
        482: 'InternalServerError',
        483: 'StorageVirtualMachineNotFound',
      },
      detail: {
        tags: [],
        description:
          'Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail.',
        operationId: 'DeleteStorageVirtualMachine',
      },
    },
  )
