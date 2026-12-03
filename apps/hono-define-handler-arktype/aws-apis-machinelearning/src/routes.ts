import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EntityIdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EntityId = typeof EntityIdSchema.infer

export const TaggableResourceTypeSchema = type(
  "'BatchPrediction' | 'DataSource' | 'Evaluation' | 'MLModel'",
)

export type TaggableResourceType = typeof TaggableResourceTypeSchema.infer

export const AddTagsOutputSchema = type({
  'ResourceId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the ML object that was tagged.'),
  ),
  'ResourceType?': type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the ML object that was tagged.'),
  ),
}).describe('Amazon ML returns the following elements.')

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'A unique identifier for the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'An optional string, typically used to describe or define the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
    ),
  ),
}).describe('A custom key-value pair associated with an ML object, such as an ML model.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] <= 100'))

export type TagList = typeof TagListSchema.infer

export const AddTagsInputSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The key-value pairs to use to create tags. If you specify a key without specifying a value, Amazon ML creates a tag with the specified key and a value of null.',
    ),
  ),
  ResourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the ML object to tag. For example, <code>exampleModelId</code>.',
    ),
  ),
  ResourceType: type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the ML object to tag.'),
  ),
})

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const InvalidTagExceptionSchema = type('unknown')

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const TagLimitExceededExceptionSchema = type('unknown')

export type TagLimitExceededException = typeof TagLimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const CreateBatchPredictionOutputSchema = type({
  'BatchPredictionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value is identical to the value of the <code>BatchPredictionId</code> in the request.',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateBatchPrediction</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateBatchPrediction</code> operation is asynchronous. You can poll for status updates by using the <code>&gt;GetBatchPrediction</code> operation and checking the <code>Status</code> parameter of the result. </p>',
)

export type CreateBatchPredictionOutput = typeof CreateBatchPredictionOutputSchema.infer

export const EntityNameSchema = type('string')
  .and(/.*\S.*|^$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('A user-supplied name or description of the Amazon ML resource.')

export type EntityName = typeof EntityNameSchema.infer

export const S3UrlSchema = type('string')
  .and(/s3:\/\/([^\/]+)(\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('A reference to a file or bucket on Amazon Simple Storage Service (Amazon S3).')

export type S3Url = typeof S3UrlSchema.infer

export const CreateBatchPredictionInputSchema = type({
  BatchPredictionId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
    ),
  ),
  'BatchPredictionName?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>BatchPrediction</code>. <code>BatchPredictionName</code> can only use the UTF-8 character set.',
    ),
  ),
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>MLModel</code> that will generate predictions for the group of observations. ',
    ),
  ),
  BatchPredictionDataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
    ),
  ),
  OutputUri: type(S3UrlSchema).and(
    type('unknown').describe(
      "<p>The location of an Amazon Simple Storage Service (Amazon S3) bucket or directory to store the batch prediction results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.</p> <p>Amazon ML needs permissions to store and retrieve the logs on your behalf. For information about how to set permissions, see the <a href=\"https://docs.aws.amazon.com/machine-learning/latest/dg\">Amazon Machine Learning Developer Guide</a>.</p>",
    ),
  ),
})

export type CreateBatchPredictionInput = typeof CreateBatchPredictionInputSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const CreateDataSourceFromRDSOutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateDataSourceFromRDS</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRDS</code>&gt; operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. You can inspect the <code>Message</code> when <code>Status</code> shows up as <code>FAILED</code>. You can also check the progress of the copy operation by going to the <code>DataPipeline</code> console and looking up the pipeline using the <code>pipelineId </code> from the describe call.</p>',
)

export type CreateDataSourceFromRDSOutput = typeof CreateDataSourceFromRDSOutputSchema.infer

export const RDSInstanceIdentifierSchema = type('string')
  .and(/[a-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .describe('Identifier of RDS DB Instances.')

export type RDSInstanceIdentifier = typeof RDSInstanceIdentifierSchema.infer

export const RDSDatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The name of a database hosted on an RDS DB instance.')

export type RDSDatabaseName = typeof RDSDatabaseNameSchema.infer

export const RDSDatabaseSchema = type({
  InstanceIdentifier: type(RDSInstanceIdentifierSchema).and(
    type('unknown').describe('The ID of an RDS DB instance.'),
  ),
  DatabaseName: RDSDatabaseNameSchema,
}).describe('The database details of an Amazon RDS database.')

export type RDSDatabase = typeof RDSDatabaseSchema.infer

export const RDSSelectSqlQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16777216 || ctx.mustBe('at most 16777216 characters'))
  .describe(
    'The SQL query to be executed against the Amazon RDS database. The SQL query should be valid for the Amazon RDS type being used.',
  )

export type RDSSelectSqlQuery = typeof RDSSelectSqlQuerySchema.infer

export const RDSDatabaseUsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'The username to be used by Amazon ML to connect to database on an Amazon RDS instance. The username should have sufficient permissions to execute an <code>RDSSelectSqlQuery</code> query.',
  )

export type RDSDatabaseUsername = typeof RDSDatabaseUsernameSchema.infer

export const RDSDatabasePasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'The password to be used by Amazon ML to connect to a database on an RDS DB instance. The password should have sufficient permissions to execute the <code>RDSSelectQuery</code> query.',
  )

export type RDSDatabasePassword = typeof RDSDatabasePasswordSchema.infer

export const RDSDatabaseCredentialsSchema = type({
  Username: RDSDatabaseUsernameSchema,
  Password: RDSDatabasePasswordSchema,
}).describe('The database credentials to connect to a database on an RDS DB instance.')

export type RDSDatabaseCredentials = typeof RDSDatabaseCredentialsSchema.infer

export const DataRearrangementSchema = type('string')

export type DataRearrangement = typeof DataRearrangementSchema.infer

export const DataSchemaSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'))
  .describe(
    '<p>The schema of a <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>. The DataSource schema is expressed in JSON format.</p> <p> <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>{ "version": "1.0", "recordAnnotationFieldName": "F1", "recordWeightFieldName": "F2", "targetFieldName": "F3", "dataFormat": "CSV", "dataFileContainsHeader": true, "variables": [ { "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ], "excludedVariableNames": [ "F6" ] }</p>',
  )

export type DataSchema = typeof DataSchemaSchema.infer

export const EDPResourceRoleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EDPResourceRole = typeof EDPResourceRoleSchema.infer

export const EDPServiceRoleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EDPServiceRole = typeof EDPServiceRoleSchema.infer

export const EDPSubnetIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EDPSubnetId = typeof EDPSubnetIdSchema.infer

export const EDPSecurityGroupIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EDPSecurityGroupId = typeof EDPSecurityGroupIdSchema.infer

export const EDPSecurityGroupIdsSchema = type(EDPSecurityGroupIdSchema).array()

export type EDPSecurityGroupIds = typeof EDPSecurityGroupIdsSchema.infer

export const RDSDataSpecSchema = type({
  DatabaseInformation: type(RDSDatabaseSchema).and(
    type('unknown').describe(
      'Describes the <code>DatabaseName</code> and <code>InstanceIdentifier</code> of an Amazon RDS database.',
    ),
  ),
  SelectSqlQuery: type(RDSSelectSqlQuerySchema).and(
    type('unknown').describe(
      'The query that is used to retrieve the observation data for the <code>DataSource</code>.',
    ),
  ),
  DatabaseCredentials: type(RDSDatabaseCredentialsSchema).and(
    type('unknown').describe(
      'The AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon RDS database.',
    ),
  ),
  S3StagingLocation: type(S3UrlSchema).and(
    type('unknown').describe(
      'The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.',
    ),
  ),
  'DataRearrangement?': type(DataRearrangementSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
    ),
  ),
  'DataSchema?': type(DataSchemaSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represents the schema for an Amazon RDS <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
    ),
  ),
  'DataSchemaUri?': type(S3UrlSchema).and(
    type('unknown').describe('The Amazon S3 location of the <code>DataSchema</code>. '),
  ),
  ResourceRole: type(EDPResourceRoleSchema).and(
    type('unknown').describe(
      'The role (DataPipelineDefaultResourceRole) assumed by an Amazon Elastic Compute Cloud (Amazon EC2) instance to carry out the copy operation from Amazon RDS to an Amazon S3 task. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
    ),
  ),
  ServiceRole: type(EDPServiceRoleSchema).and(
    type('unknown').describe(
      'The role (DataPipelineDefaultRole) assumed by AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
    ),
  ),
  SubnetId: type(EDPSubnetIdSchema).and(
    type('unknown').describe(
      'The subnet ID to be used to access a VPC-based RDS DB instance. This attribute is used by Data Pipeline to carry out the copy task from Amazon RDS to Amazon S3.',
    ),
  ),
  SecurityGroupIds: type(EDPSecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The security group IDs to be used to access a VPC-based RDS DB instance. Ensure that there are appropriate ingress rules set up to allow access to the RDS DB instance. This attribute is used by Data Pipeline to carry out the copy operation from Amazon RDS to an Amazon S3 task.',
    ),
  ),
}).describe(
  'The data specification of an Amazon Relational Database Service (Amazon RDS) <code>DataSource</code>.',
)

