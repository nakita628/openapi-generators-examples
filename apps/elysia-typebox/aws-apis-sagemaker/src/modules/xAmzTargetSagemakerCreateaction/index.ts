import { Elysia } from 'elysia'
import {
  ActionArnSchema,
  ActionSourceSchema,
  ActionStatusSchema,
  CreateActionRequestSchema,
  CreateActionResponseSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceLimitExceededSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateactionModel } from './model'

export const xAmzTargetSagemakerCreateaction = new Elysia()
  .model({
    ActionArn: ActionArnSchema,
    ActionSource: ActionSourceSchema,
    ActionStatus: ActionStatusSchema,
    CreateActionRequest: CreateActionRequestSchema,
    CreateActionResponse: CreateActionResponseSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateactionModel.CreateActionHeaders,
    body: 'CreateActionRequest',
    response: { 200: 'CreateActionResponse', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates an <i>action</i>. An action is a lineage tracking entity that represents an action or activity. For example, a model deployment or an HPO job. Generally, an action involves at least one input or output artifact. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      operationId: 'CreateAction',
    },
  })
