import { t } from 'elysia'

export const EntityIdSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 64 })

export const TaggableResourceTypeSchema = t.UnionEnum(
  ['BatchPrediction', 'DataSource', 'Evaluation', 'MLModel'],
  { default: undefined },
)

export const AddTagsOutputSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([TaggableResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Amazon ML returns the following elements.' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'A custom key-value pair associated with an ML object, such as an ML model.' },
)

export const TagListSchema = t.Array(TagSchema, { maxItems: 100 })

export const AddTagsInputSchema = t.Object(
  {
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
    ResourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([TaggableResourceTypeSchema, t.Unknown()]),
  },
  { title: 'AddTagsInput' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const InvalidTagExceptionSchema = t.Unknown()

export const TagLimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const CreateBatchPredictionOutputSchema = t.Object(
  { BatchPredictionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateBatchPrediction</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateBatchPrediction</code> operation is asynchronous. You can poll for status updates by using the <code>&gt;GetBatchPrediction</code> operation and checking the <code>Status</code> parameter of the result. </p>',
  },
)

export const EntityNameSchema = t.String({
  pattern: '.*\\S.*|^$',
  maxLength: 1024,
  description: 'A user-supplied name or description of the Amazon ML resource.',
})

export const S3UrlSchema = t.String({
  pattern: 's3://([^/]+)(/.*)?',
  maxLength: 2048,
  description: 'A reference to a file or bucket on Amazon Simple Storage Service (Amazon S3).',
})

export const CreateBatchPredictionInputSchema = t.Object(
  {
    BatchPredictionId: t.Intersect([EntityIdSchema, t.Unknown()]),
    BatchPredictionName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    BatchPredictionDataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    OutputUri: t.Intersect([S3UrlSchema, t.Unknown()]),
  },
  { title: 'CreateBatchPredictionInput' },
)

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const CreateDataSourceFromRDSOutputSchema = t.Object(
  { DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRDS</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRDS</code>&gt; operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. You can inspect the <code>Message</code> when <code>Status</code> shows up as <code>FAILED</code>. You can also check the progress of the copy operation by going to the <code>DataPipeline</code> console and looking up the pipeline using the <code>pipelineId </code> from the describe call.</p>',
  },
)

export const RDSInstanceIdentifierSchema = t.String({
  pattern: '[a-z0-9-]+',
  minLength: 1,
  maxLength: 63,
  description: 'Identifier of RDS DB Instances.',
})

export const RDSDatabaseNameSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'The name of a database hosted on an RDS DB instance.',
})

export const RDSDatabaseSchema = t.Object(
  {
    InstanceIdentifier: t.Intersect([RDSInstanceIdentifierSchema, t.Unknown()]),
    DatabaseName: RDSDatabaseNameSchema,
  },
  { description: 'The database details of an Amazon RDS database.' },
)

export const RDSSelectSqlQuerySchema = t.String({
  minLength: 1,
  maxLength: 16777216,
  description:
    'The SQL query to be executed against the Amazon RDS database. The SQL query should be valid for the Amazon RDS type being used.',
})

export const RDSDatabaseUsernameSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description:
    'The username to be used by Amazon ML to connect to database on an Amazon RDS instance. The username should have sufficient permissions to execute an <code>RDSSelectSqlQuery</code> query.',
})

export const RDSDatabasePasswordSchema = t.String({
  minLength: 8,
  maxLength: 128,
  description:
    'The password to be used by Amazon ML to connect to a database on an RDS DB instance. The password should have sufficient permissions to execute the <code>RDSSelectQuery</code> query.',
})

export const RDSDatabaseCredentialsSchema = t.Object(
  { Username: RDSDatabaseUsernameSchema, Password: RDSDatabasePasswordSchema },
  { description: 'The database credentials to connect to a database on an RDS DB instance.' },
)

export const DataRearrangementSchema = t.String()

export const DataSchemaSchema = t.String({
  maxLength: 131071,
  description:
    '<p>The schema of a <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>. The DataSource schema is expressed in JSON format.</p> <p> <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>{ "version": "1.0", "recordAnnotationFieldName": "F1", "recordWeightFieldName": "F2", "targetFieldName": "F3", "dataFormat": "CSV", "dataFileContainsHeader": true, "variables": [ { "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ], "excludedVariableNames": [ "F6" ] }</p>',
})

