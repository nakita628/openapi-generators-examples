import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringEmpty256Schema,
  ConfigurationListSchema,
  MonitoringConfigurationSchema,
  ContainerProviderTypeSchema,
  ClusterIdSchema,
  ContainerInfoSchema,
  JobRunStateSchema,
  EndpointTypeSchema,
  EndpointStateSchema,
  VirtualClusterStateSchema,
  SparkSubmitJobDriverSchema,
  SparkSqlJobDriverSchema,
  String1024Schema,
  JavaIntegerSchema,
} from '../components'

export const virtualclustersHandler = new Hono()
  .get(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    tbValidator(
      'param',
      Type.Object({
        jobRunId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    tbValidator(
      'param',
      Type.Object({
        jobRunId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        types: Type.Optional(Type.Array(EndpointTypeSchema, { maxItems: 10 })),
        states: Type.Optional(Type.Array(EndpointStateSchema, { maxItems: 10 })),
        maxResults: Type.Optional(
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
        nextToken: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/endpoints',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '[\\.\\-_/#A-Za-z0-9]+',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the managed endpoint.',
        }),
        type: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The type of the managed endpoint.',
        }),
        releaseLabel: Type.String({
          pattern: '[\\.\\-_/A-Za-z0-9]+',
          minLength: 1,
          maxLength: 64,
          description: 'The Amazon EMR release version.',
        }),
        executionRoleArn: Type.String({
          pattern:
            '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
          minLength: 20,
          maxLength: 2048,
          description: 'The ARN of the execution role.',
        }),
        certificateArn: Type.Optional(
          Type.String({
            pattern: '^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate/.+$',
            minLength: 44,
            maxLength: 2048,
            description:
              'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
          }),
        ),
        configurationOverrides: Type.Optional(
          Type.Object(
            {
              applicationConfiguration: Type.Optional(
                Type.Intersect([
                  ConfigurationListSchema,
                  Type.Any({
                    description: 'The configurations for the application running by the job run. ',
                  }),
                ]),
              ),
              monitoringConfiguration: Type.Optional(
                Type.Intersect([
                  MonitoringConfigurationSchema,
                  Type.Any({ description: 'The configurations for monitoring.' }),
                ]),
              ),
            },
            {
              description:
                'A configuration specification to be used to override existing configurations.',
            },
          ),
        ),
        clientToken: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The client idempotency token for this create call.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringEmpty256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags of the managed endpoint. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters',
    tbValidator(
      'query',
      Type.Object({
        containerProviderId: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
        ),
        containerProviderType: Type.Optional(Type.Literal('EKS')),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        states: Type.Optional(Type.Array(VirtualClusterStateSchema, { maxItems: 10 })),
        maxResults: Type.Optional(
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
        nextToken: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '[\\.\\-_/#A-Za-z0-9]+',
          minLength: 1,
          maxLength: 64,
          description: 'The specified name of the virtual cluster.',
        }),
        containerProvider: Type.Object(
          {
            type: Type.Optional(
              Type.Intersect([
                ContainerProviderTypeSchema,
                Type.Any({
                  description:
                    'The type of the container provider. Amazon EKS is the only supported type as of now.',
                }),
              ]),
            ),
            id: Type.Optional(
              Type.Intersect([
                ClusterIdSchema,
                Type.Any({ description: 'The ID of the container cluster.' }),
              ]),
            ),
            info: Type.Optional(
              Type.Intersect([
                ContainerInfoSchema,
                Type.Any({ description: 'The information about the container cluster.' }),
              ]),
            ),
          },
          { description: 'The information about the container provider.' },
        ),
        clientToken: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The client token of the virtual cluster.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringEmpty256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags assigned to the virtual cluster.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        endpointId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        endpointId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/jobruns',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(
          Type.String({ pattern: '[\\.\\-_/#A-Za-z0-9]+', minLength: 1, maxLength: 64 }),
        ),
        states: Type.Optional(Type.Array(JobRunStateSchema, { maxItems: 10 })),
        maxResults: Type.Optional(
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
        nextToken: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/jobruns',
    tbValidator(
      'param',
      Type.Object({
        virtualClusterId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '[\\.\\-_/#A-Za-z0-9]+',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the job run.',
          }),
        ),
        clientToken: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The client idempotency token of the job run request. ',
        }),
        executionRoleArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
            minLength: 20,
            maxLength: 2048,
            description: 'The execution role ARN for the job run.',
          }),
        ),
        releaseLabel: Type.Optional(
          Type.String({
            pattern: '[\\.\\-_/A-Za-z0-9]+',
            minLength: 1,
            maxLength: 64,
            description: 'The Amazon EMR release version to use for the job run.',
          }),
        ),
        jobDriver: Type.Optional(
          Type.Object(
            {
              sparkSubmitJobDriver: Type.Optional(
                Type.Intersect([
                  SparkSubmitJobDriverSchema,
                  Type.Any({
                    description: 'The job driver parameters specified for spark submit.',
                  }),
                ]),
              ),
              sparkSqlJobDriver: Type.Optional(
                Type.Intersect([
                  SparkSqlJobDriverSchema,
                  Type.Any({ description: 'The job driver for job type.' }),
                ]),
              ),
            },
            {
              description:
                'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
            },
          ),
        ),
        configurationOverrides: Type.Optional(
          Type.Object(
            {
              applicationConfiguration: Type.Optional(
                Type.Intersect([
                  ConfigurationListSchema,
                  Type.Any({
                    description: 'The configurations for the application running by the job run. ',
                  }),
                ]),
              ),
              monitoringConfiguration: Type.Optional(
                Type.Intersect([
                  MonitoringConfigurationSchema,
                  Type.Any({ description: 'The configurations for monitoring.' }),
                ]),
              ),
            },
            {
              description:
                'A configuration specification to be used to override existing configurations.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringEmpty256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags assigned to job runs.',
          }),
        ),
        jobTemplateId: Type.Optional(
          Type.String({
            pattern: '[0-9a-z]+',
            minLength: 1,
            maxLength: 64,
            description: 'The job template ID to be used to start the job run.',
          }),
        ),
        jobTemplateParameters: Type.Optional(
          Type.Record(Type.String(), String1024Schema, {
            maxProperties: 20,
            description: 'The values of job template parameters to start a job run.',
          }),
        ),
        retryPolicyConfiguration: Type.Optional(
          Type.Object(
            {
              maxAttempts: Type.Optional(
                Type.Intersect([
                  JavaIntegerSchema,
                  Type.Any({ description: "The maximum number of attempts on the job's driver." }),
                ]),
              ),
            },
            { description: 'The configuration of the retry policy that the job runs on.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