export type RDSDataSpec = typeof RDSDataSpecSchema.infer

export const RoleARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 110 || ctx.mustBe('at most 110 characters'))
  .describe(
    'The Amazon Resource Name (ARN) of an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html#roles-about-termsandconcepts">AWS IAM Role</a>, such as the following: arn:aws:iam::account:role/rolename. ',
  )

export type RoleARN = typeof RoleARNSchema.infer

export const ComputeStatisticsSchema = type('boolean')

export type ComputeStatistics = typeof ComputeStatisticsSchema.infer

export const CreateDataSourceFromRDSInputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>DataSource</code>. Typically, an Amazon Resource Number (ARN) becomes the ID for a <code>DataSource</code>.',
    ),
  ),
  'DataSourceName?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>DataSource</code>.'),
  ),
  RDSData: type(RDSDataSpecSchema).and(
    type('unknown').describe(
      '<p>The data specification of an Amazon RDS <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon RDS database.</p> </li> <li> <p> <code>InstanceIdentifier </code> - A unique identifier for the Amazon RDS database instance.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon RDS database.</p> </li> <li> <p>ResourceRole - A role (DataPipelineDefaultResourceRole) assumed by an EC2 instance to carry out the copy task from Amazon RDS to Amazon Simple Storage Service (Amazon S3). For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>ServiceRole - A role (DataPipelineDefaultRole) assumed by the AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>SecurityInfo - The security information to use to access an RDS DB instance. You need to set up appropriate ingress rules for the security entity IDs provided to allow access to the Amazon RDS instance. Specify a [<code>SubnetId</code>, <code>SecurityGroupIds</code>] pair for a VPC-based RDS DB instance.</p> </li> <li> <p>SelectSqlQuery - A query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The role that Amazon ML assumes on behalf of the user to create and activate a data pipeline in the user's account and copy data using the <code>SelectSqlQuery</code> query from Amazon RDS to Amazon S3.</p> <p/>",
    ),
  ),
  'ComputeStatistics?': type(ComputeStatisticsSchema).and(
    type('unknown').describe(
      'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training. ',
    ),
  ),
})

export type CreateDataSourceFromRDSInput = typeof CreateDataSourceFromRDSInputSchema.infer

export const CreateDataSourceFromRedshiftOutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateDataSourceFromRedshift</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRedshift</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
)

export type CreateDataSourceFromRedshiftOutput =
  typeof CreateDataSourceFromRedshiftOutputSchema.infer

export const RedshiftDatabaseNameSchema = type('string')
  .and(/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The name of a database hosted on an Amazon Redshift cluster.')

export type RedshiftDatabaseName = typeof RedshiftDatabaseNameSchema.infer

export const RedshiftClusterIdentifierSchema = type('string')
  .and(/[a-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .describe('The ID of an Amazon Redshift cluster.')

export type RedshiftClusterIdentifier = typeof RedshiftClusterIdentifierSchema.infer

export const RedshiftDatabaseSchema = type({
  DatabaseName: RedshiftDatabaseNameSchema,
  ClusterIdentifier: RedshiftClusterIdentifierSchema,
}).describe('Describes the database details required to connect to an Amazon Redshift database.')

export type RedshiftDatabase = typeof RedshiftDatabaseSchema.infer

export const RedshiftSelectSqlQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16777216 || ctx.mustBe('at most 16777216 characters'))
  .describe(
    ' Describes the SQL query to execute on the Amazon Redshift database. The SQL query should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_SELECT_synopsis.html">SELECT</a>. ',
  )

export type RedshiftSelectSqlQuery = typeof RedshiftSelectSqlQuerySchema.infer

export const RedshiftDatabaseUsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A username to be used by Amazon Machine Learning (Amazon ML)to connect to a database on an Amazon Redshift cluster. The username should have sufficient permissions to execute the <code>RedshiftSelectSqlQuery</code> query. The username should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  )

export type RedshiftDatabaseUsername = typeof RedshiftDatabaseUsernameSchema.infer

export const RedshiftDatabasePasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'A password to be used by Amazon ML to connect to a database on an Amazon Redshift cluster. The password should have sufficient permissions to execute a <code>RedshiftSelectSqlQuery</code> query. The password should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  )

export type RedshiftDatabasePassword = typeof RedshiftDatabasePasswordSchema.infer

export const RedshiftDatabaseCredentialsSchema = type({
  Username: RedshiftDatabaseUsernameSchema,
  Password: RedshiftDatabasePasswordSchema,
}).describe(
  'Describes the database credentials for connecting to a database on an Amazon Redshift cluster.',
)

export type RedshiftDatabaseCredentials = typeof RedshiftDatabaseCredentialsSchema.infer

export const RedshiftDataSpecSchema = type({
  DatabaseInformation: type(RedshiftDatabaseSchema).and(
    type('unknown').describe(
      'Describes the <code>DatabaseName</code> and <code>ClusterIdentifier</code> for an Amazon Redshift <code>DataSource</code>.',
    ),
  ),
  SelectSqlQuery: type(RedshiftSelectSqlQuerySchema).and(
    type('unknown').describe(
      'Describes the SQL Query to execute on an Amazon Redshift database for an Amazon Redshift <code>DataSource</code>.',
    ),
  ),
  DatabaseCredentials: type(RedshiftDatabaseCredentialsSchema).and(
    type('unknown').describe(
      'Describes AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon Redshift database.',
    ),
  ),
  S3StagingLocation: type(S3UrlSchema).and(
    type('unknown').describe(
      'Describes an Amazon S3 location to store the result set of the <code>SelectSqlQuery</code> query.',
    ),
  ),
  'DataRearrangement?': type(DataRearrangementSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
    ),
  ),
  'DataSchema?': type(DataSchemaSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represents the schema for an Amazon Redshift <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
    ),
  ),
  'DataSchemaUri?': type(S3UrlSchema).and(
    type('unknown').describe(
      'Describes the schema location for an Amazon Redshift <code>DataSource</code>.',
    ),
  ),
}).describe('Describes the data specification of an Amazon Redshift <code>DataSource</code>.')

export type RedshiftDataSpec = typeof RedshiftDataSpecSchema.infer

export const CreateDataSourceFromRedshiftInputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
    ),
  ),
  'DataSourceName?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>DataSource</code>. ',
    ),
  ),
  DataSpec: type(RedshiftDataSpecSchema).and(
    type('unknown').describe(
      '<p>The data specification of an Amazon Redshift <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon Redshift database.</p> </li> <li> <p> <code> ClusterIdentifier</code> - The unique ID for the Amazon Redshift cluster.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - The AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon Redshift database.</p> </li> <li> <p>SelectSqlQuery - The query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon Simple Storage Service (Amazon S3) location for staging Amazon Redshift data. The data retrieved from Amazon Redshift using the <code>SelectSqlQuery</code> query is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>DataSource</code>.</p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>A fully specified role Amazon Resource Name (ARN). Amazon ML assumes the role on behalf of the user to create the following:</p> <ul> <li> <p>A security group to allow Amazon ML to execute the <code>SelectSqlQuery</code> query on an Amazon Redshift cluster</p> </li> <li> <p>An Amazon S3 bucket policy to grant Amazon ML read/write permissions on the <code>S3StagingLocation</code> </p> </li> </ul>',
    ),
  ),
  'ComputeStatistics?': type(ComputeStatisticsSchema).and(
    type('unknown').describe(
      'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code>DataSource</code> needs to be used for <code>MLModel</code> training.',
    ),
  ),
})

export type CreateDataSourceFromRedshiftInput = typeof CreateDataSourceFromRedshiftInputSchema.infer

export const CreateDataSourceFromS3OutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateDataSourceFromS3</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromS3</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
)

export type CreateDataSourceFromS3Output = typeof CreateDataSourceFromS3OutputSchema.infer

export const S3DataSpecSchema = type({
  DataLocationS3: type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file(s) used by a <code>DataSource</code>. The URI specifies a data file or an Amazon Simple Storage Service (Amazon S3) directory or bucket containing data files.',
    ),
  ),
  'DataRearrangement?': type(DataRearrangementSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
    ),
  ),
  'DataSchema?': type(DataSchemaSchema).and(
    type('unknown').describe(
      '<p> A JSON string that represents the schema for an Amazon S3 <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
    ),
  ),
  'DataSchemaLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'Describes the schema location in Amazon S3. You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.',
    ),
  ),
}).describe(' Describes the data specification of a <code>DataSource</code>.')

export type S3DataSpec = typeof S3DataSpecSchema.infer