export const EDPResourceRoleSchema = t.String({ minLength: 1, maxLength: 64 })

export const EDPServiceRoleSchema = t.String({ minLength: 1, maxLength: 64 })

export const EDPSubnetIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const EDPSecurityGroupIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const EDPSecurityGroupIdsSchema = t.Array(EDPSecurityGroupIdSchema)

export const RDSDataSpecSchema = t.Object(
  {
    DatabaseInformation: t.Intersect([RDSDatabaseSchema, t.Unknown()]),
    SelectSqlQuery: t.Intersect([RDSSelectSqlQuerySchema, t.Unknown()]),
    DatabaseCredentials: t.Intersect([RDSDatabaseCredentialsSchema, t.Unknown()]),
    S3StagingLocation: t.Intersect([S3UrlSchema, t.Unknown()]),
    DataRearrangement: t.Optional(t.Intersect([DataRearrangementSchema, t.Unknown()])),
    DataSchema: t.Optional(t.Intersect([DataSchemaSchema, t.Unknown()])),
    DataSchemaUri: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    ResourceRole: t.Intersect([EDPResourceRoleSchema, t.Unknown()]),
    ServiceRole: t.Intersect([EDPServiceRoleSchema, t.Unknown()]),
    SubnetId: t.Intersect([EDPSubnetIdSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([EDPSecurityGroupIdsSchema, t.Unknown()]),
  },
  {
    description:
      'The data specification of an Amazon Relational Database Service (Amazon RDS) <code>DataSource</code>.',
  },
)

export const RoleARNSchema = t.String({
  minLength: 1,
  maxLength: 110,
  description:
    'The Amazon Resource Name (ARN) of an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html#roles-about-termsandconcepts">AWS IAM Role</a>, such as the following: arn:aws:iam::account:role/rolename. ',
})

export const ComputeStatisticsSchema = t.Boolean()

export const CreateDataSourceFromRDSInputSchema = t.Object(
  {
    DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    DataSourceName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    RDSData: t.Intersect([RDSDataSpecSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    ComputeStatistics: t.Optional(t.Intersect([ComputeStatisticsSchema, t.Unknown()])),
  },
  { title: 'CreateDataSourceFromRDSInput' },
)

export const CreateDataSourceFromRedshiftOutputSchema = t.Object(
  { DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRedshift</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRedshift</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export const RedshiftDatabaseNameSchema = t.String({
  pattern: '[a-z0-9]+',
  minLength: 1,
  maxLength: 64,
  description: 'The name of a database hosted on an Amazon Redshift cluster.',
})

export const RedshiftClusterIdentifierSchema = t.String({
  pattern: '[a-z0-9-]+',
  minLength: 1,
  maxLength: 63,
  description: 'The ID of an Amazon Redshift cluster.',
})

export const RedshiftDatabaseSchema = t.Object(
  { DatabaseName: RedshiftDatabaseNameSchema, ClusterIdentifier: RedshiftClusterIdentifierSchema },
  {
    description:
      'Describes the database details required to connect to an Amazon Redshift database.',
  },
)

export const RedshiftSelectSqlQuerySchema = t.String({
  minLength: 1,
  maxLength: 16777216,
  description:
    ' Describes the SQL query to execute on the Amazon Redshift database. The SQL query should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_SELECT_synopsis.html">SELECT</a>. ',
})

export const RedshiftDatabaseUsernameSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description:
    'A username to be used by Amazon Machine Learning (Amazon ML)to connect to a database on an Amazon Redshift cluster. The username should have sufficient permissions to execute the <code>RedshiftSelectSqlQuery</code> query. The username should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
})

export const RedshiftDatabasePasswordSchema = t.String({
  minLength: 8,
  maxLength: 64,
  description:
    'A password to be used by Amazon ML to connect to a database on an Amazon Redshift cluster. The password should have sufficient permissions to execute a <code>RedshiftSelectSqlQuery</code> query. The password should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
})

export const RedshiftDatabaseCredentialsSchema = t.Object(
  { Username: RedshiftDatabaseUsernameSchema, Password: RedshiftDatabasePasswordSchema },
  {
    description:
      'Describes the database credentials for connecting to a database on an Amazon Redshift cluster.',
  },
)

export const RedshiftDataSpecSchema = t.Object(
  {
    DatabaseInformation: t.Intersect([RedshiftDatabaseSchema, t.Unknown()]),
    SelectSqlQuery: t.Intersect([RedshiftSelectSqlQuerySchema, t.Unknown()]),
    DatabaseCredentials: t.Intersect([RedshiftDatabaseCredentialsSchema, t.Unknown()]),
    S3StagingLocation: t.Intersect([S3UrlSchema, t.Unknown()]),
    DataRearrangement: t.Optional(t.Intersect([DataRearrangementSchema, t.Unknown()])),
    DataSchema: t.Optional(t.Intersect([DataSchemaSchema, t.Unknown()])),
    DataSchemaUri: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
  },
  {
    description: 'Describes the data specification of an Amazon Redshift <code>DataSource</code>.',
  },
)

export const CreateDataSourceFromRedshiftInputSchema = t.Object(
  {
    DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    DataSourceName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DataSpec: t.Intersect([RedshiftDataSpecSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    ComputeStatistics: t.Optional(t.Intersect([ComputeStatisticsSchema, t.Unknown()])),
  },
  { title: 'CreateDataSourceFromRedshiftInput' },
)

export const CreateDataSourceFromS3OutputSchema = t.Object(
  { DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromS3</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromS3</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export const S3DataSpecSchema = t.Object(
  {
    DataLocationS3: t.Intersect([S3UrlSchema, t.Unknown()]),
    DataRearrangement: t.Optional(t.Intersect([DataRearrangementSchema, t.Unknown()])),
    DataSchema: t.Optional(t.Intersect([DataSchemaSchema, t.Unknown()])),
    DataSchemaLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
  },
  { description: ' Describes the data specification of a <code>DataSource</code>.' },
)

export const CreateDataSourceFromS3InputSchema = t.Object(
  {
    DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    DataSourceName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DataSpec: t.Intersect([S3DataSpecSchema, t.Unknown()]),
    ComputeStatistics: t.Optional(t.Intersect([ComputeStatisticsSchema, t.Unknown()])),
  },
  { title: 'CreateDataSourceFromS3Input' },
)

export const CreateEvaluationOutputSchema = t.Object(
  { EvaluationId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateEvaluation</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p> <code>CreateEvaluation</code> operation is asynchronous. You can poll for status updates by using the <code>GetEvcaluation</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export const CreateEvaluationInputSchema = t.Object(
  {
    EvaluationId: t.Intersect([EntityIdSchema, t.Unknown()]),
    EvaluationName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    EvaluationDataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'CreateEvaluationInput' },
)

export const CreateMLModelOutputSchema = t.Object(
  { MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>CreateMLModel</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateMLModel</code> operation is asynchronous. You can poll for status updates by using the <code>GetMLModel</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export const MLModelTypeSchema = t.UnionEnum(['REGRESSION', 'BINARY', 'MULTICLASS'], {
  default: undefined,
})

export const StringTypeSchema = t.String({ description: 'String type.' })

export const TrainingParametersSchema = t.Record(t.String(), StringTypeSchema)

export const RecipeSchema = t.String({ maxLength: 131071 })

export const CreateMLModelInputSchema = t.Object(
  {
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    MLModelName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    MLModelType: t.Intersect([MLModelTypeSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([TrainingParametersSchema, t.Unknown()])),
    TrainingDataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Recipe: t.Optional(t.Intersect([RecipeSchema, t.Unknown()])),
    RecipeUri: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
  },
  { title: 'CreateMLModelInput' },
)

export const IntegerTypeSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Integer type that is a 32-bit signed number.',
})

export const EpochTimeSchema = t.Date({ description: 'A timestamp represented in epoch time.' })

export const VipURLSchema = t.String({
  pattern: 'https://[a-zA-Z0-9-.]*\\.amazon(aws)?\\.com[/]?',
  maxLength: 2048,
})

export const RealtimeEndpointStatusSchema = t.UnionEnum(['NONE', 'READY', 'UPDATING', 'FAILED'], {
  default: undefined,
})

export const RealtimeEndpointInfoSchema = t.Object(
  {
    PeakRequestsPerSecond: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    EndpointUrl: t.Optional(t.Intersect([VipURLSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([RealtimeEndpointStatusSchema, t.Unknown()])),
  },
  { description: ' Describes the real-time endpoint information for an <code>MLModel</code>.' },
)

export const CreateRealtimeEndpointOutputSchema = t.Object(
  {
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    RealtimeEndpointInfo: t.Optional(t.Intersect([RealtimeEndpointInfoSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of an <code>CreateRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>.</p> <p> <b>Note:</b> The endpoint information includes the URI of the <code>MLModel</code>; that is, the location to send online prediction requests for the specified <code>MLModel</code>.</p>',
  },
)

export const CreateRealtimeEndpointInputSchema = t.Object(
  { MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'CreateRealtimeEndpointInput' },
)

export const DeleteBatchPredictionOutputSchema = t.Object(
  { BatchPredictionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>DeleteBatchPrediction</code> operation.</p> <p>You can use the <code>GetBatchPrediction</code> operation and check the value of the <code>Status</code> parameter to see whether a <code>BatchPrediction</code> is marked as <code>DELETED</code>.</p>',
  },
)

export const DeleteBatchPredictionInputSchema = t.Object(
  { BatchPredictionId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteBatchPredictionInput' },
)

export const DeleteDataSourceOutputSchema = t.Object(
  { DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  { description: ' Represents the output of a <code>DeleteDataSource</code> operation.' },
)

export const DeleteDataSourceInputSchema = t.Object(
  { DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteDataSourceInput' },
)

export const DeleteEvaluationOutputSchema = t.Object(
  { EvaluationId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p> Represents the output of a <code>DeleteEvaluation</code> operation. The output indicates that Amazon Machine Learning (Amazon ML) received the request.</p> <p>You can use the <code>GetEvaluation</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>Evaluation</code> is marked as <code>DELETED</code>.</p>',
  },
)

export const DeleteEvaluationInputSchema = t.Object(
  { EvaluationId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteEvaluationInput' },
)

export const DeleteMLModelOutputSchema = t.Object(
  { MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of a <code>DeleteMLModel</code> operation.</p> <p>You can use the <code>GetMLModel</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>MLModel</code> is marked as <code>DELETED</code>.</p>',
  },
)

export const DeleteMLModelInputSchema = t.Object(
  { MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteMLModelInput' },
)

export const DeleteRealtimeEndpointOutputSchema = t.Object(
  {
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    RealtimeEndpointInfo: t.Optional(t.Intersect([RealtimeEndpointInfoSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of an <code>DeleteRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>. </p>',
  },
)

export const DeleteRealtimeEndpointInputSchema = t.Object(
  { MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteRealtimeEndpointInput' },
)

export const DeleteTagsOutputSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([TaggableResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Amazon ML returns the following elements.' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { maxItems: 100 })

export const DeleteTagsInputSchema = t.Object(
  {
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
    ResourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([TaggableResourceTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteTagsInput' },
)

export const AwsUserArnSchema = t.String({
  pattern: 'arn:aws:iam::[0-9]+:((user/.+)|(root))',
  description:
    'An Amazon Web Service (AWS) user account identifier. The account identifier can be an AWS root account or an AWS Identity and Access Management (IAM) user.',
})

export const EntityStatusSchema = t.UnionEnum(
  ['PENDING', 'INPROGRESS', 'FAILED', 'COMPLETED', 'DELETED'],
  {
    description:
      '<p>Object status with the following possible values:</p> <ul> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>INPROGRESS</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    default: undefined,
  },
)

export const MessageSchema = t.String({
  maxLength: 10240,
  description: 'Description of the most recent details about an object.',
})

export const LongTypeSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Long integer type that is a 64-bit signed number.',
})

export const BatchPredictionSchema = t.Object(
  {
    BatchPredictionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    BatchPredictionDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    OutputUri: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(LongTypeSchema),
    FinishedAt: t.Optional(EpochTimeSchema),
    StartedAt: t.Optional(EpochTimeSchema),
    TotalRecordCount: t.Optional(LongTypeSchema),
    InvalidRecordCount: t.Optional(LongTypeSchema),
  },
  {
    description:
      '<p> Represents the output of a <code>GetBatchPrediction</code> operation.</p> <p> The content consists of the detailed metadata, the status, and the data file information of a <code>Batch Prediction</code>.</p>',
  },
)

export const BatchPredictionsSchema = t.Array(BatchPredictionSchema)

export const DescribeBatchPredictionsOutputSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([BatchPredictionsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>DescribeBatchPredictions</code> operation. The content is essentially a list of <code>BatchPrediction</code>s.',
  },
)

export const BatchPredictionFilterVariableSchema = t.UnionEnum(
  [
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ],
  {
    description:
      '<p>A list of the variables to use in searching or filtering <code>BatchPrediction</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>BatchPrediction</code> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
    default: undefined,
  },
)

export const ComparatorValueSchema = t.String({
  pattern: '.*\\S.*|^$',
  maxLength: 1024,
  description:
    'The value specified in a filtering condition. The <code>ComparatorValue</code> becomes the reference value when matching or evaluating data values in filtering and searching functions.',
})

export const SortOrderSchema = t.UnionEnum(['asc', 'dsc'], {
  description:
    '<p>The sort order specified in a listing condition. Possible values include the following:</p> <ul> <li> <p> <code>asc</code> - Present the information in ascending order (from A-Z).</p> </li> <li> <p> <code>dsc</code> - Present the information in descending order (from Z-A).</p> </li> </ul>',
  default: undefined,
})

export const PageLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeBatchPredictionsInputSchema = t.Object(
  {
    FilterVariable: t.Optional(t.Intersect([BatchPredictionFilterVariableSchema, t.Unknown()])),
    EQ: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    NE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeBatchPredictionsInput' },
)

export const RedshiftMetadataSchema = t.Object(
  {
    RedshiftDatabase: t.Optional(RedshiftDatabaseSchema),
    DatabaseUserName: t.Optional(RedshiftDatabaseUsernameSchema),
    SelectSqlQuery: t.Optional(t.Intersect([RedshiftSelectSqlQuerySchema, t.Unknown()])),
  },
  { description: 'Describes the <code>DataSource</code> details specific to Amazon Redshift.' },
)

export const EDPPipelineIdSchema = t.String({ minLength: 1, maxLength: 1024 })

export const RDSMetadataSchema = t.Object(
  {
    Database: t.Optional(t.Intersect([RDSDatabaseSchema, t.Unknown()])),
    DatabaseUserName: t.Optional(RDSDatabaseUsernameSchema),
    SelectSqlQuery: t.Optional(t.Intersect([RDSSelectSqlQuerySchema, t.Unknown()])),
    ResourceRole: t.Optional(t.Intersect([EDPResourceRoleSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([EDPServiceRoleSchema, t.Unknown()])),
    DataPipelineId: t.Optional(t.Intersect([EDPPipelineIdSchema, t.Unknown()])),
  },
  { description: 'The datasource details that are specific to Amazon RDS.' },
)

export const DataSourceSchema = t.Object(
  {
    DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    DataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    DataRearrangement: t.Optional(t.Intersect([DataRearrangementSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    DataSizeInBytes: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    NumberOfFiles: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    RedshiftMetadata: t.Optional(RedshiftMetadataSchema),
    RDSMetadata: t.Optional(RDSMetadataSchema),
    RoleARN: t.Optional(RoleARNSchema),
    ComputeStatistics: t.Optional(t.Intersect([ComputeStatisticsSchema, t.Unknown()])),
    ComputeTime: t.Optional(LongTypeSchema),
    FinishedAt: t.Optional(EpochTimeSchema),
    StartedAt: t.Optional(EpochTimeSchema),
  },
  {
    description:
      '<p> Represents the output of the <code>GetDataSource</code> operation. </p> <p> The content consists of the detailed metadata and data file information and the current status of the <code>DataSource</code>. </p>',
  },
)

export const DataSourcesSchema = t.Array(DataSourceSchema)

export const DescribeDataSourcesOutputSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the query results from a <a>DescribeDataSources</a> operation. The content is essentially a list of <code>DataSource</code>.',
  },
)

export const DataSourceFilterVariableSchema = t.UnionEnum(
  ['CreatedAt', 'LastUpdatedAt', 'Status', 'Name', 'DataLocationS3', 'IAMUser'],
  {
    description:
      '<p>A list of the variables to use in searching or filtering <code>DataSource</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul> <p> <b>Note:</b> The variable names should match the variable names in the <code>DataSource</code>.</p>',
    default: undefined,
  },
)

export const DescribeDataSourcesInputSchema = t.Object(
  {
    FilterVariable: t.Optional(t.Intersect([DataSourceFilterVariableSchema, t.Unknown()])),
    EQ: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    NE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeDataSourcesInput' },
)

export const PerformanceMetricsPropertyValueSchema = t.String()

export const PerformanceMetricsPropertiesSchema = t.Record(
  t.String(),
  PerformanceMetricsPropertyValueSchema,
)

export const PerformanceMetricsSchema = t.Object(
  { Properties: t.Optional(PerformanceMetricsPropertiesSchema) },
  {
    description:
      '<p>Measurements of how well the <code>MLModel</code> performed on known observations. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: The binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: The regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: The multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
  },
)

export const EvaluationSchema = t.Object(
  {
    EvaluationId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    EvaluationDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    PerformanceMetrics: t.Optional(t.Intersect([PerformanceMetricsSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(LongTypeSchema),
    FinishedAt: t.Optional(EpochTimeSchema),
    StartedAt: t.Optional(EpochTimeSchema),
  },
  {
    description:
      '<p> Represents the output of <code>GetEvaluation</code> operation. </p> <p>The content consists of the detailed metadata and data file information and the current status of the <code>Evaluation</code>.</p>',
  },
)

export const EvaluationsSchema = t.Array(EvaluationSchema)

export const DescribeEvaluationsOutputSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([EvaluationsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the query results from a <code>DescribeEvaluations</code> operation. The content is essentially a list of <code>Evaluation</code>.',
  },
)

export const EvaluationFilterVariableSchema = t.UnionEnum(
  [
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ],
  {
    description:
      '<p>A list of the variables to use in searching or filtering <code>Evaluation</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an evaluation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>Predictor</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in evaluation.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in evaluation. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
    default: undefined,
  },
)

export const DescribeEvaluationsInputSchema = t.Object(
  {
    FilterVariable: t.Optional(t.Intersect([EvaluationFilterVariableSchema, t.Unknown()])),
    EQ: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    NE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeEvaluationsInput' },
)

export const MLModelNameSchema = t.String({ maxLength: 1024 })

export const AlgorithmSchema = t.Literal('sgd', {
  description:
    '<p>The function used to train an <code>MLModel</code>. Training choices supported by Amazon ML include the following:</p> <ul> <li> <p> <code>SGD</code> - Stochastic Gradient Descent.</p> </li> <li> <p> <code>RandomForest</code> - Random forest of decision trees.</p> </li> </ul>',
})

export const ScoreThresholdSchema = t.Number({ format: 'float' })

export const MLModelSchema = t.Object(
  {
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    TrainingDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MLModelNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    SizeInBytes: t.Optional(LongTypeSchema),
    EndpointInfo: t.Optional(t.Intersect([RealtimeEndpointInfoSchema, t.Unknown()])),
    TrainingParameters: t.Optional(t.Intersect([TrainingParametersSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
    MLModelType: t.Optional(t.Intersect([MLModelTypeSchema, t.Unknown()])),
    ScoreThreshold: t.Optional(ScoreThresholdSchema),
    ScoreThresholdLastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(LongTypeSchema),
    FinishedAt: t.Optional(EpochTimeSchema),
    StartedAt: t.Optional(EpochTimeSchema),
  },
  {
    description:
      '<p> Represents the output of a <code>GetMLModel</code> operation. </p> <p>The content consists of the detailed metadata and the current status of the <code>MLModel</code>.</p>',
  },
)

export const MLModelsSchema = t.Array(MLModelSchema)

export const DescribeMLModelsOutputSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([MLModelsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>DescribeMLModels</code> operation. The content is essentially a list of <code>MLModel</code>.',
  },
)

export const MLModelFilterVariableSchema = t.UnionEnum(
  [
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'TrainingDataSourceId',
    'RealtimeEndpointStatus',
    'MLModelType',
    'Algorithm',
    'TrainingDataURI',
  ],
  { default: undefined },
)

export const DescribeMLModelsInputSchema = t.Object(
  {
    FilterVariable: t.Optional(t.Intersect([MLModelFilterVariableSchema, t.Unknown()])),
    EQ: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LT: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    GE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    LE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    NE: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([ComparatorValueSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeMLModelsInput' },
)

export const DescribeTagsOutputSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([TaggableResourceTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Amazon ML returns the following elements.' },
)

export const DescribeTagsInputSchema = t.Object(
  {
    ResourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([TaggableResourceTypeSchema, t.Unknown()]),
  },
  { title: 'DescribeTagsInput' },
)

export const PresignedS3UrlSchema = t.String()

export const GetBatchPredictionOutputSchema = t.Object(
  {
    BatchPredictionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    BatchPredictionDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    OutputUri: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    FinishedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    TotalRecordCount: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    InvalidRecordCount: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>GetBatchPrediction</code> operation and describes a <code>BatchPrediction</code>.',
  },
)

export const GetBatchPredictionInputSchema = t.Object(
  { BatchPredictionId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'GetBatchPredictionInput' },
)

export const GetDataSourceOutputSchema = t.Object(
  {
    DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    DataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    DataRearrangement: t.Optional(t.Intersect([DataRearrangementSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    DataSizeInBytes: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    NumberOfFiles: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    RedshiftMetadata: t.Optional(RedshiftMetadataSchema),
    RDSMetadata: t.Optional(RDSMetadataSchema),
    RoleARN: t.Optional(RoleARNSchema),
    ComputeStatistics: t.Optional(t.Intersect([ComputeStatisticsSchema, t.Unknown()])),
    ComputeTime: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    FinishedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    DataSourceSchema: t.Optional(t.Intersect([DataSchemaSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>GetDataSource</code> operation and describes a <code>DataSource</code>.',
  },
)

export const VerboseSchema = t.Boolean({
  description:
    'Specifies whether a describe operation should return exhaustive or abbreviated information.',
})

export const GetDataSourceInputSchema = t.Object(
  {
    DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Verbose: t.Optional(t.Intersect([VerboseSchema, t.Unknown()])),
  },
  { title: 'GetDataSourceInput' },
)

export const GetEvaluationOutputSchema = t.Object(
  {
    EvaluationId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    EvaluationDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    PerformanceMetrics: t.Optional(t.Intersect([PerformanceMetricsSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    FinishedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>GetEvaluation</code> operation and describes an <code>Evaluation</code>.',
  },
)

export const GetEvaluationInputSchema = t.Object(
  { EvaluationId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'GetEvaluationInput' },
)

export const GetMLModelOutputSchema = t.Object(
  {
    MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    TrainingDataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    CreatedByIamUser: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MLModelNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EntityStatusSchema, t.Unknown()])),
    SizeInBytes: t.Optional(LongTypeSchema),
    EndpointInfo: t.Optional(t.Intersect([RealtimeEndpointInfoSchema, t.Unknown()])),
    TrainingParameters: t.Optional(t.Intersect([TrainingParametersSchema, t.Unknown()])),
    InputDataLocationS3: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
    MLModelType: t.Optional(t.Intersect([MLModelTypeSchema, t.Unknown()])),
    ScoreThreshold: t.Optional(t.Intersect([ScoreThresholdSchema, t.Unknown()])),
    ScoreThresholdLastUpdatedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ComputeTime: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    FinishedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([EpochTimeSchema, t.Unknown()])),
    Recipe: t.Optional(t.Intersect([RecipeSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([DataSchemaSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>GetMLModel</code> operation, and provides detailed information about a <code>MLModel</code>.',
  },
)

export const GetMLModelInputSchema = t.Object(
  {
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Verbose: t.Optional(t.Intersect([VerboseSchema, t.Unknown()])),
  },
  { title: 'GetMLModelInput' },
)

export const LabelSchema = t.String({ minLength: 1 })

export const FloatLabelSchema = t.Number({ format: 'float' })

export const ScoreValueSchema = t.Number({ format: 'float' })

export const ScoreValuePerLabelMapSchema = t.Record(t.String(), ScoreValueSchema, {
  description: 'Provides the raw classification score corresponding to each label.',
})

export const DetailsValueSchema = t.String({ minLength: 1 })

export const DetailsMapSchema = t.Record(t.String(), DetailsValueSchema, {
  description: 'Provides any additional details regarding the prediction.',
})

export const PredictionSchema = t.Object(
  {
    predictedLabel: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    predictedValue: t.Optional(t.Intersect([FloatLabelSchema, t.Unknown()])),
    predictedScores: t.Optional(ScoreValuePerLabelMapSchema),
    details: t.Optional(DetailsMapSchema),
  },
  {
    description:
      '<p>The output from a <code>Predict</code> operation: </p> <ul> <li> <p> <code>Details</code> - Contains the following attributes: <code>DetailsAttributes.PREDICTIVE_MODEL_TYPE - REGRESSION | BINARY | MULTICLASS</code> <code>DetailsAttributes.ALGORITHM - SGD</code> </p> </li> <li> <p> <code>PredictedLabel</code> - Present for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code> request. </p> </li> <li> <p> <code>PredictedScores</code> - Contains the raw classification score corresponding to each label. </p> </li> <li> <p> <code>PredictedValue</code> - Present for a <code>REGRESSION</code> <code>MLModel</code> request. </p> </li> </ul>',
  },
)

export const PredictOutputSchema = t.Object({ Prediction: t.Optional(PredictionSchema) })

export const VariableValueSchema = t.String({
  description:
    "The value of a variable. Currently it's used to specify values of the target value, weights, and tag variables and for filtering variable values.",
})

export const RecordSchema = t.Record(t.String(), VariableValueSchema, {
  description: 'A map of variable name-value pairs that represent an observation.',
})

export const PredictInputSchema = t.Object(
  {
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Record: RecordSchema,
    PredictEndpoint: VipURLSchema,
  },
  { title: 'PredictInput' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const PredictorNotMountedExceptionSchema = t.Unknown()

export const UpdateBatchPredictionOutputSchema = t.Object(
  { BatchPredictionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of an <code>UpdateBatchPrediction</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  },
)

export const UpdateBatchPredictionInputSchema = t.Object(
  {
    BatchPredictionId: t.Intersect([EntityIdSchema, t.Unknown()]),
    BatchPredictionName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'UpdateBatchPredictionInput' },
)

export const UpdateDataSourceOutputSchema = t.Object(
  { DataSourceId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of an <code>UpdateDataSource</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  },
)

export const UpdateDataSourceInputSchema = t.Object(
  {
    DataSourceId: t.Intersect([EntityIdSchema, t.Unknown()]),
    DataSourceName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'UpdateDataSourceInput' },
)

export const UpdateEvaluationOutputSchema = t.Object(
  { EvaluationId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of an <code>UpdateEvaluation</code> operation.</p> <p>You can see the updated content by using the <code>GetEvaluation</code> operation.</p>',
  },
)

export const UpdateEvaluationInputSchema = t.Object(
  {
    EvaluationId: t.Intersect([EntityIdSchema, t.Unknown()]),
    EvaluationName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'UpdateEvaluationInput' },
)

export const UpdateMLModelOutputSchema = t.Object(
  { MLModelId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])) },
  {
    description:
      '<p>Represents the output of an <code>UpdateMLModel</code> operation.</p> <p>You can see the updated content by using the <code>GetMLModel</code> operation.</p>',
  },
)

export const UpdateMLModelInputSchema = t.Object(
  {
    MLModelId: t.Intersect([EntityIdSchema, t.Unknown()]),
    MLModelName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ScoreThreshold: t.Optional(t.Intersect([ScoreThresholdSchema, t.Unknown()])),
  },
  { title: 'UpdateMLModelInput' },
)

export const DetailsAttributesSchema = t.UnionEnum(['PredictiveModelType', 'Algorithm'], {
  description:
    '<p>Contains the key values of <code>DetailsMap</code>:</p> <ul> <li> <p> <code>PredictiveModelType</code> - Indicates the type of the <code>MLModel</code>.</p> </li> <li> <p> <code>Algorithm</code> - Indicates the algorithm that was used for the <code>MLModel</code>.</p> </li> </ul>',
  default: undefined,
})

export const PerformanceMetricsPropertyKeySchema = t.String()

export const VariableNameSchema = t.String({
  description:
    "The name of a variable. Currently it's used to specify the name of the target value, label, weight, and tags.",
})
