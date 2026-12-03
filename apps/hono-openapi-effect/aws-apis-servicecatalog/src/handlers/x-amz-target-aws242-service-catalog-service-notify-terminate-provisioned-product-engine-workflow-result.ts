import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
    describeRoute({
      operationId: 'NotifyTerminateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the terminate engine execution. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParametersException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParametersExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
