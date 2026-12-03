import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateConnectionAliasResultSchema,
  AssociateConnectionAliasRequestSchema,
  ResourceAssociatedExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceAssociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
  describeRoute({
    operationId: 'AssociateConnectionAlias',
    description:
      '<p>Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateConnectionAliasResultSchema) } },
      },
      '480': {
        description: 'ResourceAssociatedException',
        content: { 'application/json': { schema: resolver(ResourceAssociatedExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '485': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.AssociateConnectionAlias'),
    }),
  ),
  validator('json', AssociateConnectionAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
