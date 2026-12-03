import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UnlimitedRetentionPeriodSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  DatasetActionSchema,
  DatasetTriggerSchema,
  DatasetContentDeliveryRuleSchema,
  UnlimitedVersioningSchema,
  MaxVersionsSchema,
  LateDataRuleSchema,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/datasets',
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
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the dataset.',
        }),
        actions: Type.Array(DatasetActionSchema, {
          minItems: 1,
          maxItems: 1,
          description: 'A list of actions that create the dataset contents.',
        }),
        triggers: Type.Optional(
          Type.Array(DatasetTriggerSchema, {
            minItems: 0,
            maxItems: 5,
            description:
              "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          }),
        ),
        contentDeliveryRules: Type.Optional(
          Type.Array(DatasetContentDeliveryRuleSchema, {
            minItems: 0,
            maxItems: 20,
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          }),
        ),
        retentionPeriod: Type.Optional(
          Type.Object(
            {
              unlimited: Type.Optional(
                Type.Intersect([
                  UnlimitedRetentionPeriodSchema,
                  Type.Any({ description: 'If true, message data is kept indefinitely.' }),
                ]),
              ),
              numberOfDays: Type.Optional(
                Type.Intersect([
                  RetentionPeriodInDaysSchema,
                  Type.Any({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
                ]),
              ),
            },
            { description: 'How long, in days, message data is kept.' },
          ),
        ),
        versioningConfiguration: Type.Optional(
          Type.Object(
            {
              unlimited: Type.Optional(
                Type.Intersect([
                  UnlimitedVersioningSchema,
                  Type.Any({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
                ]),
              ),
              maxVersions: Type.Optional(
                Type.Intersect([
                  MaxVersionsSchema,
                  Type.Any({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Information about the versioning of dataset contents.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'Metadata which can be used to manage the dataset.',
          }),
        ),
        lateDataRules: Type.Optional(
          Type.Array(LateDataRuleSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetName/content',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String({ minLength: 7, maxLength: 36 })) }),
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
    '/datasets/:datasetName/content',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
    tbValidator(
      'json',
      Type.Object({
        versionId: Type.Optional(
          Type.String({
            minLength: 7,
            maxLength: 36,
            description:
              'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:datasetName/content',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String({ minLength: 7, maxLength: 36 })) }),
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
    '/datasets/:datasetName',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
  .put(
    '/datasets/:datasetName',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
    tbValidator(
      'json',
      Type.Object({
        actions: Type.Array(DatasetActionSchema, {
          minItems: 1,
          maxItems: 1,
          description: 'A list of <code>DatasetAction</code> objects.',
        }),
        triggers: Type.Optional(
          Type.Array(DatasetTriggerSchema, {
            minItems: 0,
            maxItems: 5,
            description:
              'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          }),
        ),
        contentDeliveryRules: Type.Optional(
          Type.Array(DatasetContentDeliveryRuleSchema, {
            minItems: 0,
            maxItems: 20,
            description:
              'When dataset contents are created, they are delivered to destinations specified here.',
          }),
        ),
        retentionPeriod: Type.Optional(
          Type.Object(
            {
              unlimited: Type.Optional(
                Type.Intersect([
                  UnlimitedRetentionPeriodSchema,
                  Type.Any({ description: 'If true, message data is kept indefinitely.' }),
                ]),
              ),
              numberOfDays: Type.Optional(
                Type.Intersect([
                  RetentionPeriodInDaysSchema,
                  Type.Any({
                    description:
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  }),
                ]),
              ),
            },
            { description: 'How long, in days, message data is kept.' },
          ),
        ),
        versioningConfiguration: Type.Optional(
          Type.Object(
            {
              unlimited: Type.Optional(
                Type.Intersect([
                  UnlimitedVersioningSchema,
                  Type.Any({
                    description: 'If true, unlimited versions of dataset contents are kept.',
                  }),
                ]),
              ),
              maxVersions: Type.Optional(
                Type.Intersect([
                  MaxVersionsSchema,
                  Type.Any({
                    description:
                      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Information about the versioning of dataset contents.' },
          ),
        ),
        lateDataRules: Type.Optional(
          Type.Array(LateDataRuleSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:datasetName',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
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
  .get(
    '/datasets/:datasetName/contents',
    tbValidator(
      'param',
      Type.Object({
        datasetName: Type.String({
          pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scheduledOnOrAfter: Type.Optional(Type.String({ format: 'date-time' })),
        scheduledBefore: Type.Optional(Type.String({ format: 'date-time' })),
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
