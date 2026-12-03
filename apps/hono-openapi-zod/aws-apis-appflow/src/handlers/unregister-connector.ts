import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(UnregisterConnectorResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      connectorLabel: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
      forceDelete: z
        .boolean()
        .meta({
          description:
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
