import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDatasetContentResponseSchema,
  CreateDatasetResponseSchema,
  DatasetActionSchema,
  DatasetContentDeliveryRuleSchema,
  DatasetTriggerSchema,
  DescribeDatasetResponseSchema,
  GetDatasetContentResponseSchema,
  LateDataRuleSchema,
  ListDatasetContentsResponseSchema,
  ListDatasetsResponseSchema,
  MaxVersionsSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
  UnlimitedVersioningSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the dataset.'),
        actions: type(type(DatasetActionSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of actions that create the dataset contents.'),
        'triggers?': type(type(DatasetTriggerSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          ),
        'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'versioningConfiguration?': type({
          'unlimited?': type(UnlimitedVersioningSchema).and(
            type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
          ),
          'maxVersions?': type(MaxVersionsSchema).and(
            type('unknown').describe(
              'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
            ),
          ),
        }).describe('Information about the versioning of dataset contents.'),
        'tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Metadata which can be used to manage the dataset.'),
        'lateDataRules?': type(type(LateDataRuleSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetNameContent: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(GetDatasetContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetNameContent: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
      }),
    )
    .output(CreateDatasetContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetNameContent: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'versionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetName: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetName: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        actions: type(type(DatasetActionSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of <code>DatasetAction</code> objects.'),
        'triggers?': type(type(DatasetTriggerSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          ),
        'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        'retentionPeriod?': type({
          'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
            type('unknown').describe('If true, message data is kept indefinitely.'),
          ),
          'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
            type('unknown').describe(
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
            ),
          ),
        }).describe('How long, in days, message data is kept.'),
        'versioningConfiguration?': type({
          'unlimited?': type(UnlimitedVersioningSchema).and(
            type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
          ),
          'maxVersions?': type(MaxVersionsSchema).and(
            type('unknown').describe(
              'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
            ),
          ),
        }).describe('Information about the versioning of dataset contents.'),
        'lateDataRules?': type(type(LateDataRuleSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetName: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetNameContents: t.procedure
    .input(
      type({
        datasetName: type('string')
          .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'scheduledOnOrAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduledBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListDatasetContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
