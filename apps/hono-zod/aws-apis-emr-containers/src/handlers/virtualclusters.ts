import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
        jobRunId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    sValidator(
      'param',
      z.object({
        jobRunId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EndpointTypeSchema).max(10),
          )
          .exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EndpointStateSchema).max(10),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/endpoints',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the managed endpoint.' }),
        type: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The type of the managed endpoint.' }),
        releaseLabel: z
          .string()
          .regex(/[\.\-_\/A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The Amazon EMR release version.' }),
        executionRoleArn: z
          .string()
          .regex(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          )
          .min(20)
          .max(2048)
          .meta({ description: 'The ARN of the execution role.' }),
        certificateArn: z
          .string()
          .regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
          .min(44)
          .max(2048)
          .meta({
            description:
              'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
          })
          .exactOptional(),
        configurationOverrides: z
          .object({
            applicationConfiguration: z
              .intersection(
                ConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description: 'The configurations for the application running by the job run. ',
                  }),
              )
              .exactOptional(),
            monitoringConfiguration: z
              .intersection(
                MonitoringConfigurationSchema,
                z.any().meta({ description: 'The configurations for monitoring.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration specification to be used to override existing configurations.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The client idempotency token for this create call.' }),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags of the managed endpoint. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters',
    sValidator(
      'query',
      z.object({
        containerProviderId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .exactOptional(),
        containerProviderType: z.literal('EKS').exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VirtualClusterStateSchema).max(10),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The specified name of the virtual cluster.' }),
        containerProvider: z
          .object({
            type: z
              .intersection(
                ContainerProviderTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of the container provider. Amazon EKS is the only supported type as of now.',
                  }),
              )
              .exactOptional(),
            id: z
              .intersection(
                ClusterIdSchema,
                z.any().meta({ description: 'The ID of the container cluster.' }),
              )
              .exactOptional(),
            info: z
              .intersection(
                ContainerInfoSchema,
                z.any().meta({ description: 'The information about the container cluster.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The information about the container provider.' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The client token of the virtual cluster.' }),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags assigned to the virtual cluster.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        endpointId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        endpointId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/jobruns',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JobRunStateSchema).max(10),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/jobruns',
    sValidator(
      'param',
      z.object({
        virtualClusterId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the job run.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The client idempotency token of the job run request. ' }),
        executionRoleArn: z
          .string()
          .regex(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          )
          .min(20)
          .max(2048)
          .meta({ description: 'The execution role ARN for the job run.' })
          .exactOptional(),
        releaseLabel: z
          .string()
          .regex(/[\.\-_\/A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The Amazon EMR release version to use for the job run.' })
          .exactOptional(),
        jobDriver: z
          .object({
            sparkSubmitJobDriver: z
              .intersection(
                SparkSubmitJobDriverSchema,
                z
                  .any()
                  .meta({ description: 'The job driver parameters specified for spark submit.' }),
              )
              .exactOptional(),
            sparkSqlJobDriver: z
              .intersection(
                SparkSqlJobDriverSchema,
                z.any().meta({ description: 'The job driver for job type.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
          })
          .exactOptional(),
        configurationOverrides: z
          .object({
            applicationConfiguration: z
              .intersection(
                ConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description: 'The configurations for the application running by the job run. ',
                  }),
              )
              .exactOptional(),
            monitoringConfiguration: z
              .intersection(
                MonitoringConfigurationSchema,
                z.any().meta({ description: 'The configurations for monitoring.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration specification to be used to override existing configurations.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags assigned to job runs.' })
          .exactOptional(),
        jobTemplateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The job template ID to be used to start the job run.' })
          .exactOptional(),
        jobTemplateParameters: z
          .record(z.string(), String1024Schema)
          .meta({ description: 'The values of job template parameters to start a job run.' })
          .exactOptional(),
        retryPolicyConfiguration: z
          .object({
            maxAttempts: z
              .intersection(
                JavaIntegerSchema,
                z
                  .any()
                  .meta({ description: "The maximum number of attempts on the job's driver." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration of the retry policy that the job runs on.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
