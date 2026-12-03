import { Elysia } from 'elysia'
import {
  ContextArnSchema,
  ContextSourceSchema,
  CreateContextRequestSchema,
  CreateContextResponseSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  ResourceLimitExceededSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatecontextModel } from './model'

export const xAmzTargetSagemakerCreatecontext = new Elysia()
  .model({
    ContextArn: ContextArnSchema,
    ContextSource: ContextSourceSchema,
    CreateContextRequest: CreateContextRequestSchema,
    CreateContextResponse: CreateContextResponseSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateContext', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatecontextModel.CreateContextHeaders,
    body: 'CreateContextRequest',
    response: { 200: 'CreateContextResponse', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates a <i>context</i>. A context is a lineage tracking entity that represents a logical grouping of other tracking or experiment entities. Some examples are an endpoint and a model package. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      operationId: 'CreateContext',
    },
  })
