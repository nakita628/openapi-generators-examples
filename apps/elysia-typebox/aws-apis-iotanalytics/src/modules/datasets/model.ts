import { t, type UnwrapSchema } from 'elysia'
import {
  DatasetActionSchema,
  DatasetContentDeliveryRuleSchema,
  DatasetTriggerSchema,
  LateDataRuleSchema,
  MaxVersionsSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
  UnlimitedVersioningSchema,
} from '../../components/schemas'

export const DatasetsModel = {
  ListDatasetsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDatasetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetBody: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the dataset.',
    }),
    actions: t.Array(DatasetActionSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'A list of actions that create the dataset contents.',
    }),
    triggers: t.Optional(
      t.Array(DatasetTriggerSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
      }),
    ),
    contentDeliveryRules: t.Optional(
      t.Array(DatasetContentDeliveryRuleSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      }),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
    versioningConfiguration: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedVersioningSchema, t.Unknown()])),
          maxVersions: t.Optional(t.Intersect([MaxVersionsSchema, t.Unknown()])),
        },
        { description: 'Information about the versioning of dataset contents.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Metadata which can be used to manage the dataset.',
      }),
    ),
    lateDataRules: t.Optional(
      t.Array(LateDataRuleSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ),
  }),
  GetDatasetContentParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  GetDatasetContentQuery: t.Object({
    versionId: t.Optional(t.String({ minLength: 7, maxLength: 36 })),
  }),
  GetDatasetContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetContentParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  CreateDatasetContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetContentBody: t.Object({
    versionId: t.Optional(
      t.String({
        minLength: 7,
        maxLength: 36,
        description:
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ),
  }),
  DeleteDatasetContentParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteDatasetContentQuery: t.Object({
    versionId: t.Optional(t.String({ minLength: 7, maxLength: 36 })),
  }),
  DeleteDatasetContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDatasetParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribeDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetBody: t.Object({
    actions: t.Array(DatasetActionSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'A list of <code>DatasetAction</code> objects.',
    }),
    triggers: t.Optional(
      t.Array(DatasetTriggerSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
      }),
    ),
    contentDeliveryRules: t.Optional(
      t.Array(DatasetContentDeliveryRuleSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      }),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
    versioningConfiguration: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedVersioningSchema, t.Unknown()])),
          maxVersions: t.Optional(t.Intersect([MaxVersionsSchema, t.Unknown()])),
        },
        { description: 'Information about the versioning of dataset contents.' },
      ),
    ),
    lateDataRules: t.Optional(
      t.Array(LateDataRuleSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ),
  }),
  DeleteDatasetParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDatasetContentsParams: t.Object({
    datasetName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  ListDatasetContentsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    scheduledOnOrAfter: t.Optional(t.Date()),
    scheduledBefore: t.Optional(t.Date()),
  }),
  ListDatasetContentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DatasetsModel = {
  [k in keyof typeof DatasetsModel]: UnwrapSchema<(typeof DatasetsModel)[k]>
}
