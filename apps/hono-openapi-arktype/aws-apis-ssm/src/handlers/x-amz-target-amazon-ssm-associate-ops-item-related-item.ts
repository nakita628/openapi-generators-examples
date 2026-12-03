import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  AssociateOpsItemRelatedItemResponseSchema,
  AssociateOpsItemRelatedItemRequestSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemRelatedItemAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmAssociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
  describeRoute({
    operationId: 'AssociateOpsItemRelatedItem',
    description:
      'Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are capabilities of Amazon Web Services Systems Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateOpsItemRelatedItemResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: { 'application/json': { schema: resolver(OpsItemNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OpsItemLimitExceededException',
        content: { 'application/json': { schema: resolver(OpsItemLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': { schema: resolver(OpsItemInvalidParameterExceptionSchema) },
        },
      },
      '484': {
        description: 'OpsItemRelatedItemAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(OpsItemRelatedItemAlreadyExistsExceptionSchema) },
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
      'x-amz-target': "'AmazonSSM.AssociateOpsItemRelatedItem'",
    }),
  ),
  validator('json', AssociateOpsItemRelatedItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
