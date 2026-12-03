import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidInstanceIdSchema,
  InvalidDocumentSchema,
  AssociationDoesNotExistSchema,
  UpdateAssociationStatusResultSchema,
  UpdateAssociationStatusRequestSchema,
  StatusUnchangedSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateAssociationStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
  describeRoute({
    operationId: 'UpdateAssociationStatus',
    description:
      '<p>Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node.</p> <p> <code>UpdateAssociationStatus</code> is primarily used by the Amazon Web Services Systems Manager Agent (SSM Agent) to report status updates about your associations and is only used for associations created with the <code>InstanceId</code> legacy parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAssociationStatusResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '482': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '483': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
      '484': {
        description: 'StatusUnchanged',
        content: { 'application/json': { schema: resolver(StatusUnchangedSchema) } },
      },
      '485': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.UpdateAssociationStatus'),
    }),
  ),
  validator('json', UpdateAssociationStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
