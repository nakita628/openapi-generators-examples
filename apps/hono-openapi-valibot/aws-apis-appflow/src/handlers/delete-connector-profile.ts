import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteConnectorProfileResponseSchema,
} from '../components'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
  describeRoute({
    operationId: 'DeleteConnectorProfile',
    description: ' Enables you to delete an existing connector profile. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConnectorProfileResponseSchema) } },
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      ),
      forceDelete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
