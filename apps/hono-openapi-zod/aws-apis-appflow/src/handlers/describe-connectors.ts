import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ConnectorTypeSchema,
  DescribeConnectorsResponseSchema,
} from '../components'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  describeRoute({
    operationId: 'DescribeConnectors',
    description:
      " Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a <code>nextToken</code> object, which can be be passed in to the next call to the <code>DescribeConnectors</code> API operation to retrieve the next page. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConnectorsResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      connectorTypes: z
        .array(ConnectorTypeSchema)
        .min(0)
        .max(100)
        .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'The maximum number of items that should be returned in the result set. The default is 20.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/\S+/)
        .max(2048)
        .meta({ description: ' The pagination token for the next page of data. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
