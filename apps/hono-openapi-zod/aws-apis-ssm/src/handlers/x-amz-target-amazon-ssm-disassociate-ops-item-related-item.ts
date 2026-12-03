import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
  DisassociateOpsItemRelatedItemRequestSchema,
  OpsItemRelatedItemAssociationNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDisassociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
  describeRoute({
    operationId: 'DisassociateOpsItemRelatedItem',
    description:
      'Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a capability of Amazon Web Services Systems Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateOpsItemRelatedItemResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'OpsItemRelatedItemAssociationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(OpsItemRelatedItemAssociationNotFoundExceptionSchema),
          },
        },
      },
      '482': {
        description: 'OpsItemNotFoundException',
        content: { 'application/json': { schema: resolver(OpsItemNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': { schema: resolver(OpsItemInvalidParameterExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AmazonSSM.DisassociateOpsItemRelatedItem'),
    }),
  ),
  validator('json', DisassociateOpsItemRelatedItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
