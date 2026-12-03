import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidInstanceIdSchema,
  InvalidDocumentSchema,
  DeleteAssociationResultSchema,
  DeleteAssociationRequestSchema,
  AssociationDoesNotExistSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
  describeRoute({
    operationId: 'DeleteAssociation',
    description:
      "<p>Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the <code>Targets</code> parameter, then you must delete the association by using the association ID.</p> <p>When you disassociate a document from a managed node, it doesn't change the configuration of the node. To change the configuration state of a managed node after you disassociate a document, you must create a new document with the desired configuration and associate it with the node.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteAssociationResultSchema) } },
      },
      '480': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '483': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '484': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeleteAssociation'),
    }),
  ),
  validator('json', DeleteAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
