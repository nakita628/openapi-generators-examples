import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ConnectorProfileNameSchema,
  DescribeConnectorProfilesResponseSchema,
} from '../components'

export const describeConnectorProfilesHandler = new Hono().post(
  '/describe-connector-profiles',
  describeRoute({
    operationId: 'DescribeConnectorProfiles',
    description:
      '<p> Returns a list of <code>connector-profile</code> details matching the provided <code>connector-profile</code> names and <code>connector-types</code>. Both input lists are optional, and you can use them to filter the result. </p> <p>If no names or <code>connector-types</code> are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConnectorProfilesResponseSchema) },
        },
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
    v.partial(
      v.object({
        connectorProfileNames: v.pipe(
          v.pipe(v.array(ConnectorProfileNameSchema), v.minLength(0), v.maxLength(100)),
          v.description(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        ),
        connectorType: v.pipe(
          v.picklist([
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
          ]),
          v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        ),
        connectorLabel: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
          ),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
          v.description(' The pagination token for the next page of data. '),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
