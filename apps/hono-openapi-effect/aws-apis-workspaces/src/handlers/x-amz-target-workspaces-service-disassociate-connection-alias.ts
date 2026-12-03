import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  DisassociateConnectionAliasResultSchema,
  DisassociateConnectionAliasRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDisassociateConnectionAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
  describeRoute({
    operationId: 'DisassociateConnectionAlias',
    description:
      '<p>Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateConnectionAliasResultSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValuesExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('WorkspacesService.DisassociateConnectionAlias'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisassociateConnectionAliasRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
