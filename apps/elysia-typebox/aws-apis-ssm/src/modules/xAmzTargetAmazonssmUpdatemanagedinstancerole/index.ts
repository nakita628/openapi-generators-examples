import { Elysia } from 'elysia'
import {
  IamRoleSchema,
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  ManagedInstanceIdSchema,
  UpdateManagedInstanceRoleRequestSchema,
  UpdateManagedInstanceRoleResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdatemanagedinstanceroleModel } from './model'

export const xAmzTargetAmazonssmUpdatemanagedinstancerole = new Elysia()
  .model({
    IamRole: IamRoleSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
    ManagedInstanceId: ManagedInstanceIdSchema,
    UpdateManagedInstanceRoleRequest: UpdateManagedInstanceRoleRequestSchema,
    UpdateManagedInstanceRoleResult: UpdateManagedInstanceRoleResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUpdatemanagedinstanceroleModel.UpdateManagedInstanceRoleHeaders,
    body: 'UpdateManagedInstanceRoleRequest',
    response: {
      200: 'UpdateManagedInstanceRoleResult',
      480: 'InvalidInstanceId',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see <a>CreateActivation</a>.',
      operationId: 'UpdateManagedInstanceRole',
    },
  })
