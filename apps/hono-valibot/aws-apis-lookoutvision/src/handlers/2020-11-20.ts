import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DatasetType: v.pipe(
          v.pipe(v.string(), v.regex(/train|test/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description(
            'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
          ),
        ),
        DatasetSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                GroundTruthManifest: v.intersect([
                  DatasetGroundTruthManifestSchema,
                  v.pipe(v.any(), v.description('Location information for the manifest file.')),
                ]),
              }),
            ),
            v.description(
              'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
            v.maxCodePoints(2048),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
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
    '/2020-11-20/projects/:projectName/models',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z\.\-_]*/),
              v.minCodePoints(1),
              v.maxCodePoints(500),
            ),
            v.description('A description for the version of the model.'),
          ),
        ),
        OutputConfig: v.pipe(
          v.partial(
            v.object({
              S3Location: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The S3 location for the output.')),
              ]),
            }),
          ),
          v.description(
            'The S3 location where Amazon Lookout for Vision saves model training files.',
          ),
        ),
        KmsKeyId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description('A set of tags (key-value pairs) that you want to attach to the model.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
            v.maxCodePoints(2048),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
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
    '/2020-11-20/projects',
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProjectName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name for the project.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
    '/2020-11-20/projects/:projectName',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs/:jobName',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9-]+/),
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
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/detect#Content-Type',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'content-type': v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        Body: v.pipe(
          v.string(),
          v.description('The unencrypted image bytes that you want to analyze. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          labeled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          anomalyClass: v.pipe(
            v.string(),
            v.regex(/(normal|anomaly)/),
            v.minCodePoints(1),
            v.maxCodePoints(10),
          ),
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
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
            v.maxCodePoints(2048),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          sourceRefContains: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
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
  .patch(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        datasetType: v.pipe(
          v.string(),
          v.regex(/train|test/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Changes: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10485760)),
          v.description('The entries to add to the dataset.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
            v.maxCodePoints(2048),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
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
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ModelVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/([1-9][0-9]*|latest)/),
            v.minCodePoints(1),
            v.maxCodePoints(10),
          ),
          v.description(' The version of the model within the project that you want to package. '),
        ),
        JobName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
            ),
          ),
        ),
        Configuration: v.pipe(
          v.partial(
            v.object({
              Greengrass: v.intersect([
                GreengrassConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9-_. ()':,;?]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('A description for the model packaging job. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-11-20/tags/:resourceArn',
    sValidator(
      'param',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
    '/2020-11-20/tags/:resourceArn',
    sValidator(
      'param',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description('The key-value tags to assign to the model.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/start',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        MinInferenceUnits: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
          ),
        ),
        MaxInferenceUnits: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/stop',
    sValidator(
      'param',
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.regex(/([1-9][0-9]*|latest)/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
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
          'x-amzn-client-token': v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-11-20/tags/:resourceArn#tagKeys',
    sValidator(
      'param',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
    ),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(200),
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
