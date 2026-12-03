import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnregisterConnectorResponseSchema,
} from '../components'

export const unregisterConnectorHandler = new Hono().post(
  '/unregister-connector',
  describeRoute({
    operationId: 'UnregisterConnector',
    description:
      'Unregisters the custom connector registered in your account that matches the connector label provided in the request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnregisterConnectorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        connectorLabel: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9][\w!@#.-]+/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
        forceDelete: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