export const CreateDataSourceFromS3InputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied identifier that uniquely identifies the <code>DataSource</code>. ',
    ),
  ),
  'DataSourceName?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>DataSource</code>. ',
    ),
  ),
  DataSpec: type(S3DataSpecSchema).and(
    type('unknown').describe(
      '<p>The data specification of a <code>DataSource</code>:</p> <ul> <li> <p>DataLocationS3 - The Amazon S3 location of the observation data.</p> </li> <li> <p>DataSchemaLocationS3 - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
    ),
  ),
  'ComputeStatistics?': type(ComputeStatisticsSchema).and(
    type('unknown').describe(
      'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training.',
    ),
  ),
})

export type CreateDataSourceFromS3Input = typeof CreateDataSourceFromS3InputSchema.infer

export const CreateEvaluationOutputSchema = type({
  'EvaluationId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateEvaluation</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p> <code>CreateEvaluation</code> operation is asynchronous. You can poll for status updates by using the <code>GetEvcaluation</code> operation and checking the <code>Status</code> parameter. </p>',
)

export type CreateEvaluationOutput = typeof CreateEvaluationOutputSchema.infer

export const CreateEvaluationInputSchema = type({
  EvaluationId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>Evaluation</code>.',
    ),
  ),
  'EvaluationName?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>Evaluation</code>.'),
  ),
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the <code>MLModel</code> to evaluate.</p> <p>The schema used in creating the <code>MLModel</code> must match the schema of the <code>DataSource</code> used in the <code>Evaluation</code>.</p>',
    ),
  ),
  EvaluationDataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DataSource</code> for the evaluation. The schema of the <code>DataSource</code> must match the schema used to create the <code>MLModel</code>.',
    ),
  ),
})

export type CreateEvaluationInput = typeof CreateEvaluationInputSchema.infer

export const CreateMLModelOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request. ',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>CreateMLModel</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateMLModel</code> operation is asynchronous. You can poll for status updates by using the <code>GetMLModel</code> operation and checking the <code>Status</code> parameter. </p>',
)

export type CreateMLModelOutput = typeof CreateMLModelOutputSchema.infer

export const MLModelTypeSchema = type("'REGRESSION' | 'BINARY' | 'MULTICLASS'")

export type MLModelType = typeof MLModelTypeSchema.infer

export const StringTypeSchema = type('string').describe('String type.')

export type StringType = typeof StringTypeSchema.infer

export const TrainingParametersSchema = type({ '[string]': StringTypeSchema })

export type TrainingParameters = typeof TrainingParametersSchema.infer

export const RecipeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131071 || ctx.mustBe('at most 131071 characters'),
)

export type Recipe = typeof RecipeSchema.infer

export const CreateMLModelInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
    ),
  ),
  'MLModelName?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>MLModel</code>.'),
  ),
  MLModelType: type(MLModelTypeSchema).and(
    type('unknown').describe(
      '<p>The category of supervised learning that this <code>MLModel</code> will address. Choose from the following types:</p> <ul> <li> <p>Choose <code>REGRESSION</code> if the <code>MLModel</code> will be used to predict a numeric value.</p> </li> <li> <p>Choose <code>BINARY</code> if the <code>MLModel</code> result has two possible values.</p> </li> <li> <p>Choose <code>MULTICLASS</code> if the <code>MLModel</code> result has a limited number of values.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>.</p>',
    ),
  ),
  'Parameters?': type(TrainingParametersSchema).and(
    type('unknown').describe(
      "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
    ),
  ),
  TrainingDataSourceId: type(EntityIdSchema).and(
    type('unknown').describe('The <code>DataSource</code> that points to the training data.'),
  ),
  'Recipe?': type(RecipeSchema).and(
    type('unknown').describe(
      "The data recipe for creating the <code>MLModel</code>. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
    ),
  ),
  'RecipeUri?': type(S3UrlSchema).and(
    type('unknown').describe(
      "The Amazon Simple Storage Service (Amazon S3) location and file name that contains the <code>MLModel</code> recipe. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
    ),
  ),
})

export type CreateMLModelInput = typeof CreateMLModelInputSchema.infer

export const IntegerTypeSchema = type('number.integer').describe(
  'Integer type that is a 32-bit signed number.',
)

export type IntegerType = typeof IntegerTypeSchema.infer

export const EpochTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('A timestamp represented in epoch time.')

export type EpochTime = typeof EpochTimeSchema.infer

export const VipURLSchema = type('string')
  .and(/https:\/\/[a-zA-Z0-9-.]*\.amazon(aws)?\.com[\/]?/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type VipURL = typeof VipURLSchema.infer

export const RealtimeEndpointStatusSchema = type("'NONE' | 'READY' | 'UPDATING' | 'FAILED'")

export type RealtimeEndpointStatus = typeof RealtimeEndpointStatusSchema.infer

export const RealtimeEndpointInfoSchema = type({
  'PeakRequestsPerSecond?': type(IntegerTypeSchema).and(
    type('unknown').describe(
      ' The maximum processing rate for the real-time endpoint for <code>MLModel</code>, measured in incoming requests per second.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the request to create the real-time endpoint for the <code>MLModel</code> was received. The time is expressed in epoch time.',
    ),
  ),
  'EndpointUrl?': type(VipURLSchema).and(
    type('unknown').describe(
      '<p>The URI that specifies where to send real-time prediction requests for the <code>MLModel</code>.</p> <p> <b>Note:</b> The application must wait until the real-time endpoint is ready before using this URI.</p>',
    ),
  ),
  'EndpointStatus?': type(RealtimeEndpointStatusSchema).and(
    type('unknown').describe(
      '<p> The current status of the real-time endpoint for the <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>NONE</code> - Endpoint does not exist or was previously deleted.</p> </li> <li> <p> <code>READY</code> - Endpoint is ready to be used for real-time predictions.</p> </li> <li> <p> <code>UPDATING</code> - Updating/creating the endpoint. </p> </li> </ul>',
    ),
  ),
}).describe(' Describes the real-time endpoint information for an <code>MLModel</code>.')

export type RealtimeEndpointInfo = typeof RealtimeEndpointInfoSchema.infer

export const CreateRealtimeEndpointOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
    ),
  ),
  'RealtimeEndpointInfo?': type(RealtimeEndpointInfoSchema).and(
    type('unknown').describe('The endpoint information of the <code>MLModel</code> '),
  ),
}).describe(
  '<p>Represents the output of an <code>CreateRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>.</p> <p> <b>Note:</b> The endpoint information includes the URI of the <code>MLModel</code>; that is, the location to send online prediction requests for the specified <code>MLModel</code>.</p>',
)

export type CreateRealtimeEndpointOutput = typeof CreateRealtimeEndpointOutputSchema.infer

export const CreateRealtimeEndpointInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>MLModel</code> during creation.'),
  ),
})

export type CreateRealtimeEndpointInput = typeof CreateRealtimeEndpointInputSchema.infer

export const DeleteBatchPredictionOutputSchema = type({
  'BatchPredictionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>DeleteBatchPrediction</code> operation.</p> <p>You can use the <code>GetBatchPrediction</code> operation and check the value of the <code>Status</code> parameter to see whether a <code>BatchPrediction</code> is marked as <code>DELETED</code>.</p>',
)

export type DeleteBatchPredictionOutput = typeof DeleteBatchPredictionOutputSchema.infer

export const DeleteBatchPredictionInputSchema = type({
  BatchPredictionId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
    ),
  ),
})

export type DeleteBatchPredictionInput = typeof DeleteBatchPredictionInputSchema.infer

export const DeleteDataSourceOutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
    ),
  ),
}).describe(' Represents the output of a <code>DeleteDataSource</code> operation.')

export type DeleteDataSourceOutput = typeof DeleteDataSourceOutputSchema.infer

export const DeleteDataSourceInputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
    ),
  ),
})

export type DeleteDataSourceInput = typeof DeleteDataSourceInputSchema.infer

export const DeleteEvaluationOutputSchema = type({
  'EvaluationId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
    ),
  ),
}).describe(
  '<p> Represents the output of a <code>DeleteEvaluation</code> operation. The output indicates that Amazon Machine Learning (Amazon ML) received the request.</p> <p>You can use the <code>GetEvaluation</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>Evaluation</code> is marked as <code>DELETED</code>.</p>',
)

export type DeleteEvaluationOutput = typeof DeleteEvaluationOutputSchema.infer

export const DeleteEvaluationInputSchema = type({
  EvaluationId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>Evaluation</code> to delete.',
    ),
  ),
})

export type DeleteEvaluationInput = typeof DeleteEvaluationInputSchema.infer

export const DeleteMLModelOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelID</code> in the request.',
    ),
  ),
}).describe(
  '<p>Represents the output of a <code>DeleteMLModel</code> operation.</p> <p>You can use the <code>GetMLModel</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>MLModel</code> is marked as <code>DELETED</code>.</p>',
)

