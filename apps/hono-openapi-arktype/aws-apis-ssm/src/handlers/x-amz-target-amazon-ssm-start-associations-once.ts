import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.StartAssociationsOnce'",
    }),
  ),
  validator('json', StartAssociationsOnceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
