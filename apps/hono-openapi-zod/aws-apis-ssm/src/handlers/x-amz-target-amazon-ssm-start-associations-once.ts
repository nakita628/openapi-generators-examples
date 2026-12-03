import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociationDoesNotExistSchema,
  StartAssociationsOnceResultSchema,
  StartAssociationsOnceRequestSchema,
  InvalidAssociationSchema,
} from '../components'

export const xAmzTargetAmazonSsmStartAssociationsOnceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
  describeRoute({
    operationId: 'StartAssociationsOnce',
    description:
      'Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartAssociationsOnceResultSchema) } },
      },
      '480': {
        description: 'InvalidAssociation',
        content: { 'application/json': { schema: resolver(InvalidAssociationSchema) } },
      },
      '481': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.StartAssociationsOnce'),
    }),
  ),
  validator('json', StartAssociationsOnceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
