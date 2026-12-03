import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  DeleteNamespaceResponseSchema,
  DeleteNamespaceRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
  describeRoute({
    deprecated: true,
    operationId: 'DeleteNamespace',
    description:
      'Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteNamespaceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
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
        'x-amz-target': Schema.Literal('IotThingsGraphFrontEndService.DeleteNamespace'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
