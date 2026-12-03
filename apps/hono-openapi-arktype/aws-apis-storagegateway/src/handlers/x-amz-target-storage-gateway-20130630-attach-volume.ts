import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  AttachVolumeOutputSchema,
  AttachVolumeInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630AttachVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AttachVolume',
  describeRoute({
    operationId: 'AttachVolume',
    description:
      'Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AttachVolumeOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.AttachVolume'",
    }),
  ),
  validator('json', AttachVolumeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
