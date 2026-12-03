import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  ContextArnSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  ListLineageEntityParameterKeySchema,
  ResourceNotFoundSchema,
  StringParameterValueSchema,
  UpdateContextRequestSchema,
  UpdateContextResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatecontextModel } from './model'

export const xAmzTargetSagemakerUpdatecontext = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    ContextArn: ContextArnSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    ListLineageEntityParameterKey: ListLineageEntityParameterKeySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StringParameterValue: StringParameterValueSchema,
    UpdateContextRequest: UpdateContextRequestSchema,
    UpdateContextResponse: UpdateContextResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateContext', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatecontextModel.UpdateContextHeaders,
    body: 'UpdateContextRequest',
    response: { 200: 'UpdateContextResponse', 480: 'ConflictException', 481: 'ResourceNotFound' },
    detail: { tags: [], description: 'Updates a context.', operationId: 'UpdateContext' },
  })
