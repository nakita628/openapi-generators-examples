import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.UpdateSMBLocalGroups'",
    }),
  ),
  validator('json', UpdateSMBLocalGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