export type DeleteMLModelOutput = typeof DeleteMLModelOutputSchema.infer

export const DeleteMLModelInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
    ),
  ),
})

export type DeleteMLModelInput = typeof DeleteMLModelInputSchema.infer

export const DeleteRealtimeEndpointOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
    ),
  ),
  'RealtimeEndpointInfo?': type(RealtimeEndpointInfoSchema).and(
    type('unknown').describe('The endpoint information of the <code>MLModel</code> '),
  ),
}).describe(
  '<p>Represents the output of an <code>DeleteRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>. </p>',
)

export type DeleteRealtimeEndpointOutput = typeof DeleteRealtimeEndpointOutputSchema.infer

export const DeleteRealtimeEndpointInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>MLModel</code> during creation.'),
  ),
})

export type DeleteRealtimeEndpointInput = typeof DeleteRealtimeEndpointInputSchema.infer

export const DeleteTagsOutputSchema = type({
  'ResourceId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the ML object from which tags were deleted.'),
  ),
  'ResourceType?': type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the ML object from which tags were deleted.'),
  ),
}).describe('Amazon ML returns the following elements.')

export type DeleteTagsOutput = typeof DeleteTagsOutputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('unknown[] <= 100'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const DeleteTagsInputSchema = type({
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('One or more tags to delete.')),
  ResourceId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the tagged ML object. For example, <code>exampleModelId</code>.',
    ),
  ),
  ResourceType: type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the tagged ML object.'),
  ),
})

export type DeleteTagsInput = typeof DeleteTagsInputSchema.infer

export const AwsUserArnSchema = type('string')
  .and(/arn:aws:iam::[0-9]+:((user\/.+)|(root))/)
  .describe(
    'An Amazon Web Service (AWS) user account identifier. The account identifier can be an AWS root account or an AWS Identity and Access Management (IAM) user.',
  )

export type AwsUserArn = typeof AwsUserArnSchema.infer

export const EntityStatusSchema = type(
  "'PENDING' | 'INPROGRESS' | 'FAILED' | 'COMPLETED' | 'DELETED'",
).describe(
  '<p>Object status with the following possible values:</p> <ul> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>INPROGRESS</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
)

export type EntityStatus = typeof EntityStatusSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .describe('Description of the most recent details about an object.')

export type Message = typeof MessageSchema.infer

export const LongTypeSchema = type('number.integer').describe(
  'Long integer type that is a 64-bit signed number.',
)

export type LongType = typeof LongTypeSchema.infer

export const BatchPredictionSchema = type({
  'BatchPredictionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request. ',
    ),
  ),
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
    ),
  ),
  'BatchPredictionDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
    ),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>BatchPrediction</code>.',
    ),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the <code>BatchPrediction</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate predictions for a batch of observations.</p> </li> <li> <p> <code>INPROGRESS</code> - The process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'OutputUri?': type(S3UrlSchema).and(
    type('unknown').describe(
      "The location of an Amazon S3 bucket or directory to receive the operation results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.",
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about processing the batch prediction request.',
    ),
  ),
  'ComputeTime?': LongTypeSchema,
  'FinishedAt?': EpochTimeSchema,
  'StartedAt?': EpochTimeSchema,
  'TotalRecordCount?': LongTypeSchema,
  'InvalidRecordCount?': LongTypeSchema,
}).describe(
  '<p> Represents the output of a <code>GetBatchPrediction</code> operation.</p> <p> The content consists of the detailed metadata, the status, and the data file information of a <code>Batch Prediction</code>.</p>',
)

export type BatchPrediction = typeof BatchPredictionSchema.infer

export const BatchPredictionsSchema = type(BatchPredictionSchema).array()

export type BatchPredictions = typeof BatchPredictionsSchema.infer

export const DescribeBatchPredictionsOutputSchema = type({
  'Results?': type(BatchPredictionsSchema).and(
    type('unknown').describe(
      'A list of <code>BatchPrediction</code> objects that meet the search criteria. ',
    ),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The ID of the next page in the paginated results that indicates at least one more page follows.',
    ),
  ),
}).describe(
  'Represents the output of a <code>DescribeBatchPredictions</code> operation. The content is essentially a list of <code>BatchPrediction</code>s.',
)

export type DescribeBatchPredictionsOutput = typeof DescribeBatchPredictionsOutputSchema.infer

export const BatchPredictionFilterVariableSchema = type(
  "'CreatedAt' | 'LastUpdatedAt' | 'Status' | 'Name' | 'IAMUser' | 'MLModelId' | 'DataSourceId' | 'DataURI'",
).describe(
  '<p>A list of the variables to use in searching or filtering <code>BatchPrediction</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>BatchPrediction</code> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
)

export type BatchPredictionFilterVariable = typeof BatchPredictionFilterVariableSchema.infer

export const ComparatorValueSchema = type('string')
  .and(/.*\S.*|^$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe(
    'The value specified in a filtering condition. The <code>ComparatorValue</code> becomes the reference value when matching or evaluating data values in filtering and searching functions.',
  )

export type ComparatorValue = typeof ComparatorValueSchema.infer

export const SortOrderSchema = type("'asc' | 'dsc'").describe(
  '<p>The sort order specified in a listing condition. Possible values include the following:</p> <ul> <li> <p> <code>asc</code> - Present the information in ascending order (from A-Z).</p> </li> <li> <p> <code>dsc</code> - Present the information in descending order (from Z-A).</p> </li> </ul>',
)

export type SortOrder = typeof SortOrderSchema.infer

export const PageLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type PageLimit = typeof PageLimitSchema.infer

export const DescribeBatchPredictionsInputSchema = type({
  'FilterVariable?': type(BatchPredictionFilterVariableSchema).and(
    type('unknown').describe(
      '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
    ),
  ),
  'EQ?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
    ),
  ),
  'GT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
    ),
  ),
  'LT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
    ),
  ),
  'GE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
    ),
  ),
  'LE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
    ),
  ),
  'NE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
    ),
  ),
  'Prefix?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
    ),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe('An ID of the page in the paginated results.'),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe(
      'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
    ),
  ),
})

export type DescribeBatchPredictionsInput = typeof DescribeBatchPredictionsInputSchema.infer

export const RedshiftMetadataSchema = type({
  'RedshiftDatabase?': RedshiftDatabaseSchema,
  'DatabaseUserName?': RedshiftDatabaseUsernameSchema,
  'SelectSqlQuery?': type(RedshiftSelectSqlQuerySchema).and(
    type('unknown').describe(
      ' The SQL query that is specified during <a>CreateDataSourceFromRedshift</a>. Returns only if <code>Verbose</code> is true in GetDataSourceInput. ',
    ),
  ),
}).describe('Describes the <code>DataSource</code> details specific to Amazon Redshift.')

export type RedshiftMetadata = typeof RedshiftMetadataSchema.infer

export const EDPPipelineIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EDPPipelineId = typeof EDPPipelineIdSchema.infer

export const RDSMetadataSchema = type({
  'Database?': type(RDSDatabaseSchema).and(
    type('unknown').describe('The database details required to connect to an Amazon RDS.'),
  ),
  'DatabaseUserName?': RDSDatabaseUsernameSchema,
  'SelectSqlQuery?': type(RDSSelectSqlQuerySchema).and(
    type('unknown').describe(
      'The SQL query that is supplied during <a>CreateDataSourceFromRDS</a>. Returns only if <code>Verbose</code> is true in <code>GetDataSourceInput</code>. ',
    ),
  ),
  'ResourceRole?': type(EDPResourceRoleSchema).and(
    type('unknown').describe(
      'The role (DataPipelineDefaultResourceRole) assumed by an Amazon EC2 instance to carry out the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
    ),
  ),
  'ServiceRole?': type(EDPServiceRoleSchema).and(
    type('unknown').describe(
      'The role (DataPipelineDefaultRole) assumed by the Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
    ),
  ),
  'DataPipelineId?': type(EDPPipelineIdSchema).and(
    type('unknown').describe(
      'The ID of the Data Pipeline instance that is used to carry to copy data from Amazon RDS to Amazon S3. You can use the ID to find details about the instance in the Data Pipeline console.',
    ),
  ),
}).describe('The datasource details that are specific to Amazon RDS.')

export type RDSMetadata = typeof RDSMetadataSchema.infer

