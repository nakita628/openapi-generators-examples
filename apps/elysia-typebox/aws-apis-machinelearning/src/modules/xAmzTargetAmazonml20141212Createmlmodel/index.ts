import { Elysia } from 'elysia'
import {
  CreateMLModelInputSchema,
  CreateMLModelOutputSchema,
  EntityIdSchema,
  EntityNameSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  MLModelTypeSchema,
  RecipeSchema,
  S3UrlSchema,
  StringTypeSchema,
  TrainingParametersSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212CreatemlmodelModel } from './model'

export const xAmzTargetAmazonml20141212Createmlmodel = new Elysia()
  .model({
    CreateMLModelInput: CreateMLModelInputSchema,
    CreateMLModelOutput: CreateMLModelOutputSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MLModelType: MLModelTypeSchema,
    Recipe: RecipeSchema,
    S3Url: S3UrlSchema,
    StringType: StringTypeSchema,
    TrainingParameters: TrainingParametersSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.CreateMLModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212CreatemlmodelModel.CreateMLModelHeaders,
    body: 'CreateMLModelInput',
    response: {
      200: 'CreateMLModelOutput',
      480: 'InvalidInputException',
      481: 'InternalServerException',
      482: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new <code>MLModel</code> using the <code>DataSource</code> and the recipe as information sources. </p> <p>An <code>MLModel</code> is nearly immutable. Users can update only the <code>MLModelName</code> and the <code>ScoreThreshold</code> in an <code>MLModel</code> without creating a new <code>MLModel</code>. </p> <p> <code>CreateMLModel</code> is an asynchronous operation. In response to <code>CreateMLModel</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>MLModel</code> status to <code>PENDING</code>. After the <code>MLModel</code> has been created and ready is for use, Amazon ML sets the status to <code>COMPLETED</code>. </p> <p>You can use the <code>GetMLModel</code> operation to check the progress of the <code>MLModel</code> during the creation operation.</p> <p> <code>CreateMLModel</code> requires a <code>DataSource</code> with computed statistics, which can be created by setting <code>ComputeStatistics</code> to <code>true</code> in <code>CreateDataSourceFromRDS</code>, <code>CreateDataSourceFromS3</code>, or <code>CreateDataSourceFromRedshift</code> operations. </p>',
      operationId: 'CreateMLModel',
    },
  })
