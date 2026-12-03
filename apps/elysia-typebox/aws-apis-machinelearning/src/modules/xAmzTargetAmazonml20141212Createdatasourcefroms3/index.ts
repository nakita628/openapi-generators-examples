import { Elysia } from 'elysia'
import {
  ComputeStatisticsSchema,
  CreateDataSourceFromS3InputSchema,
  CreateDataSourceFromS3OutputSchema,
  DataRearrangementSchema,
  DataSchemaSchema,
  EntityIdSchema,
  EntityNameSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  S3DataSpecSchema,
  S3UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212Createdatasourcefroms3Model } from './model'

export const xAmzTargetAmazonml20141212Createdatasourcefroms3 = new Elysia()
  .model({
    ComputeStatistics: ComputeStatisticsSchema,
    CreateDataSourceFromS3Input: CreateDataSourceFromS3InputSchema,
    CreateDataSourceFromS3Output: CreateDataSourceFromS3OutputSchema,
    DataRearrangement: DataRearrangementSchema,
    DataSchema: DataSchemaSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    S3DataSpec: S3DataSpecSchema,
    S3Url: S3UrlSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212Createdatasourcefroms3Model.CreateDataSourceFromS3Headers,
    body: 'CreateDataSourceFromS3Input',
    response: {
      200: 'CreateDataSourceFromS3Output',
      480: 'InvalidInputException',
      481: 'InternalServerException',
      482: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a <code>DataSource</code> object. A <code>DataSource</code> references data that can be used to perform <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations.</p> <p> <code>CreateDataSourceFromS3</code> is an asynchronous operation. In response to <code>CreateDataSourceFromS3</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>DataSource</code> status to <code>PENDING</code>. After the <code>DataSource</code> has been created and is ready for use, Amazon ML sets the <code>Status</code> parameter to <code>COMPLETED</code>. <code>DataSource</code> in the <code>COMPLETED</code> or <code>PENDING</code> state can be used to perform only <code>CreateMLModel</code>, <code>CreateEvaluation</code> or <code>CreateBatchPrediction</code> operations. </p> <p> If Amazon ML can't accept the input source, it sets the <code>Status</code> parameter to <code>FAILED</code> and includes an error message in the <code>Message</code> attribute of the <code>GetDataSource</code> operation response. </p> <p>The observation data used in a <code>DataSource</code> should be ready to use; that is, it should have a consistent structure, and missing data values should be kept to a minimum. The observation data must reside in one or more .csv files in an Amazon Simple Storage Service (Amazon S3) location, along with a schema that describes the data items by name and type. The same schema must be used for all of the data files referenced by the <code>DataSource</code>. </p> <p>After the <code>DataSource</code> has been created, it's ready to use in evaluations and batch predictions. If you plan to use the <code>DataSource</code> to train an <code>MLModel</code>, the <code>DataSource</code> also needs a recipe. A recipe describes how each input variable will be used in training an <code>MLModel</code>. Will the variable be included or excluded from training? Will the variable be manipulated; for example, will it be combined with another variable or will it be split apart into word combinations? The recipe provides answers to these questions.</p>",
      operationId: 'CreateDataSourceFromS3',
    },
  })
