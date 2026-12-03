import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    sValidator(
      'param',
      v.object({
        jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          createdBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EndpointTypeSchema),
            v.maxLength(10),
          ),
          states: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EndpointStateSchema),
            v.maxLength(10),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/endpoints',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The name of the managed endpoint.'),
        ),
        type: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The type of the managed endpoint.'),
        ),
        releaseLabel: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The Amazon EMR release version.'),
        ),
        executionRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description('The ARN of the execution role.'),
        ),
        certificateArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/),
              v.minCodePoints(44),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
            ),
          ),
        ),
        configurationOverrides: v.optional(
          v.pipe(
            v.partial(
              v.object({
                applicationConfiguration: v.intersect([
                  ConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configurations for the application running by the job run. ',
                    ),
                  ),
                ]),
                monitoringConfiguration: v.intersect([
                  MonitoringConfigurationSchema,
                  v.pipe(v.any(), v.description('The configurations for monitoring.')),
                ]),
              }),
            ),
            v.description(
              'A configuration specification to be used to override existing configurations.',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client idempotency token for this create call.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringEmpty256Schema),
            v.description('The tags of the managed endpoint. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters',
    sValidator(
      'query',
      v.partial(
        v.object({
          containerProviderId: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          containerProviderType: v.literal('EKS'),
          createdAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          states: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VirtualClusterStateSchema),
            v.maxLength(10),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The specified name of the virtual cluster.'),
        ),
        containerProvider: v.pipe(
          v.partial(
            v.object({
              type: v.intersect([
                ContainerProviderTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of the container provider. Amazon EKS is the only supported type as of now.',
                  ),
                ),
              ]),
              id: v.intersect([
                ClusterIdSchema,
                v.pipe(v.any(), v.description('The ID of the container cluster.')),
              ]),
              info: v.intersect([
                ContainerInfoSchema,
                v.pipe(v.any(), v.description('The information about the container cluster.')),
              ]),
            }),
          ),
          v.description('The information about the container provider.'),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token of the virtual cluster.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringEmpty256Schema),
            v.description('The tags assigned to the virtual cluster.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        endpointId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        endpointId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/virtualclusters/:virtualClusterId',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/virtualclusters/:virtualClusterId/jobruns',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          createdBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          states: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(JobRunStateSchema),
            v.maxLength(10),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtualclusters/:virtualClusterId/jobruns',
    sValidator(
      'param',
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\.\-_\/#A-Za-z0-9]+/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The name of the job run.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client idempotency token of the job run request. '),
        ),
        executionRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description('The execution role ARN for the job run.'),
          ),
        ),
        releaseLabel: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\.\-_\/A-Za-z0-9]+/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The Amazon EMR release version to use for the job run.'),
          ),
        ),
        jobDriver: v.optional(
          v.pipe(
            v.partial(
              v.object({
                sparkSubmitJobDriver: v.intersect([
                  SparkSubmitJobDriverSchema,
                  v.pipe(
                    v.any(),
                    v.description('The job driver parameters specified for spark submit.'),
                  ),
                ]),
                sparkSqlJobDriver: v.intersect([
                  SparkSqlJobDriverSchema,
                  v.pipe(v.any(), v.description('The job driver for job type.')),
                ]),
              }),
            ),
            v.description(
              'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
            ),
          ),
        ),
        configurationOverrides: v.optional(
          v.pipe(
            v.partial(
              v.object({
                applicationConfiguration: v.intersect([
                  ConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configurations for the application running by the job run. ',
                    ),
                  ),
                ]),
                monitoringConfiguration: v.intersect([
                  MonitoringConfigurationSchema,
                  v.pipe(v.any(), v.description('The configurations for monitoring.')),
                ]),
              }),
            ),
            v.description(
              'A configuration specification to be used to override existing configurations.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringEmpty256Schema),
            v.description('The tags assigned to job runs.'),
          ),
        ),
        jobTemplateId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The job template ID to be used to start the job run.'),
          ),
        ),
        jobTemplateParameters: v.optional(
          v.pipe(
            v.record(v.string(), String1024Schema),
            v.description('The values of job template parameters to start a job run.'),
          ),
        ),
        retryPolicyConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maxAttempts: v.intersect([
                  JavaIntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The maximum number of attempts on the job's driver."),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of the retry policy that the job runs on.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
