import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  UpdateManagedInstanceRoleResultSchema,
  UpdateManagedInstanceRoleRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateManagedInstanceRoleHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
  describeRoute({
    operationId: 'UpdateManagedInstanceRole',
    description:
      'Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see <a>CreateActivation</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateManagedInstanceRoleResultSchema) },
        },
      },
      '480': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.UpdateManagedInstanceRole'),
    }),
  ),
  validator('json', UpdateManagedInstanceRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
