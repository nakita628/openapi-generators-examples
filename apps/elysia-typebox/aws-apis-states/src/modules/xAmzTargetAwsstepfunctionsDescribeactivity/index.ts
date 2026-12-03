import { Elysia } from 'elysia'
import {
  ActivityDoesNotExistSchema,
  ArnSchema,
  DescribeActivityInputSchema,
  DescribeActivityOutputSchema,
  InvalidArnSchema,
  NameSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribeactivityModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribeactivity = new Elysia()
  .model({
    ActivityDoesNotExist: ActivityDoesNotExistSchema,
    Arn: ArnSchema,
    DescribeActivityInput: DescribeActivityInputSchema,
    DescribeActivityOutput: DescribeActivityOutputSchema,
    InvalidArn: InvalidArnSchema,
    Name: NameSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DescribeActivity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDescribeactivityModel.DescribeActivityHeaders,
    body: 'DescribeActivityInput',
    response: { 200: 'DescribeActivityOutput', 480: 'ActivityDoesNotExist', 481: 'InvalidArn' },
    detail: {
      tags: [],
      description:
        '<p>Describes an activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      operationId: 'DescribeActivity',
    },
  })
