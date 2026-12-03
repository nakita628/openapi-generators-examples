import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidDocumentSchema,
  AssociationDoesNotExistSchema,
  DescribeAssociationResultSchema,
  DescribeAssociationRequestSchema,
  InvalidAssociationVersionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
  describeRoute({
    operationId: 'DescribeAssociation',
    description:
      'Describes the association for the specified target or managed node. If you created the association by using the <code>Targets</code> parameter, then you must retrieve the association by using the association ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAssociationResultSchema) } },
      },
      '480': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidAssociationVersion',
        content: { 'application/json': { schema: resolver(InvalidAssociationVersionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '484': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DescribeAssociation'),
    }),
  ),
  validator('json', DescribeAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
