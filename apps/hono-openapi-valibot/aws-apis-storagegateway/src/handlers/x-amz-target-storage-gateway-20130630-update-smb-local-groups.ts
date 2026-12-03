import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateSMBLocalGroupsOutputSchema,
  UpdateSMBLocalGroupsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateSmbLocalGroupsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
  describeRoute({
    operationId: 'UpdateSMBLocalGroups',
    description:
      'Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSMBLocalGroupsOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateSMBLocalGroups'),
    }),
  ),
  validator('json', UpdateSMBLocalGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
