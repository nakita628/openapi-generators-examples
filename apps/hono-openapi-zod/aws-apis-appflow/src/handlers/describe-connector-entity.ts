import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  DescribeConnectorEntityResponseSchema,
} from '../components'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
  describeRoute({
    operationId: 'DescribeConnectorEntity',
    description:
      ' Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConnectorEntityResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': { schema: resolver(ConnectorAuthenticationExceptionSchema) },
        },
      },
      '483': {
        description: 'ConnectorServerException',
        content: { 'application/json': { schema: resolver(ConnectorServerExceptionSchema) } },
      },
      '484': {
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
      connectorEntityName: z
        .string()
        .regex(/\S+/)
        .max(1024)
        .meta({ description: ' The entity name for that connector. ' }),
      connectorType: z
        .enum([
          'Salesforce',
          'Singular',
          'Slack',
          'Redshift',
          'S3',
          'Marketo',
          'Googleanalytics',
          'Zendesk',
          'Servicenow',
          'Datadog',
          'Trendmicro',
          'Snowflake',
          'Dynatrace',
          'Infornexus',
          'Amplitude',
          'Veeva',
          'EventBridge',
          'LookoutMetrics',
          'Upsolver',
          'Honeycode',
          'CustomerProfiles',
          'SAPOData',
          'CustomConnector',
          'Pardot',
        ])
        .meta({
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        })
        .exactOptional(),
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        })
        .exactOptional(),
      apiVersion: z
        .string()
        .regex(/\S+/)
        .max(256)
        .meta({ description: "The version of the API that's used by the connector." })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
