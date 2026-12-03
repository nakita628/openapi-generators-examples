import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceInUseExceptionSchema,
  DeleteConformancePackRequestSchema,
  NoSuchConformancePackExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConformancePack',
  describeRoute({
    operationId: 'DeleteConformancePack',
    description:
      '<p>Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack.</p> <p>Config sets the conformance pack to <code>DELETE_IN_PROGRESS</code> until the deletion is complete. You cannot update a conformance pack while it is in this state.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConformancePackException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConformancePackExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteConformancePack'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteConformancePackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
