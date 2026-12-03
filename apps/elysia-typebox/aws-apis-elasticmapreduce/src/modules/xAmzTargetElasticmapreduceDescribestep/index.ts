import { Elysia } from 'elysia'
import {
  ActionOnFailureSchema,
  ClusterIdSchema,
  DateSchema,
  DescribeStepInputSchema,
  DescribeStepOutputSchema,
  FailureDetailsSchema,
  HadoopStepConfigSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  OptionalArnTypeSchema,
  StepSchema,
  StepIdSchema,
  StepStateSchema,
  StepStateChangeReasonSchema,
  StepStateChangeReasonCodeSchema,
  StepStatusSchema,
  StepTimelineSchema,
  StringSchema,
  StringListSchema,
  StringMapSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDescribestepModel } from './model'

export const xAmzTargetElasticmapreduceDescribestep = new Elysia()
  .model({
    ActionOnFailure: ActionOnFailureSchema,
    ClusterId: ClusterIdSchema,
    Date: DateSchema,
    DescribeStepInput: DescribeStepInputSchema,
    DescribeStepOutput: DescribeStepOutputSchema,
    FailureDetails: FailureDetailsSchema,
    HadoopStepConfig: HadoopStepConfigSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    OptionalArnType: OptionalArnTypeSchema,
    Step: StepSchema,
    StepId: StepIdSchema,
    StepState: StepStateSchema,
    StepStateChangeReason: StepStateChangeReasonSchema,
    StepStateChangeReasonCode: StepStateChangeReasonCodeSchema,
    StepStatus: StepStatusSchema,
    StepTimeline: StepTimelineSchema,
    String: StringSchema,
    StringList: StringListSchema,
    StringMap: StringMapSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DescribeStep', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceDescribestepModel.DescribeStepHeaders,
    body: 'DescribeStepInput',
    response: {
      200: 'DescribeStepOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Provides more detail about the cluster step.',
      operationId: 'DescribeStep',
    },
  })
