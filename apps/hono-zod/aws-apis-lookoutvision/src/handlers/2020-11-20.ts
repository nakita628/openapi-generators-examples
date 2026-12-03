import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DatasetGroundTruthManifestSchema,
  S3LocationSchema,
  TagSchema,
  GreengrassConfigurationSchema,
  TagKeySchema,
} from '../components'

export const _20201120Handler = new Hono()
  .post(
    '/2020-11-20/projects/:projectName/datasets',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DatasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10)
          .meta({
            description:
              'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          }),
        DatasetSource: z
          .object({
            GroundTruthManifest: z
              .intersection(
                DatasetGroundTruthManifestSchema,
                z.any().meta({ description: 'Location information for the manifest file.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/2020-11-20/projects/:projectName/models',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[0-9A-Za-z\.\-_]*/)
          .min(1)
          .max(500)
          .meta({ description: 'A description for the version of the model.' })
          .exactOptional(),
        OutputConfig: z
          .object({
            S3Location: z
              .intersection(
                S3LocationSchema,
                z.any().meta({ description: 'The S3 location for the output.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location where Amazon Lookout for Vision saves model training files.',
          }),
        KmsKeyId: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description: 'A set of tags (key-value pairs) that you want to attach to the model.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/2020-11-20/projects',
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ProjectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name for the project.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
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
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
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
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*)/)
          .min(1)
          .max(10),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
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
    '/2020-11-20/projects/:projectName',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs/:jobName',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        jobName: z
          .string()
          .regex(/[a-zA-Z0-9-]+/)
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
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/detect#Content-Type',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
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
        'content-type': z.string().regex(/.*/).min(1).max(255),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Body: z
          .string()
          .meta({ description: 'The unencrypted image bytes that you want to analyze. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
      }),
    ),
    sValidator(
      'query',
      z.object({
        labeled: z.stringbool().exactOptional(),
        anomalyClass: z
          .string()
          .regex(/(normal|anomaly)/)
          .min(1)
          .max(10)
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        sourceRefContains: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
  .patch(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        datasetType: z
          .string()
          .regex(/train|test/)
          .min(1)
          .max(10),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Changes: z
          .string()
          .min(1)
          .max(10485760)
          .meta({ description: 'The entries to add to the dataset.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
          .max(2048)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ModelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10)
          .meta({
            description: ' The version of the model within the project that you want to package. ',
          }),
        JobName: z
          .string()
          .regex(/[a-zA-Z0-9-]+/)
          .min(1)
          .max(64)
          .meta({
            description:
              "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
          })
          .exactOptional(),
        Configuration: z
          .object({
            Greengrass: z
              .intersection(
                GreengrassConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          }),
        Description: z
          .string()
          .regex(/[a-zA-Z0-9-_. ()':,;?]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A description for the model packaging job. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/tags/:resourceArn',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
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
    '/2020-11-20/tags/:resourceArn',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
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
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'The key-value tags to assign to the model.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/start',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MinInferenceUnits: z
          .int()
          .min(1)
          .meta({
            description:
              'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
          }),
        MaxInferenceUnits: z
          .int()
          .min(1)
          .meta({
            description:
              "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/stop',
    sValidator(
      'param',
      z.object({
        projectName: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255),
        modelVersion: z
          .string()
          .regex(/([1-9][0-9]*|latest)/)
          .min(1)
          .max(10),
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
        'x-amzn-client-token': z
          .string()
          .regex(/^[a-zA-Z0-9-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-11-20/tags/:resourceArn#tagKeys',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(0).max(200),
        ),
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
