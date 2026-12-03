import { Elysia, t } from 'elysia'
import {
  ConformancePackNameSchema,
  DeleteConformancePackRequestSchema,
  NoSuchConformancePackExceptionSchema,
  ResourceInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteconformancepackModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteconformancepack = new Elysia()
  .model({
    ConformancePackName: ConformancePackNameSchema,
    DeleteConformancePackRequest: DeleteConformancePackRequestSchema,
    NoSuchConformancePackException: NoSuchConformancePackExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeleteConformancePack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceDeleteconformancepackModel.DeleteConformancePackHeaders,
    body: 'DeleteConformancePackRequest',
    response: {
      200: t.Void(),
      480: 'NoSuchConformancePackException',
      481: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack.</p> <p>Config sets the conformance pack to <code>DELETE_IN_PROGRESS</code> until the deletion is complete. You cannot update a conformance pack while it is in this state.</p>',
      operationId: 'DeleteConformancePack',
    },
  })
