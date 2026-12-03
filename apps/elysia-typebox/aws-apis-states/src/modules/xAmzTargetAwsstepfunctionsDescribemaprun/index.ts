import { Elysia } from 'elysia'
import {
  ArnSchema,
  DescribeMapRunInputSchema,
  DescribeMapRunOutputSchema,
  InvalidArnSchema,
  LongArnSchema,
  MapRunExecutionCountsSchema,
  MapRunItemCountsSchema,
  MapRunStatusSchema,
  MaxConcurrencySchema,
  ResourceNotFoundSchema,
  TimestampSchema,
  ToleratedFailureCountSchema,
  ToleratedFailurePercentageSchema,
  UnsignedLongSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribemaprunModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribemaprun = new Elysia()
  .model({
    Arn: ArnSchema,
    DescribeMapRunInput: DescribeMapRunInputSchema,
    DescribeMapRunOutput: DescribeMapRunOutputSchema,
    InvalidArn: InvalidArnSchema,
    LongArn: LongArnSchema,
    MapRunExecutionCounts: MapRunExecutionCountsSchema,
    MapRunItemCounts: MapRunItemCountsSchema,
    MapRunStatus: MapRunStatusSchema,
    MaxConcurrency: MaxConcurrencySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
    ToleratedFailureCount: ToleratedFailureCountSchema,
    ToleratedFailurePercentage: ToleratedFailurePercentageSchema,
    UnsignedLong: UnsignedLongSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DescribeMapRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDescribemaprunModel.DescribeMapRunHeaders,
    body: 'DescribeMapRunInput',
    response: { 200: 'DescribeMapRunOutput', 480: 'ResourceNotFound', 481: 'InvalidArn' },
    detail: {
      tags: [],
      description:
        'Provides information about a Map Run\'s configuration, progress, and results. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.',
      operationId: 'DescribeMapRun',
    },
  })