export const DataSourceSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID that is assigned to the <code>DataSource</code> during creation.',
    ),
  ),
  'DataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location and name of the data in Amazon Simple Storage Service (Amazon S3) that is used by a <code>DataSource</code>.',
    ),
  ),
  'DataRearrangement?': type(DataRearrangementSchema).and(
    type('unknown').describe(
      'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
    ),
  ),
  'DataSizeInBytes?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The total number of observations contained in the data files that the <code>DataSource</code> references.',
    ),
  ),
  'NumberOfFiles?': type(LongTypeSchema).and(
    type('unknown').describe('The number of data files referenced by the <code>DataSource</code>.'),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>DataSource</code>.'),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the <code>DataSource</code>. This element can have one of the following values: </p> <ul> <li> <p>PENDING - Amazon Machine Learning (Amazon ML) submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p>INPROGRESS - The creation process is underway.</p> </li> <li> <p>FAILED - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p>COMPLETED - The creation process completed successfully.</p> </li> <li> <p>DELETED - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about creating the <code>DataSource</code>.',
    ),
  ),
  'RedshiftMetadata?': RedshiftMetadataSchema,
  'RDSMetadata?': RDSMetadataSchema,
  'RoleARN?': RoleARNSchema,
  'ComputeStatistics?': type(ComputeStatisticsSchema).and(
    type('unknown').describe(
      ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
    ),
  ),
  'ComputeTime?': LongTypeSchema,
  'FinishedAt?': EpochTimeSchema,
  'StartedAt?': EpochTimeSchema,
}).describe(
  '<p> Represents the output of the <code>GetDataSource</code> operation. </p> <p> The content consists of the detailed metadata and data file information and the current status of the <code>DataSource</code>. </p>',
)

export type DataSource = typeof DataSourceSchema.infer

export const DataSourcesSchema = type(DataSourceSchema).array()

export type DataSources = typeof DataSourcesSchema.infer

export const DescribeDataSourcesOutputSchema = type({
  'Results?': type(DataSourcesSchema).and(
    type('unknown').describe('A list of <code>DataSource</code> that meet the search criteria. '),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe(
      'An ID of the next page in the paginated results that indicates at least one more page follows.',
    ),
  ),
}).describe(
  'Represents the query results from a <a>DescribeDataSources</a> operation. The content is essentially a list of <code>DataSource</code>.',
)

export type DescribeDataSourcesOutput = typeof DescribeDataSourcesOutputSchema.infer

export const DataSourceFilterVariableSchema = type(
  "'CreatedAt' | 'LastUpdatedAt' | 'Status' | 'Name' | 'DataLocationS3' | 'IAMUser'",
).describe(
  '<p>A list of the variables to use in searching or filtering <code>DataSource</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul> <p> <b>Note:</b> The variable names should match the variable names in the <code>DataSource</code>.</p>',
)

export type DataSourceFilterVariable = typeof DataSourceFilterVariableSchema.infer

export const DescribeDataSourcesInputSchema = type({
  'FilterVariable?': type(DataSourceFilterVariableSchema).and(
    type('unknown').describe(
      '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
    ),
  ),
  'EQ?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
    ),
  ),
  'GT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
    ),
  ),
  'LT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
    ),
  ),
  'GE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
    ),
  ),
  'LE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
    ),
  ),
  'NE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
    ),
  ),
  'Prefix?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
    ),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe('The ID of the page in the paginated results.'),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe(
      ' The maximum number of <code>DataSource</code> to include in the result.',
    ),
  ),
})

export type DescribeDataSourcesInput = typeof DescribeDataSourcesInputSchema.infer

export const PerformanceMetricsPropertyValueSchema = type('string')

export type PerformanceMetricsPropertyValue = typeof PerformanceMetricsPropertyValueSchema.infer

export const PerformanceMetricsPropertiesSchema = type({
  '[string]': PerformanceMetricsPropertyValueSchema,
})

export type PerformanceMetricsProperties = typeof PerformanceMetricsPropertiesSchema.infer

export const PerformanceMetricsSchema = type({
  'Properties?': PerformanceMetricsPropertiesSchema,
}).describe(
  '<p>Measurements of how well the <code>MLModel</code> performed on known observations. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: The binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: The regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: The multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
)

export type PerformanceMetrics = typeof PerformanceMetricsSchema.infer

export const EvaluationSchema = type({
  'EvaluationId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID that is assigned to the <code>Evaluation</code> at creation.'),
  ),
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>MLModel</code> that is the focus of the evaluation.',
    ),
  ),
  'EvaluationDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DataSource</code> that is used to evaluate the <code>MLModel</code>.',
    ),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location and name of the data in Amazon Simple Storage Server (Amazon S3) that is used in the evaluation.',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>Evaluation</code>. ',
    ),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'PerformanceMetrics?': type(PerformanceMetricsSchema).and(
    type('unknown').describe(
      '<p>Measurements of how well the <code>MLModel</code> performed, using observations referenced by the <code>DataSource</code>. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about evaluating the <code>MLModel</code>.',
    ),
  ),
  'ComputeTime?': LongTypeSchema,
  'FinishedAt?': EpochTimeSchema,
  'StartedAt?': EpochTimeSchema,
}).describe(
  '<p> Represents the output of <code>GetEvaluation</code> operation. </p> <p>The content consists of the detailed metadata and data file information and the current status of the <code>Evaluation</code>.</p>',
)

export type Evaluation = typeof EvaluationSchema.infer

export const EvaluationsSchema = type(EvaluationSchema).array()

export type Evaluations = typeof EvaluationsSchema.infer

export const DescribeEvaluationsOutputSchema = type({
  'Results?': type(EvaluationsSchema).and(
    type('unknown').describe('A list of <code>Evaluation</code> that meet the search criteria. '),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The ID of the next page in the paginated results that indicates at least one more page follows.',
    ),
  ),
}).describe(
  'Represents the query results from a <code>DescribeEvaluations</code> operation. The content is essentially a list of <code>Evaluation</code>.',
)

export type DescribeEvaluationsOutput = typeof DescribeEvaluationsOutputSchema.infer

export const EvaluationFilterVariableSchema = type(
  "'CreatedAt' | 'LastUpdatedAt' | 'Status' | 'Name' | 'IAMUser' | 'MLModelId' | 'DataSourceId' | 'DataURI'",
).describe(
  '<p>A list of the variables to use in searching or filtering <code>Evaluation</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an evaluation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>Predictor</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in evaluation.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in evaluation. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
)

export type EvaluationFilterVariable = typeof EvaluationFilterVariableSchema.infer

export const DescribeEvaluationsInputSchema = type({
  'FilterVariable?': type(EvaluationFilterVariableSchema).and(
    type('unknown').describe(
      '<p>Use one of the following variable to filter a list of <code>Evaluation</code> objects:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an <code>Evaluation</code>.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in <code>Evaluation</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in <code>Evaluation</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
    ),
  ),
  'EQ?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
    ),
  ),
  'GT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
    ),
  ),
  'LT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
    ),
  ),
  'GE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
    ),
  ),
  'LE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
    ),
  ),
  'NE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The not equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
    ),
  ),
  'Prefix?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>Evaluation</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>Evaluation</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>A two-value parameter that determines the sequence of the resulting list of <code>Evaluation</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
    ),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe('The ID of the page in the paginated results.'),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe(
      ' The maximum number of <code>Evaluation</code> to include in the result.',
    ),
  ),
})

export type DescribeEvaluationsInput = typeof DescribeEvaluationsInputSchema.infer

export const MLModelNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type MLModelName = typeof MLModelNameSchema.infer

export const AlgorithmSchema = type("'sgd'").describe(
  '<p>The function used to train an <code>MLModel</code>. Training choices supported by Amazon ML include the following:</p> <ul> <li> <p> <code>SGD</code> - Stochastic Gradient Descent.</p> </li> <li> <p> <code>RandomForest</code> - Random forest of decision trees.</p> </li> </ul>',
)

export type Algorithm = typeof AlgorithmSchema.infer

export const ScoreThresholdSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type ScoreThreshold = typeof ScoreThresholdSchema.infer

export const MLModelSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>MLModel</code> at creation.'),
  ),
  'TrainingDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the training <code>DataSource</code>. The <code>CreateMLModel</code> operation uses the <code>TrainingDataSourceId</code>.',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(MLModelNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>MLModel</code>.'),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of an <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to create an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create an <code>MLModel</code> didn't run to completion. The model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
    ),
  ),
  'SizeInBytes?': LongTypeSchema,
  'EndpointInfo?': type(RealtimeEndpointInfoSchema).and(
    type('unknown').describe('The current endpoint of the <code>MLModel</code>.'),
  ),
  'TrainingParameters?': type(TrainingParametersSchema).and(
    type('unknown').describe(
      "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm, which controls overfitting the data by penalizing large coefficients. This parameter tends to drive coefficients to zero, resulting in sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm, which controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
    ),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'Algorithm?': type(AlgorithmSchema).and(
    type('unknown').describe(
      '<p>The algorithm used to train the <code>MLModel</code>. The following algorithm is supported:</p> <ul> <li> <p> <code>SGD</code> -- Stochastic gradient descent. The goal of <code>SGD</code> is to minimize the gradient of the loss function. </p> </li> </ul>',
    ),
  ),
  'MLModelType?': type(MLModelTypeSchema).and(
    type('unknown').describe(
      '<p>Identifies the <code>MLModel</code> category. The following are the available types:</p> <ul> <li> <p> <code>REGRESSION</code> - Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p> <code>BINARY</code> - Produces one of two possible results. For example, "Is this a child-friendly web site?".</p> </li> <li> <p> <code>MULTICLASS</code> - Produces one of several possible results. For example, "Is this a HIGH-, LOW-, or MEDIUM-risk trade?".</p> </li> </ul>',
    ),
  ),
  'ScoreThreshold?': ScoreThresholdSchema,
  'ScoreThresholdLastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about accessing the <code>MLModel</code>.',
    ),
  ),
  'ComputeTime?': LongTypeSchema,
  'FinishedAt?': EpochTimeSchema,
  'StartedAt?': EpochTimeSchema,
}).describe(
  '<p> Represents the output of a <code>GetMLModel</code> operation. </p> <p>The content consists of the detailed metadata and the current status of the <code>MLModel</code>.</p>',
)

