import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DisassociateOpsItemRelatedItem'",
    }),
  ),
  validator('json', DisassociateOpsItemRelatedItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
