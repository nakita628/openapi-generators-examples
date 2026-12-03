import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAssociation'",
    }),
  ),
  validator('json', DescribeAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