export type MLModel = typeof MLModelSchema.infer

export const MLModelsSchema = type(MLModelSchema).array()

export type MLModels = typeof MLModelsSchema.infer

export const DescribeMLModelsOutputSchema = type({
  'Results?': type(MLModelsSchema).and(
    type('unknown').describe('A list of <code>MLModel</code> that meet the search criteria.'),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The ID of the next page in the paginated results that indicates at least one more page follows.',
    ),
  ),
}).describe(
  'Represents the output of a <code>DescribeMLModels</code> operation. The content is essentially a list of <code>MLModel</code>.',
)

export type DescribeMLModelsOutput = typeof DescribeMLModelsOutputSchema.infer

export const MLModelFilterVariableSchema = type(
  "'CreatedAt' | 'LastUpdatedAt' | 'Status' | 'Name' | 'IAMUser' | 'TrainingDataSourceId' | 'RealtimeEndpointStatus' | 'MLModelType' | 'Algorithm' | 'TrainingDataURI'",
)

export type MLModelFilterVariable = typeof MLModelFilterVariableSchema.infer

export const DescribeMLModelsInputSchema = type({
  'FilterVariable?': type(MLModelFilterVariableSchema).and(
    type('unknown').describe(
      '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
    ),
  ),
  'EQ?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
    ),
  ),
  'GT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
    ),
  ),
  'LT?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
    ),
  ),
  'GE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
    ),
  ),
  'LE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
    ),
  ),
  'NE?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
    ),
  ),
  'Prefix?': type(ComparatorValueSchema).and(
    type('unknown').describe(
      '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
    ),
  ),
  'NextToken?': type(StringTypeSchema).and(
    type('unknown').describe('The ID of the page in the paginated results.'),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe(
      'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
    ),
  ),
})

export type DescribeMLModelsInput = typeof DescribeMLModelsInputSchema.infer

export const DescribeTagsOutputSchema = type({
  'ResourceId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the tagged ML object.'),
  ),
  'ResourceType?': type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the tagged ML object.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with the ML object.'),
  ),
}).describe('Amazon ML returns the following elements.')

export type DescribeTagsOutput = typeof DescribeTagsOutputSchema.infer

export const DescribeTagsInputSchema = type({
  ResourceId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the ML object. For example, <code>exampleModelId</code>. '),
  ),
  ResourceType: type(TaggableResourceTypeSchema).and(
    type('unknown').describe('The type of the ML object.'),
  ),
})

export type DescribeTagsInput = typeof DescribeTagsInputSchema.infer

export const PresignedS3UrlSchema = type('string')

export type PresignedS3Url = typeof PresignedS3UrlSchema.infer

export const GetBatchPredictionOutputSchema = type({
  'BatchPredictionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'An ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
    ),
  ),
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
    ),
  ),
  'BatchPredictionDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DataSource</code> that was used to create the <code>BatchPrediction</code>. ',
    ),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time when the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to <code>BatchPrediction</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>BatchPrediction</code>.',
    ),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the <code>BatchPrediction</code>, which can be one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate batch predictions.</p> </li> <li> <p> <code>INPROGRESS</code> - The batch predictions are in progress.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'OutputUri?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of an Amazon S3 bucket or directory to receive the operation results.',
    ),
  ),
  'LogUri?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A link to the file that contains logs of the <code>CreateBatchPrediction</code> operation.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about processing the batch prediction request.',
    ),
  ),
  'ComputeTime?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>BatchPrediction</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>BatchPrediction</code> is in the <code>COMPLETED</code> state.',
    ),
  ),
  'FinishedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>BatchPrediction</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
    ),
  ),
  'StartedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      "The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>BatchPrediction</code> is in the <code>PENDING</code> state.",
    ),
  ),
  'TotalRecordCount?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The number of total records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
    ),
  ),
  'InvalidRecordCount?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The number of invalid records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
    ),
  ),
}).describe(
  'Represents the output of a <code>GetBatchPrediction</code> operation and describes a <code>BatchPrediction</code>.',
)

export type GetBatchPredictionOutput = typeof GetBatchPredictionOutputSchema.infer

export const GetBatchPredictionInputSchema = type({
  BatchPredictionId: type(EntityIdSchema).and(
    type('unknown').describe('An ID assigned to the <code>BatchPrediction</code> at creation.'),
  ),
})

export type GetBatchPredictionInput = typeof GetBatchPredictionInputSchema.infer

export const GetDataSourceOutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>DataSource</code> at creation. This value should be identical to the value of the <code>DataSourceId</code> in the request.',
    ),
  ),
  'DataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'DataRearrangement?': type(DataRearrangementSchema).and(
    type('unknown').describe(
      'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>DataSource</code>. The time is expressed in epoch time.',
    ),
  ),
  'DataSizeInBytes?': type(LongTypeSchema).and(
    type('unknown').describe('The total size of observations in the data files.'),
  ),
  'NumberOfFiles?': type(LongTypeSchema).and(
    type('unknown').describe('The number of data files referenced by the <code>DataSource</code>.'),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>DataSource</code>.'),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the <code>DataSource</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon ML submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'LogUri?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A link to the file containing logs of <code>CreateDataSourceFrom*</code> operations.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'The user-supplied description of the most recent details about creating the <code>DataSource</code>.',
    ),
  ),
  'RedshiftMetadata?': RedshiftMetadataSchema,
  'RDSMetadata?': RDSMetadataSchema,
  'RoleARN?': RoleARNSchema,
  'ComputeStatistics?': type(ComputeStatisticsSchema).and(
    type('unknown').describe(
      ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
    ),
  ),
  'ComputeTime?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>DataSource</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>DataSource</code> is in the <code>COMPLETED</code> state and the <code>ComputeStatistics</code> is set to true.',
    ),
  ),
  'FinishedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>DataSource</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
    ),
  ),
  'StartedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      "The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>DataSource</code> is in the <code>PENDING</code> state.",
    ),
  ),
  'DataSourceSchema?': type(DataSchemaSchema).and(
    type('unknown').describe(
      '<p>The schema used by all of the data files of this <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
    ),
  ),
}).describe(
  'Represents the output of a <code>GetDataSource</code> operation and describes a <code>DataSource</code>.',
)

export type GetDataSourceOutput = typeof GetDataSourceOutputSchema.infer

export const VerboseSchema = type('boolean').describe(
  'Specifies whether a describe operation should return exhaustive or abbreviated information.',
)

export type Verbose = typeof VerboseSchema.infer

export const GetDataSourceInputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>DataSource</code> at creation.'),
  ),
  'Verbose?': type(VerboseSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the <code>GetDataSource</code> operation should return <code>DataSourceSchema</code>.</p> <p>If true, <code>DataSourceSchema</code> is returned.</p> <p>If false, <code>DataSourceSchema</code> is not returned.</p>',
    ),
  ),
})

export type GetDataSourceInput = typeof GetDataSourceInputSchema.infer

export const GetEvaluationOutputSchema = type({
  'EvaluationId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The evaluation ID which is same as the <code>EvaluationId</code> in the request.',
    ),
  ),
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>MLModel</code> that was the focus of the evaluation.',
    ),
  ),
  'EvaluationDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe('The <code>DataSource</code> used for this evaluation.'),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'A user-supplied name or description of the <code>Evaluation</code>. ',
    ),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Language (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
    ),
  ),
  'PerformanceMetrics?': type(PerformanceMetricsSchema).and(
    type('unknown').describe(
      '<p>Measurements of how well the <code>MLModel</code> performed using observations referenced by the <code>DataSource</code>. One of the following metric is returned based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
    ),
  ),
  'LogUri?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A link to the file that contains logs of the <code>CreateEvaluation</code> operation.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about evaluating the <code>MLModel</code>.',
    ),
  ),
  'ComputeTime?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>Evaluation</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>Evaluation</code> is in the <code>COMPLETED</code> state.',
    ),
  ),
  'FinishedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>Evaluation</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
    ),
  ),
  'StartedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      "The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>Evaluation</code> is in the <code>PENDING</code> state.",
    ),
  ),
}).describe(
  'Represents the output of a <code>GetEvaluation</code> operation and describes an <code>Evaluation</code>.',
)

