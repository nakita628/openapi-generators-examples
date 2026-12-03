import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.StartAssociationsOnce'),
    }),
  ),
  validator('json', StartAssociationsOnceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
