import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowDescriptionSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowTargetIdSchema,
  OwnerInformationSchema,
  TargetSchema,
  TargetKeySchema,
  TargetValueSchema,
  TargetValuesSchema,
  TargetsSchema,
  UpdateMaintenanceWindowTargetRequestSchema,
  UpdateMaintenanceWindowTargetResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdatemaintenancewindowtargetModel } from './model'

export const xAmzTargetAmazonssmUpdatemaintenancewindowtarget = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowDescription: MaintenanceWindowDescriptionSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowTargetId: MaintenanceWindowTargetIdSchema,
    OwnerInformation: OwnerInformationSchema,
    Target: TargetSchema,
    TargetKey: TargetKeySchema,
    TargetValue: TargetValueSchema,
    TargetValues: TargetValuesSchema,
    Targets: TargetsSchema,
    UpdateMaintenanceWindowTargetRequest: UpdateMaintenanceWindowTargetRequestSchema,
    UpdateMaintenanceWindowTargetResult: UpdateMaintenanceWindowTargetResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmUpdatemaintenancewindowtargetModel.UpdateMaintenanceWindowTargetHeaders,
    body: 'UpdateMaintenanceWindowTargetRequest',
    response: {
      200: 'UpdateMaintenanceWindowTargetResult',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Modifies the target of an existing maintenance window. You can change the following:</p> <ul> <li> <p>Name</p> </li> <li> <p>Description</p> </li> <li> <p>Owner</p> </li> <li> <p>IDs for an ID target</p> </li> <li> <p>Tags for a Tag target</p> </li> <li> <p>From any supported tag type to another. The three supported tag types are ID target, Tag target, and resource group. For more information, see <a>Target</a>.</p> </li> </ul> <note> <p>If a parameter is null, then the corresponding field isn't modified.</p> </note>",
      operationId: 'UpdateMaintenanceWindowTarget',
    },
  })