export type GetEvaluationOutput = typeof GetEvaluationOutputSchema.infer

export const GetEvaluationInputSchema = type({
  EvaluationId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>Evaluation</code> to retrieve. The evaluation of each <code>MLModel</code> is recorded and cataloged. The ID provides the means to access the information. ',
    ),
  ),
})

export type GetEvaluationInput = typeof GetEvaluationInputSchema.infer

export const GetMLModelOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The MLModel ID, which is same as the <code>MLModelId</code> in the request.',
    ),
  ),
  'TrainingDataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the training <code>DataSource</code>.'),
  ),
  'CreatedByIamUser?': type(AwsUserArnSchema).and(
    type('unknown').describe(
      'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
    ),
  ),
  'CreatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
    ),
  ),
  'LastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
    ),
  ),
  'Name?': type(MLModelNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>MLModel</code>.'),
  ),
  'Status?': type(EntityStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the <code>MLModel</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to describe a <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The request is processing.</p> </li> <li> <p> <code>FAILED</code> - The request did not run to completion. The ML model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The request completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
    ),
  ),
  'SizeInBytes?': LongTypeSchema,
  'EndpointInfo?': type(RealtimeEndpointInfoSchema).and(
    type('unknown').describe('The current endpoint of the <code>MLModel</code> '),
  ),
  'TrainingParameters?': type(TrainingParametersSchema).and(
    type('unknown').describe(
      "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
    ),
  ),
  'InputDataLocationS3?': type(S3UrlSchema).and(
    type('unknown').describe(
      'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
    ),
  ),
  'MLModelType?': type(MLModelTypeSchema).and(
    type('unknown').describe(
      '<p>Identifies the <code>MLModel</code> category. The following are the available types: </p> <ul> <li> <p>REGRESSION -- Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p>BINARY -- Produces one of two possible results. For example, "Is this an e-commerce website?"</p> </li> <li> <p>MULTICLASS -- Produces one of several possible results. For example, "Is this a HIGH, LOW or MEDIUM risk trade?"</p> </li> </ul>',
    ),
  ),
  'ScoreThreshold?': type(ScoreThresholdSchema).and(
    type('unknown').describe(
      '<p>The scoring threshold is used in binary classification <code>MLModel</code> models. It marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the threshold receive a positive result from the MLModel, such as <code>true</code>. Output values less than the threshold receive a negative response from the MLModel, such as <code>false</code>.</p>',
    ),
  ),
  'ScoreThresholdLastUpdatedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
    ),
  ),
  'LogUri?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A link to the file that contains logs of the <code>CreateMLModel</code> operation.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'A description of the most recent details about accessing the <code>MLModel</code>.',
    ),
  ),
  'ComputeTime?': type(LongTypeSchema).and(
    type('unknown').describe(
      'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>MLModel</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>MLModel</code> is in the <code>COMPLETED</code> state.',
    ),
  ),
  'FinishedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      'The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>MLModel</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
    ),
  ),
  'StartedAt?': type(EpochTimeSchema).and(
    type('unknown').describe(
      "The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>MLModel</code> is in the <code>PENDING</code> state.",
    ),
  ),
  'Recipe?': type(RecipeSchema).and(
    type('unknown').describe(
      '<p>The recipe to use when training the <code>MLModel</code>. The <code>Recipe</code> provides detailed information about the observation data to use during training, and manipulations to perform on the observation data during training.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
    ),
  ),
  'Schema?': type(DataSchemaSchema).and(
    type('unknown').describe(
      '<p>The schema used by all of the data files referenced by the <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
    ),
  ),
}).describe(
  'Represents the output of a <code>GetMLModel</code> operation, and provides detailed information about a <code>MLModel</code>.',
)

export type GetMLModelOutput = typeof GetMLModelOutputSchema.infer

export const GetMLModelInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>MLModel</code> at creation.'),
  ),
  'Verbose?': type(VerboseSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the <code>GetMLModel</code> operation should return <code>Recipe</code>.</p> <p>If true, <code>Recipe</code> is returned.</p> <p>If false, <code>Recipe</code> is not returned.</p>',
    ),
  ),
})

export type GetMLModelInput = typeof GetMLModelInputSchema.infer

export const LabelSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Label = typeof LabelSchema.infer

export const FloatLabelSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type FloatLabel = typeof FloatLabelSchema.infer

export const ScoreValueSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type ScoreValue = typeof ScoreValueSchema.infer

export const ScoreValuePerLabelMapSchema = type({ '[string]': ScoreValueSchema }).describe(
  'Provides the raw classification score corresponding to each label.',
)

export type ScoreValuePerLabelMap = typeof ScoreValuePerLabelMapSchema.infer

export const DetailsValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type DetailsValue = typeof DetailsValueSchema.infer

export const DetailsMapSchema = type({ '[string]': DetailsValueSchema }).describe(
  'Provides any additional details regarding the prediction.',
)

export type DetailsMap = typeof DetailsMapSchema.infer

export const PredictionSchema = type({
  'predictedLabel?': type(LabelSchema).and(
    type('unknown').describe(
      'The prediction label for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code>.',
    ),
  ),
  'predictedValue?': type(FloatLabelSchema).and(
    type('unknown').describe(
      'The prediction value for <code>REGRESSION</code> <code>MLModel</code>.',
    ),
  ),
  'predictedScores?': ScoreValuePerLabelMapSchema,
  'details?': DetailsMapSchema,
}).describe(
  '<p>The output from a <code>Predict</code> operation: </p> <ul> <li> <p> <code>Details</code> - Contains the following attributes: <code>DetailsAttributes.PREDICTIVE_MODEL_TYPE - REGRESSION | BINARY | MULTICLASS</code> <code>DetailsAttributes.ALGORITHM - SGD</code> </p> </li> <li> <p> <code>PredictedLabel</code> - Present for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code> request. </p> </li> <li> <p> <code>PredictedScores</code> - Contains the raw classification score corresponding to each label. </p> </li> <li> <p> <code>PredictedValue</code> - Present for a <code>REGRESSION</code> <code>MLModel</code> request. </p> </li> </ul>',
)

export type Prediction = typeof PredictionSchema.infer

export const PredictOutputSchema = type({ 'Prediction?': PredictionSchema })

export type PredictOutput = typeof PredictOutputSchema.infer

export const VariableValueSchema = type('string').describe(
  "The value of a variable. Currently it's used to specify values of the target value, weights, and tag variables and for filtering variable values.",
)

export type VariableValue = typeof VariableValueSchema.infer

export const RecordSchema = type({ '[string]': VariableValueSchema }).describe(
  'A map of variable name-value pairs that represent an observation.',
)

export type Record = typeof RecordSchema.infer

export const PredictInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe('A unique identifier of the <code>MLModel</code>.'),
  ),
  Record: RecordSchema,
  PredictEndpoint: VipURLSchema,
})

export type PredictInput = typeof PredictInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const PredictorNotMountedExceptionSchema = type('unknown')

export type PredictorNotMountedException = typeof PredictorNotMountedExceptionSchema.infer

export const UpdateBatchPredictionOutputSchema = type({
  'BatchPredictionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>BatchPrediction</code> during creation. This value should be identical to the value of the <code>BatchPredictionId</code> in the request.',
    ),
  ),
}).describe(
  '<p>Represents the output of an <code>UpdateBatchPrediction</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
)

export type UpdateBatchPredictionOutput = typeof UpdateBatchPredictionOutputSchema.infer

export const UpdateBatchPredictionInputSchema = type({
  BatchPredictionId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>BatchPrediction</code> during creation.',
    ),
  ),
  BatchPredictionName: type(EntityNameSchema).and(
    type('unknown').describe(
      'A new user-supplied name or description of the <code>BatchPrediction</code>.',
    ),
  ),
})

export type UpdateBatchPredictionInput = typeof UpdateBatchPredictionInputSchema.infer

export const UpdateDataSourceOutputSchema = type({
  'DataSourceId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>DataSource</code> during creation. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
    ),
  ),
}).describe(
  '<p>Represents the output of an <code>UpdateDataSource</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
)

export type UpdateDataSourceOutput = typeof UpdateDataSourceOutputSchema.infer

export const UpdateDataSourceInputSchema = type({
  DataSourceId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>DataSource</code> during creation.'),
  ),
  DataSourceName: type(EntityNameSchema).and(
    type('unknown').describe(
      'A new user-supplied name or description of the <code>DataSource</code> that will replace the current description. ',
    ),
  ),
})

export type UpdateDataSourceInput = typeof UpdateDataSourceInputSchema.infer

