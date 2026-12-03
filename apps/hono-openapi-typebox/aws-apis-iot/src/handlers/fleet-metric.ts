import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  VersionConflictExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  InvalidQueryExceptionSchema,
  CreateFleetMetricResponseSchema,
  AggregationTypeNameSchema,
  AggregationTypeValuesSchema,
  InvalidAggregationExceptionSchema,
  IndexNotReadyExceptionSchema,
  DescribeFleetMetricResponseSchema,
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

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    describeRoute({
      operationId: 'DescribeFleetMetric',
      description:
        '<p>Gets information about the specified fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeFleetMetric</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeFleetMetricResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fleet-metric/:metricName',
    describeRoute({
      operationId: 'CreateFleetMetric',
      description:
        '<p>Creates a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateFleetMetric</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateFleetMetricResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidQueryException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidQueryExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidAggregationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAggregationExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'IndexNotReadyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndexNotReadyExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
          queryString: Type.String({ minLength: 1, description: 'The search query string.' }),
          aggregationType: Type.Object(
            {
              name: Type.Optional(
                Type.Intersect([
                  AggregationTypeNameSchema,
                  Type.Any({ description: 'The name of the aggregation type.' }),
                ]),
              ),
              values: Type.Optional(
                Type.Intersect([
                  AggregationTypeValuesSchema,
                  Type.Any({ description: 'A list of the values of aggregation types.' }),
                ]),
              ),
            },
            { description: 'The type of aggregation queries.' },
          ),
          period: Type.Integer({
            minimum: 60,
            maximum: 86400,
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          }),
          aggregationField: Type.String({ minLength: 1, description: 'The field to aggregate.' }),
          description: Type.Optional(
            Type.String({
              pattern: '[\\p{Graph}\\x20]*',
              maxLength: 1024,
              description: 'The fleet metric description.',
            }),
          ),
          queryVersion: Type.Optional(Type.String({ description: 'The query version.' })),
          indexName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9:_-]+',
              minLength: 1,
              maxLength: 128,
              description: 'The name of the index to search.',
            }),
          ),
          unit: Type.Optional(
            Type.Union(
              [
                Type.Literal('Seconds'),
                Type.Literal('Microseconds'),
                Type.Literal('Milliseconds'),
                Type.Literal('Bytes'),
                Type.Literal('Kilobytes'),
                Type.Literal('Megabytes'),
                Type.Literal('Gigabytes'),
                Type.Literal('Terabytes'),
                Type.Literal('Bits'),
                Type.Literal('Kilobits'),
                Type.Literal('Megabits'),
                Type.Literal('Gigabits'),
                Type.Literal('Terabits'),
                Type.Literal('Percent'),
                Type.Literal('Count'),
                Type.Literal('Bytes/Second'),
                Type.Literal('Kilobytes/Second'),
                Type.Literal('Megabytes/Second'),
                Type.Literal('Gigabytes/Second'),
                Type.Literal('Terabytes/Second'),
                Type.Literal('Bits/Second'),
                Type.Literal('Kilobits/Second'),
                Type.Literal('Megabits/Second'),
                Type.Literal('Gigabits/Second'),
                Type.Literal('Terabits/Second'),
                Type.Literal('Count/Second'),
                Type.Literal('None'),
              ],
              {
                description:
                  'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
              },
            ),
          ),
          tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'Metadata, which can be used to manage the fleet metric.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fleet-metric/:metricName',
    describeRoute({
      operationId: 'DeleteFleetMetric',
      description:
        '<p>Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteFleetMetric</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'VersionConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VersionConflictExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expectedVersion: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fleet-metric/:metricName',
    describeRoute({
      operationId: 'UpdateFleetMetric',
      description:
        '<p>Updates the data for a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateFleetMetric</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidQueryException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidQueryExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidAggregationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAggregationExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'VersionConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VersionConflictExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'IndexNotReadyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndexNotReadyExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
          queryString: Type.Optional(
            Type.String({ minLength: 1, description: 'The search query string.' }),
          ),
          aggregationType: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.Intersect([
                    AggregationTypeNameSchema,
                    Type.Any({ description: 'The name of the aggregation type.' }),
                  ]),
                ),
                values: Type.Optional(
                  Type.Intersect([
                    AggregationTypeValuesSchema,
                    Type.Any({ description: 'A list of the values of aggregation types.' }),
                  ]),
                ),
              },
              { description: 'The type of aggregation queries.' },
            ),
          ),
          period: Type.Optional(
            Type.Integer({
              minimum: 60,
              maximum: 86400,
              description:
                'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
            }),
          ),
          aggregationField: Type.Optional(
            Type.String({ minLength: 1, description: 'The field to aggregate.' }),
          ),
          description: Type.Optional(
            Type.String({
              pattern: '[\\p{Graph}\\x20]*',
              maxLength: 1024,
              description: 'The description of the fleet metric.',
            }),
          ),
          queryVersion: Type.Optional(Type.String({ description: 'The version of the query.' })),
          indexName: Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the index to search.',
          }),
          unit: Type.Optional(
            Type.Union(
              [
                Type.Literal('Seconds'),
                Type.Literal('Microseconds'),
                Type.Literal('Milliseconds'),
                Type.Literal('Bytes'),
                Type.Literal('Kilobytes'),
                Type.Literal('Megabytes'),
                Type.Literal('Gigabytes'),
                Type.Literal('Terabytes'),
                Type.Literal('Bits'),
                Type.Literal('Kilobits'),
                Type.Literal('Megabits'),
                Type.Literal('Gigabits'),
                Type.Literal('Terabits'),
                Type.Literal('Percent'),
                Type.Literal('Count'),
                Type.Literal('Bytes/Second'),
                Type.Literal('Kilobytes/Second'),
                Type.Literal('Megabytes/Second'),
                Type.Literal('Gigabytes/Second'),
                Type.Literal('Terabytes/Second'),
                Type.Literal('Bits/Second'),
                Type.Literal('Kilobits/Second'),
                Type.Literal('Megabits/Second'),
                Type.Literal('Gigabits/Second'),
                Type.Literal('Terabits/Second'),
                Type.Literal('Count/Second'),
                Type.Literal('None'),
              ],
              {
                description:
                  'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
              },
            ),
          ),
          expectedVersion: Type.Optional(
            Type.Integer({
              description: 'The expected version of the fleet metric record in the registry.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
