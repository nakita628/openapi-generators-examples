import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