export const UpdateEvaluationOutputSchema = type({
  'EvaluationId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>Evaluation</code> during creation. This value should be identical to the value of the <code>Evaluation</code> in the request.',
    ),
  ),
}).describe(
  '<p>Represents the output of an <code>UpdateEvaluation</code> operation.</p> <p>You can see the updated content by using the <code>GetEvaluation</code> operation.</p>',
)

export type UpdateEvaluationOutput = typeof UpdateEvaluationOutputSchema.infer

export const UpdateEvaluationInputSchema = type({
  EvaluationId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>Evaluation</code> during creation.'),
  ),
  EvaluationName: type(EntityNameSchema).and(
    type('unknown').describe(
      'A new user-supplied name or description of the <code>Evaluation</code> that will replace the current content. ',
    ),
  ),
})

export type UpdateEvaluationInput = typeof UpdateEvaluationInputSchema.infer

export const UpdateMLModelOutputSchema = type({
  'MLModelId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID assigned to the <code>MLModel</code> during creation. This value should be identical to the value of the <code>MLModelID</code> in the request.',
    ),
  ),
}).describe(
  '<p>Represents the output of an <code>UpdateMLModel</code> operation.</p> <p>You can see the updated content by using the <code>GetMLModel</code> operation.</p>',
)

export type UpdateMLModelOutput = typeof UpdateMLModelOutputSchema.infer

export const UpdateMLModelInputSchema = type({
  MLModelId: type(EntityIdSchema).and(
    type('unknown').describe('The ID assigned to the <code>MLModel</code> during creation.'),
  ),
  'MLModelName?': type(EntityNameSchema).and(
    type('unknown').describe('A user-supplied name or description of the <code>MLModel</code>.'),
  ),
  'ScoreThreshold?': type(ScoreThresholdSchema).and(
    type('unknown').describe(
      '<p>The <code>ScoreThreshold</code> used in binary classification <code>MLModel</code> that marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the <code>ScoreThreshold</code> receive a positive result from the <code>MLModel</code>, such as <code>true</code>. Output values less than the <code>ScoreThreshold</code> receive a negative response from the <code>MLModel</code>, such as <code>false</code>.</p>',
    ),
  ),
})

export type UpdateMLModelInput = typeof UpdateMLModelInputSchema.infer

export const DetailsAttributesSchema = type("'PredictiveModelType' | 'Algorithm'").describe(
  '<p>Contains the key values of <code>DetailsMap</code>:</p> <ul> <li> <p> <code>PredictiveModelType</code> - Indicates the type of the <code>MLModel</code>.</p> </li> <li> <p> <code>Algorithm</code> - Indicates the algorithm that was used for the <code>MLModel</code>.</p> </li> </ul>',
)

export type DetailsAttributes = typeof DetailsAttributesSchema.infer

export const PerformanceMetricsPropertyKeySchema = type('string')

export type PerformanceMetricsPropertyKey = typeof PerformanceMetricsPropertyKeySchema.infer

export const VariableNameSchema = type('string').describe(
  "The name of a variable. Currently it's used to specify the name of the target value, label, weight, and tags.",
)

export type VariableName = typeof VariableNameSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonML20141212AddTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.AddTags'",
    })['~standard'],
  },
  json: { '~standard': AddTagsInputSchema['~standard'] },
  response: { '~standard': AddTagsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateBatchPredictionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateBatchPrediction'",
    })['~standard'],
  },
  json: { '~standard': CreateBatchPredictionInputSchema['~standard'] },
  response: { '~standard': CreateBatchPredictionOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRDSHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateDataSourceFromRDS'",
    })['~standard'],
  },
  json: { '~standard': CreateDataSourceFromRDSInputSchema['~standard'] },
  response: { '~standard': CreateDataSourceFromRDSOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateDataSourceFromRedshift'",
    })['~standard'],
  },
  json: { '~standard': CreateDataSourceFromRedshiftInputSchema['~standard'] },
  response: { '~standard': CreateDataSourceFromRedshiftOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromS3Handler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateDataSourceFromS3'",
    })['~standard'],
  },
  json: { '~standard': CreateDataSourceFromS3InputSchema['~standard'] },
  response: { '~standard': CreateDataSourceFromS3OutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateEvaluation'",
    })['~standard'],
  },
  json: { '~standard': CreateEvaluationInputSchema['~standard'] },
  response: { '~standard': CreateEvaluationOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateMLModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateMLModel'",
    })['~standard'],
  },
  json: { '~standard': CreateMLModelInputSchema['~standard'] },
  response: { '~standard': CreateMLModelOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212CreateRealtimeEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.CreateRealtimeEndpoint'",
    })['~standard'],
  },
  json: { '~standard': CreateRealtimeEndpointInputSchema['~standard'] },
  response: { '~standard': CreateRealtimeEndpointOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteBatchPredictionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteBatchPrediction'",
    })['~standard'],
  },
  json: { '~standard': DeleteBatchPredictionInputSchema['~standard'] },
  response: { '~standard': DeleteBatchPredictionOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteDataSource'",
    })['~standard'],
  },
  json: { '~standard': DeleteDataSourceInputSchema['~standard'] },
  response: { '~standard': DeleteDataSourceOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteEvaluation'",
    })['~standard'],
  },
  json: { '~standard': DeleteEvaluationInputSchema['~standard'] },
  response: { '~standard': DeleteEvaluationOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteMLModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteMLModel'",
    })['~standard'],
  },
  json: { '~standard': DeleteMLModelInputSchema['~standard'] },
  response: { '~standard': DeleteMLModelOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteRealtimeEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteRealtimeEndpoint'",
    })['~standard'],
  },
  json: { '~standard': DeleteRealtimeEndpointInputSchema['~standard'] },
  response: { '~standard': DeleteRealtimeEndpointOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DeleteTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DeleteTags'",
    })['~standard'],
  },
  json: { '~standard': DeleteTagsInputSchema['~standard'] },
  response: { '~standard': DeleteTagsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DescribeBatchPredictionsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DescribeBatchPredictions'",
    })['~standard'],
  },
  json: { '~standard': DescribeBatchPredictionsInputSchema['~standard'] },
  response: { '~standard': DescribeBatchPredictionsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DescribeDataSourcesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DescribeDataSources'",
    })['~standard'],
  },
  json: { '~standard': DescribeDataSourcesInputSchema['~standard'] },
  response: { '~standard': DescribeDataSourcesOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DescribeEvaluationsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DescribeEvaluations'",
    })['~standard'],
  },
  json: { '~standard': DescribeEvaluationsInputSchema['~standard'] },
  response: { '~standard': DescribeEvaluationsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DescribeMLModelsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DescribeMLModels'",
    })['~standard'],
  },
  json: { '~standard': DescribeMLModelsInputSchema['~standard'] },
  response: { '~standard': DescribeMLModelsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212DescribeTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.DescribeTags'",
    })['~standard'],
  },
  json: { '~standard': DescribeTagsInputSchema['~standard'] },
  response: { '~standard': DescribeTagsOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212GetBatchPredictionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.GetBatchPrediction'",
    })['~standard'],
  },
  json: { '~standard': GetBatchPredictionInputSchema['~standard'] },
  response: { '~standard': GetBatchPredictionOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212GetDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.GetDataSource'",
    })['~standard'],
  },
  json: { '~standard': GetDataSourceInputSchema['~standard'] },
  response: { '~standard': GetDataSourceOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212GetEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.GetEvaluation'",
    })['~standard'],
  },
  json: { '~standard': GetEvaluationInputSchema['~standard'] },
  response: { '~standard': GetEvaluationOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212GetMLModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.GetMLModel'",
    })['~standard'],
  },
  json: { '~standard': GetMLModelInputSchema['~standard'] },
  response: { '~standard': GetMLModelOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212PredictHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.Predict'",
    })['~standard'],
  },
  json: { '~standard': PredictInputSchema['~standard'] },
  response: { '~standard': PredictOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212UpdateBatchPredictionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.UpdateBatchPrediction'",
    })['~standard'],
  },
  json: { '~standard': UpdateBatchPredictionInputSchema['~standard'] },
  response: { '~standard': UpdateBatchPredictionOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212UpdateDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.UpdateDataSource'",
    })['~standard'],
  },
  json: { '~standard': UpdateDataSourceInputSchema['~standard'] },
  response: { '~standard': UpdateDataSourceOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212UpdateEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.UpdateEvaluation'",
    })['~standard'],
  },
  json: { '~standard': UpdateEvaluationInputSchema['~standard'] },
  response: { '~standard': UpdateEvaluationOutputSchema['~standard'] },
})

export const postXAmzTargetAmazonML20141212UpdateMLModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.UpdateMLModel'",
    })['~standard'],
  },
  json: { '~standard': UpdateMLModelInputSchema['~standard'] },
  response: { '~standard': UpdateMLModelOutputSchema['~standard'] },
})
