import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateConnectorProfileResponseSchema,
  ConnectorProfilePropertiesSchema,
  ConnectorProfileCredentialsSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const createConnectorProfileHandler = new Hono().post(
  '/create-connector-profile',
  describeRoute({
    operationId: 'CreateConnectorProfile',
    description:
      ' Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateConnectorProfileResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorAuthenticationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        connectorProfileName: Type.String({
          pattern: '[\\w/!@#+=.-]+',
          maxLength: 256,
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
        }),
        kmsArn: Type.Optional(
          Type.String({
            pattern: 'arn:aws:kms:.*:[0-9]+:.*',
            minLength: 20,
            maxLength: 2048,
            description:
              " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
          }),
        ),
        connectorType: Type.Union(
          [
            Type.Literal('Salesforce'),
            Type.Literal('Singular'),
            Type.Literal('Slack'),
            Type.Literal('Redshift'),
            Type.Literal('S3'),
            Type.Literal('Marketo'),
            Type.Literal('Googleanalytics'),
            Type.Literal('Zendesk'),
            Type.Literal('Servicenow'),
            Type.Literal('Datadog'),
            Type.Literal('Trendmicro'),
            Type.Literal('Snowflake'),
            Type.Literal('Dynatrace'),
            Type.Literal('Infornexus'),
            Type.Literal('Amplitude'),
            Type.Literal('Veeva'),
            Type.Literal('EventBridge'),
            Type.Literal('LookoutMetrics'),
            Type.Literal('Upsolver'),
            Type.Literal('Honeycode'),
            Type.Literal('CustomerProfiles'),
            Type.Literal('SAPOData'),
            Type.Literal('CustomConnector'),
            Type.Literal('Pardot'),
          ],
          { description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' },
        ),
        connectorLabel: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9][\\w!@#.-]+',
            maxLength: 256,
            description:
              'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          }),
        ),
        connectionMode: Type.Union([Type.Literal('Public'), Type.Literal('Private')], {
          description:
            ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
        }),
        connectorProfileConfig: Type.Object(
          {
            connectorProfileProperties: Type.Optional(
              Type.Intersect([
                ConnectorProfilePropertiesSchema,
                Type.Any({
                  description: ' The connector-specific properties of the profile configuration. ',
                }),
              ]),
            ),
            connectorProfileCredentials: Type.Optional(
              Type.Intersect([
                ConnectorProfileCredentialsSchema,
                Type.Any({
                  description: ' The connector-specific credentials required by each connector. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Defines the connector-specific configuration and credentials for the connector profile. ',
          },
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '[ -~]+',
            minLength: 1,
            maxLength: 256,
            description:
              "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
