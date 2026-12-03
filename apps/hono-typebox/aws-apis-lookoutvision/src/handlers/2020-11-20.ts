import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DatasetType: Type.String({
          pattern: 'train|test',
          minLength: 1,
          maxLength: 10,
          description:
            'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
        }),
        DatasetSource: Type.Optional(
          Type.Object(
            {
              GroundTruthManifest: Type.Optional(
                Type.Intersect([
                  DatasetGroundTruthManifestSchema,
                  Type.Any({ description: 'Location information for the manifest file.' }),
                ]),
              ),
            },
            {
              description:
                'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/2020-11-20/projects/:projectName/models',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[0-9A-Za-z\\.\\-_]*',
            minLength: 1,
            maxLength: 500,
            description: 'A description for the version of the model.',
          }),
        ),
        OutputConfig: Type.Object(
          {
            S3Location: Type.Optional(
              Type.Intersect([
                S3LocationSchema,
                Type.Any({ description: 'The S3 location for the output.' }),
              ]),
            ),
          },
          {
            description:
              'The S3 location where Amazon Lookout for Vision saves model training files.',
          },
        ),
        KmsKeyId: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
            minLength: 1,
            maxLength: 2048,
            description:
              'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description: 'A set of tags (key-value pairs) that you want to attach to the model.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/2020-11-20/projects',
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProjectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
          description: 'The name for the project.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        datasetType: Type.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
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
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        datasetType: Type.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        modelVersion: Type.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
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
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        modelVersion: Type.String({ pattern: '([1-9][0-9]*)', minLength: 1, maxLength: 10 }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
    '/2020-11-20/projects/:projectName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs/:jobName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        jobName: Type.String({ pattern: '[a-zA-Z0-9-]+', minLength: 1, maxLength: 64 }),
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
    '/2020-11-20/projects/:projectName/models/:modelVersion/detect#Content-Type',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        modelVersion: Type.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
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
        'content-type': Type.String({ pattern: '.*', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Body: Type.String({
          description: 'The unencrypted image bytes that you want to analyze. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        datasetType: Type.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        labeled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        anomalyClass: Type.Optional(
          Type.String({ pattern: '(normal|anomaly)', minLength: 1, maxLength: 10 }),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        nextToken: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceRefContains: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .patch(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        datasetType: Type.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Changes: Type.String({
          minLength: 1,
          maxLength: 10485760,
          description: 'The entries to add to the dataset.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ModelVersion: Type.String({
          pattern: '([1-9][0-9]*|latest)',
          minLength: 1,
          maxLength: 10,
          description: ' The version of the model within the project that you want to package. ',
        }),
        JobName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9-]+',
            minLength: 1,
            maxLength: 64,
            description:
              "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
          }),
        ),
        Configuration: Type.Object(
          {
            Greengrass: Type.Optional(
              Type.Intersect([
                GreengrassConfigurationSchema,
                Type.Any({
                  description:
                    ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          },
        ),
        Description: Type.Optional(
          Type.String({
            pattern: "[a-zA-Z0-9-_. ()':,;?]+",
            minLength: 1,
            maxLength: 256,
            description: 'A description for the model packaging job. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/tags/:resourceArn',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
    '/2020-11-20/tags/:resourceArn',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
        Tags: Type.Array(TagSchema, {
          minItems: 0,
          maxItems: 200,
          description: 'The key-value tags to assign to the model.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/start',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        modelVersion: Type.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MinInferenceUnits: Type.Integer({
          minimum: 1,
          description:
            'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
        }),
        MaxInferenceUnits: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/stop',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({
          pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
          minLength: 1,
          maxLength: 255,
        }),
        modelVersion: Type.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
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
        'x-amzn-client-token': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-11-20/tags/:resourceArn#tagKeys',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ tagKeys: Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 }) }),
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
