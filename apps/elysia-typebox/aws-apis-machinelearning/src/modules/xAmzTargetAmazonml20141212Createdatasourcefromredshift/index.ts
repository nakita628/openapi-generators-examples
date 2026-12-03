import { Elysia } from 'elysia'
import {
  ComputeStatisticsSchema,
  CreateDataSourceFromRedshiftInputSchema,
  CreateDataSourceFromRedshiftOutputSchema,
  DataRearrangementSchema,
  DataSchemaSchema,
  EntityIdSchema,
  EntityNameSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  RedshiftClusterIdentifierSchema,
  RedshiftDataSpecSchema,
  RedshiftDatabaseSchema,
  RedshiftDatabaseCredentialsSchema,
  RedshiftDatabaseNameSchema,
  RedshiftDatabasePasswordSchema,
  RedshiftDatabaseUsernameSchema,
  RedshiftSelectSqlQuerySchema,
  RoleARNSchema,
  S3UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212CreatedatasourcefromredshiftModel } from './model'

export const xAmzTargetAmazonml20141212Createdatasourcefromredshift = new Elysia()
  .model({
    ComputeStatistics: ComputeStatisticsSchema,
    CreateDataSourceFromRedshiftInput: CreateDataSourceFromRedshiftInputSchema,
    CreateDataSourceFromRedshiftOutput: CreateDataSourceFromRedshiftOutputSchema,
    DataRearrangement: DataRearrangementSchema,
    DataSchema: DataSchemaSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RedshiftClusterIdentifier: RedshiftClusterIdentifierSchema,
    RedshiftDataSpec: RedshiftDataSpecSchema,
    RedshiftDatabase: RedshiftDatabaseSchema,
    RedshiftDatabaseCredentials: RedshiftDatabaseCredentialsSchema,
    RedshiftDatabaseName: RedshiftDatabaseNameSchema,
    RedshiftDatabasePassword: RedshiftDatabasePasswordSchema,
    RedshiftDatabaseUsername: RedshiftDatabaseUsernameSchema,
    RedshiftSelectSqlQuery: RedshiftSelectSqlQuerySchema,
    RoleARN: RoleARNSchema,
    S3Url: S3UrlSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonml20141212CreatedatasourcefromredshiftModel.CreateDataSourceFromRedshiftHeaders,
      body: 'CreateDataSourceFromRedshiftInput',
      response: {
        200: 'CreateDataSourceFromRedshiftOutput',
        480: 'InvalidInputException',
        481: 'InternalServerException',
        482: 'IdempotentParameterMismatchException',
      },
      detail: {
        tags: [],
        description:
          "<p>Creates a <code>DataSource</code> from a database hosted on an Amazon Redshift cluster. A <code>DataSource</code> references data that can be used to perform either <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations.</p> <p> <code>CreateDataSourceFromRedshift</code> is an asynchronous operation. In response to <code>CreateDataSourceFromRedshift</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>DataSource</code> status to <code>PENDING</code>. After the <code>DataSource</code> is created and ready for use, Amazon ML sets the <code>Status</code> parameter to <code>COMPLETED</code>. <code>DataSource</code> in <code>COMPLETED</code> or <code>PENDING</code> states can be used to perform only <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations. </p> <p> If Amazon ML can't accept the input source, it sets the <code>Status</code> parameter to <code>FAILED</code> and includes an error message in the <code>Message</code> attribute of the <code>GetDataSource</code> operation response. </p> <p>The observations should be contained in the database hosted on an Amazon Redshift cluster and should be specified by a <code>SelectSqlQuery</code> query. Amazon ML executes an <code>Unload</code> command in Amazon Redshift to transfer the result set of the <code>SelectSqlQuery</code> query to <code>S3StagingLocation</code>.</p> <p>After the <code>DataSource</code> has been created, it's ready for use in evaluations and batch predictions. If you plan to use the <code>DataSource</code> to train an <code>MLModel</code>, the <code>DataSource</code> also requires a recipe. A recipe describes how each input variable will be used in training an <code>MLModel</code>. Will the variable be included or excluded from training? Will the variable be manipulated; for example, will it be combined with another variable or will it be split apart into word combinations? The recipe provides answers to these questions.</p> <p>You can't change an existing datasource, but you can copy and modify the settings from an existing Amazon Redshift datasource to create a new datasource. To do so, call <code>GetDataSource</code> for an existing datasource and copy the values to a <code>CreateDataSource</code> call. Change the settings that you want to change and make sure that all required fields have the appropriate values.</p>",
        operationId: 'CreateDataSourceFromRedshift',
      },
    },
  )
