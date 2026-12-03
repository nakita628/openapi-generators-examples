import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EntityIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EntityId = v.InferOutput<typeof EntityIdSchema>

export const TaggableResourceTypeSchema = v.picklist([
  'BatchPrediction',
  'DataSource',
  'Evaluation',
  'MLModel',
])

export type TaggableResourceType = v.InferOutput<typeof TaggableResourceTypeSchema>

export const AddTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID of the ML object that was tagged.')),
      ]),
      ResourceType: v.intersect([
        TaggableResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the ML object that was tagged.')),
      ]),
    }),
  ),
  v.description('Amazon ML returns the following elements.'),
)

export type AddTagsOutput = v.InferOutput<typeof AddTagsOutputSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional string, typically used to describe or define the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A custom key-value pair associated with an ML object, such as an ML model.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.maxLength(100))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsInputSchema = v.object({
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The key-value pairs to use to create tags. If you specify a key without specifying a value, Amazon ML creates a tag with the specified key and a value of null.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the ML object to tag. For example, <code>exampleModelId</code>.'),
    ),
  ]),
  ResourceType: v.intersect([
    TaggableResourceTypeSchema,
    v.pipe(v.any(), v.description('The type of the ML object to tag.')),
  ]),
})

export type AddTagsInput = v.InferOutput<typeof AddTagsInputSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const InvalidTagExceptionSchema = v.any()

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = v.any()

export type TagLimitExceededException = v.InferOutput<typeof TagLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const CreateBatchPredictionOutputSchema = v.pipe(
  v.partial(
    v.object({
      BatchPredictionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value is identical to the value of the <code>BatchPredictionId</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateBatchPrediction</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateBatchPrediction</code> operation is asynchronous. You can poll for status updates by using the <code>&gt;GetBatchPrediction</code> operation and checking the <code>Status</code> parameter of the result. </p>',
  ),
)

export type CreateBatchPredictionOutput = v.InferOutput<typeof CreateBatchPredictionOutputSchema>

export const EntityNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*|^$/), v.maxCodePoints(1024)),
  v.description('A user-supplied name or description of the Amazon ML resource.'),
)

export type EntityName = v.InferOutput<typeof EntityNameSchema>

export const S3UrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/s3:\/\/([^\/]+)(\/.*)?/), v.maxCodePoints(2048)),
  v.description('A reference to a file or bucket on Amazon Simple Storage Service (Amazon S3).'),
)

export type S3Url = v.InferOutput<typeof S3UrlSchema>

export const CreateBatchPredictionInputSchema = v.object({
  BatchPredictionId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      ),
    ),
  ]),
  BatchPredictionName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-supplied name or description of the <code>BatchPrediction</code>. <code>BatchPredictionName</code> can only use the UTF-8 character set.',
        ),
      ),
    ]),
  ),
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the <code>MLModel</code> that will generate predictions for the group of observations. ',
      ),
    ),
  ]),
  BatchPredictionDataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
      ),
    ),
  ]),
  OutputUri: v.intersect([
    S3UrlSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The location of an Amazon Simple Storage Service (Amazon S3) bucket or directory to store the batch prediction results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.</p> <p>Amazon ML needs permissions to store and retrieve the logs on your behalf. For information about how to set permissions, see the <a href=\"https://docs.aws.amazon.com/machine-learning/latest/dg\">Amazon Machine Learning Developer Guide</a>.</p>",
      ),
    ),
  ]),
})

export type CreateBatchPredictionInput = v.InferOutput<typeof CreateBatchPredictionInputSchema>

export const IdempotentParameterMismatchExceptionSchema = v.any()

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataSourceFromRDSOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateDataSourceFromRDS</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRDS</code>&gt; operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. You can inspect the <code>Message</code> when <code>Status</code> shows up as <code>FAILED</code>. You can also check the progress of the copy operation by going to the <code>DataPipeline</code> console and looking up the pipeline using the <code>pipelineId </code> from the describe call.</p>',
  ),
)

export type CreateDataSourceFromRDSOutput = v.InferOutput<
  typeof CreateDataSourceFromRDSOutputSchema
>

export const RDSInstanceIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.description('Identifier of RDS DB Instances.'),
)

export type RDSInstanceIdentifier = v.InferOutput<typeof RDSInstanceIdentifierSchema>

export const RDSDatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('The name of a database hosted on an RDS DB instance.'),
)

export type RDSDatabaseName = v.InferOutput<typeof RDSDatabaseNameSchema>

export const RDSDatabaseSchema = v.pipe(
  v.object({
    InstanceIdentifier: v.intersect([
      RDSInstanceIdentifierSchema,
      v.pipe(v.any(), v.description('The ID of an RDS DB instance.')),
    ]),
    DatabaseName: RDSDatabaseNameSchema,
  }),
  v.description('The database details of an Amazon RDS database.'),
)

export type RDSDatabase = v.InferOutput<typeof RDSDatabaseSchema>

export const RDSSelectSqlQuerySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16777216)),
  v.description(
    'The SQL query to be executed against the Amazon RDS database. The SQL query should be valid for the Amazon RDS type being used.',
  ),
)

export type RDSSelectSqlQuery = v.InferOutput<typeof RDSSelectSqlQuerySchema>

export const RDSDatabaseUsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description(
    'The username to be used by Amazon ML to connect to database on an Amazon RDS instance. The username should have sufficient permissions to execute an <code>RDSSelectSqlQuery</code> query.',
  ),
)

export type RDSDatabaseUsername = v.InferOutput<typeof RDSDatabaseUsernameSchema>

export const RDSDatabasePasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(128)),
  v.description(
    'The password to be used by Amazon ML to connect to a database on an RDS DB instance. The password should have sufficient permissions to execute the <code>RDSSelectQuery</code> query.',
  ),
)

export type RDSDatabasePassword = v.InferOutput<typeof RDSDatabasePasswordSchema>

export const RDSDatabaseCredentialsSchema = v.pipe(
  v.object({ Username: RDSDatabaseUsernameSchema, Password: RDSDatabasePasswordSchema }),
  v.description('The database credentials to connect to a database on an RDS DB instance.'),
)

export type RDSDatabaseCredentials = v.InferOutput<typeof RDSDatabaseCredentialsSchema>

export const DataRearrangementSchema = v.string()

export type DataRearrangement = v.InferOutput<typeof DataRearrangementSchema>

export const DataSchemaSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131071)),
  v.description(
    '<p>The schema of a <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>. The DataSource schema is expressed in JSON format.</p> <p> <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>{ "version": "1.0", "recordAnnotationFieldName": "F1", "recordWeightFieldName": "F2", "targetFieldName": "F3", "dataFormat": "CSV", "dataFileContainsHeader": true, "variables": [ { "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ], "excludedVariableNames": [ "F6" ] }</p>',
  ),
)

export type DataSchema = v.InferOutput<typeof DataSchemaSchema>

export const EDPResourceRoleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type EDPResourceRole = v.InferOutput<typeof EDPResourceRoleSchema>

export const EDPServiceRoleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type EDPServiceRole = v.InferOutput<typeof EDPServiceRoleSchema>

export const EDPSubnetIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type EDPSubnetId = v.InferOutput<typeof EDPSubnetIdSchema>

export const EDPSecurityGroupIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type EDPSecurityGroupId = v.InferOutput<typeof EDPSecurityGroupIdSchema>

export const EDPSecurityGroupIdsSchema = v.array(EDPSecurityGroupIdSchema)

export type EDPSecurityGroupIds = v.InferOutput<typeof EDPSecurityGroupIdsSchema>

export const RDSDataSpecSchema = v.pipe(
  v.object({
    DatabaseInformation: v.intersect([
      RDSDatabaseSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the <code>DatabaseName</code> and <code>InstanceIdentifier</code> of an Amazon RDS database.',
        ),
      ),
    ]),
    SelectSqlQuery: v.intersect([
      RDSSelectSqlQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'The query that is used to retrieve the observation data for the <code>DataSource</code>.',
        ),
      ),
    ]),
    DatabaseCredentials: v.intersect([
      RDSDatabaseCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon RDS database.',
        ),
      ),
    ]),
    S3StagingLocation: v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.',
        ),
      ),
    ]),
    DataRearrangement: v.optional(
      v.intersect([
        DataRearrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DataSchema: v.optional(
      v.intersect([
        DataSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string that represents the schema for an Amazon RDS <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          ),
        ),
      ]),
    ),
    DataSchemaUri: v.optional(
      v.intersect([
        S3UrlSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of the <code>DataSchema</code>. ')),
      ]),
    ),
    ResourceRole: v.intersect([
      EDPResourceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role (DataPipelineDefaultResourceRole) assumed by an Amazon Elastic Compute Cloud (Amazon EC2) instance to carry out the copy operation from Amazon RDS to an Amazon S3 task. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        ),
      ),
    ]),
    ServiceRole: v.intersect([
      EDPServiceRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role (DataPipelineDefaultRole) assumed by AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        ),
      ),
    ]),
    SubnetId: v.intersect([
      EDPSubnetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subnet ID to be used to access a VPC-based RDS DB instance. This attribute is used by Data Pipeline to carry out the copy task from Amazon RDS to Amazon S3.',
        ),
      ),
    ]),
    SecurityGroupIds: v.intersect([
      EDPSecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security group IDs to be used to access a VPC-based RDS DB instance. Ensure that there are appropriate ingress rules set up to allow access to the RDS DB instance. This attribute is used by Data Pipeline to carry out the copy operation from Amazon RDS to an Amazon S3 task.',
        ),
      ),
    ]),
  }),
  v.description(
    'The data specification of an Amazon Relational Database Service (Amazon RDS) <code>DataSource</code>.',
  ),
)

export type RDSDataSpec = v.InferOutput<typeof RDSDataSpecSchema>

export const RoleARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(110)),
  v.description(
    'The Amazon Resource Name (ARN) of an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html#roles-about-termsandconcepts">AWS IAM Role</a>, such as the following: arn:aws:iam::account:role/rolename. ',
  ),
)

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const ComputeStatisticsSchema = v.boolean()

export type ComputeStatistics = v.InferOutput<typeof ComputeStatisticsSchema>

export const CreateDataSourceFromRDSInputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-supplied ID that uniquely identifies the <code>DataSource</code>. Typically, an Amazon Resource Number (ARN) becomes the ID for a <code>DataSource</code>.',
      ),
    ),
  ]),
  DataSourceName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>DataSource</code>.'),
      ),
    ]),
  ),
  RDSData: v.intersect([
    RDSDataSpecSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data specification of an Amazon RDS <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon RDS database.</p> </li> <li> <p> <code>InstanceIdentifier </code> - A unique identifier for the Amazon RDS database instance.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon RDS database.</p> </li> <li> <p>ResourceRole - A role (DataPipelineDefaultResourceRole) assumed by an EC2 instance to carry out the copy task from Amazon RDS to Amazon Simple Storage Service (Amazon S3). For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>ServiceRole - A role (DataPipelineDefaultRole) assumed by the AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>SecurityInfo - The security information to use to access an RDS DB instance. You need to set up appropriate ingress rules for the security entity IDs provided to allow access to the Amazon RDS instance. Specify a [<code>SubnetId</code>, <code>SecurityGroupIds</code>] pair for a VPC-based RDS DB instance.</p> </li> <li> <p>SelectSqlQuery - A query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      ),
    ),
  ]),
  RoleARN: v.intersect([
    RoleARNSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The role that Amazon ML assumes on behalf of the user to create and activate a data pipeline in the user's account and copy data using the <code>SelectSqlQuery</code> query from Amazon RDS to Amazon S3.</p> <p/>",
      ),
    ),
  ]),
  ComputeStatistics: v.optional(
    v.intersect([
      ComputeStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training. ',
        ),
      ),
    ]),
  ),
})

export type CreateDataSourceFromRDSInput = v.InferOutput<typeof CreateDataSourceFromRDSInputSchema>

export const CreateDataSourceFromRedshiftOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateDataSourceFromRedshift</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRedshift</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  ),
)

export type CreateDataSourceFromRedshiftOutput = v.InferOutput<
  typeof CreateDataSourceFromRedshiftOutputSchema
>

export const RedshiftDatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('The name of a database hosted on an Amazon Redshift cluster.'),
)

export type RedshiftDatabaseName = v.InferOutput<typeof RedshiftDatabaseNameSchema>

export const RedshiftClusterIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.description('The ID of an Amazon Redshift cluster.'),
)

export type RedshiftClusterIdentifier = v.InferOutput<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseSchema = v.pipe(
  v.object({
    DatabaseName: RedshiftDatabaseNameSchema,
    ClusterIdentifier: RedshiftClusterIdentifierSchema,
  }),
  v.description(
    'Describes the database details required to connect to an Amazon Redshift database.',
  ),
)

export type RedshiftDatabase = v.InferOutput<typeof RedshiftDatabaseSchema>

export const RedshiftSelectSqlQuerySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16777216)),
  v.description(
    ' Describes the SQL query to execute on the Amazon Redshift database. The SQL query should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_SELECT_synopsis.html">SELECT</a>. ',
  ),
)

export type RedshiftSelectSqlQuery = v.InferOutput<typeof RedshiftSelectSqlQuerySchema>

export const RedshiftDatabaseUsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description(
    'A username to be used by Amazon Machine Learning (Amazon ML)to connect to a database on an Amazon Redshift cluster. The username should have sufficient permissions to execute the <code>RedshiftSelectSqlQuery</code> query. The username should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  ),
)

export type RedshiftDatabaseUsername = v.InferOutput<typeof RedshiftDatabaseUsernameSchema>

export const RedshiftDatabasePasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
  v.description(
    'A password to be used by Amazon ML to connect to a database on an Amazon Redshift cluster. The password should have sufficient permissions to execute a <code>RedshiftSelectSqlQuery</code> query. The password should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  ),
)

export type RedshiftDatabasePassword = v.InferOutput<typeof RedshiftDatabasePasswordSchema>

export const RedshiftDatabaseCredentialsSchema = v.pipe(
  v.object({ Username: RedshiftDatabaseUsernameSchema, Password: RedshiftDatabasePasswordSchema }),
  v.description(
    'Describes the database credentials for connecting to a database on an Amazon Redshift cluster.',
  ),
)

export type RedshiftDatabaseCredentials = v.InferOutput<typeof RedshiftDatabaseCredentialsSchema>

export const RedshiftDataSpecSchema = v.pipe(
  v.object({
    DatabaseInformation: v.intersect([
      RedshiftDatabaseSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the <code>DatabaseName</code> and <code>ClusterIdentifier</code> for an Amazon Redshift <code>DataSource</code>.',
        ),
      ),
    ]),
    SelectSqlQuery: v.intersect([
      RedshiftSelectSqlQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the SQL Query to execute on an Amazon Redshift database for an Amazon Redshift <code>DataSource</code>.',
        ),
      ),
    ]),
    DatabaseCredentials: v.intersect([
      RedshiftDatabaseCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon Redshift database.',
        ),
      ),
    ]),
    S3StagingLocation: v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes an Amazon S3 location to store the result set of the <code>SelectSqlQuery</code> query.',
        ),
      ),
    ]),
    DataRearrangement: v.optional(
      v.intersect([
        DataRearrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DataSchema: v.optional(
      v.intersect([
        DataSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string that represents the schema for an Amazon Redshift <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          ),
        ),
      ]),
    ),
    DataSchemaUri: v.optional(
      v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the schema location for an Amazon Redshift <code>DataSource</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the data specification of an Amazon Redshift <code>DataSource</code>.'),
)

export type RedshiftDataSpec = v.InferOutput<typeof RedshiftDataSpecSchema>

export const CreateDataSourceFromRedshiftInputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('A user-supplied ID that uniquely identifies the <code>DataSource</code>.'),
    ),
  ]),
  DataSourceName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>DataSource</code>. '),
      ),
    ]),
  ),
  DataSpec: v.intersect([
    RedshiftDataSpecSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data specification of an Amazon Redshift <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon Redshift database.</p> </li> <li> <p> <code> ClusterIdentifier</code> - The unique ID for the Amazon Redshift cluster.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - The AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon Redshift database.</p> </li> <li> <p>SelectSqlQuery - The query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon Simple Storage Service (Amazon S3) location for staging Amazon Redshift data. The data retrieved from Amazon Redshift using the <code>SelectSqlQuery</code> query is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>DataSource</code>.</p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      ),
    ),
  ]),
  RoleARN: v.intersect([
    RoleARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A fully specified role Amazon Resource Name (ARN). Amazon ML assumes the role on behalf of the user to create the following:</p> <ul> <li> <p>A security group to allow Amazon ML to execute the <code>SelectSqlQuery</code> query on an Amazon Redshift cluster</p> </li> <li> <p>An Amazon S3 bucket policy to grant Amazon ML read/write permissions on the <code>S3StagingLocation</code> </p> </li> </ul>',
      ),
    ),
  ]),
  ComputeStatistics: v.optional(
    v.intersect([
      ComputeStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code>DataSource</code> needs to be used for <code>MLModel</code> training.',
        ),
      ),
    ]),
  ),
})

export type CreateDataSourceFromRedshiftInput = v.InferOutput<
  typeof CreateDataSourceFromRedshiftInputSchema
>

export const CreateDataSourceFromS3OutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateDataSourceFromS3</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromS3</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  ),
)

export type CreateDataSourceFromS3Output = v.InferOutput<typeof CreateDataSourceFromS3OutputSchema>

export const S3DataSpecSchema = v.pipe(
  v.object({
    DataLocationS3: v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the data file(s) used by a <code>DataSource</code>. The URI specifies a data file or an Amazon Simple Storage Service (Amazon S3) directory or bucket containing data files.',
        ),
      ),
    ]),
    DataRearrangement: v.optional(
      v.intersect([
        DataRearrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DataSchema: v.optional(
      v.intersect([
        DataSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> A JSON string that represents the schema for an Amazon S3 <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          ),
        ),
      ]),
    ),
    DataSchemaLocationS3: v.optional(
      v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the schema location in Amazon S3. You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Describes the data specification of a <code>DataSource</code>.'),
)

export type S3DataSpec = v.InferOutput<typeof S3DataSpecSchema>

export const CreateDataSourceFromS3InputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-supplied identifier that uniquely identifies the <code>DataSource</code>. ',
      ),
    ),
  ]),
  DataSourceName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>DataSource</code>. '),
      ),
    ]),
  ),
  DataSpec: v.intersect([
    S3DataSpecSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data specification of a <code>DataSource</code>:</p> <ul> <li> <p>DataLocationS3 - The Amazon S3 location of the observation data.</p> </li> <li> <p>DataSchemaLocationS3 - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      ),
    ),
  ]),
  ComputeStatistics: v.optional(
    v.intersect([
      ComputeStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training.',
        ),
      ),
    ]),
  ),
})

export type CreateDataSourceFromS3Input = v.InferOutput<typeof CreateDataSourceFromS3InputSchema>

export const CreateEvaluationOutputSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateEvaluation</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p> <code>CreateEvaluation</code> operation is asynchronous. You can poll for status updates by using the <code>GetEvcaluation</code> operation and checking the <code>Status</code> parameter. </p>',
  ),
)

export type CreateEvaluationOutput = v.InferOutput<typeof CreateEvaluationOutputSchema>

export const CreateEvaluationInputSchema = v.object({
  EvaluationId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('A user-supplied ID that uniquely identifies the <code>Evaluation</code>.'),
    ),
  ]),
  EvaluationName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>Evaluation</code>.'),
      ),
    ]),
  ),
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the <code>MLModel</code> to evaluate.</p> <p>The schema used in creating the <code>MLModel</code> must match the schema of the <code>DataSource</code> used in the <code>Evaluation</code>.</p>',
      ),
    ),
  ]),
  EvaluationDataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the <code>DataSource</code> for the evaluation. The schema of the <code>DataSource</code> must match the schema used to create the <code>MLModel</code>.',
      ),
    ),
  ]),
})

export type CreateEvaluationInput = v.InferOutput<typeof CreateEvaluationInputSchema>

export const CreateMLModelOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>CreateMLModel</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateMLModel</code> operation is asynchronous. You can poll for status updates by using the <code>GetMLModel</code> operation and checking the <code>Status</code> parameter. </p>',
  ),
)

export type CreateMLModelOutput = v.InferOutput<typeof CreateMLModelOutputSchema>

export const MLModelTypeSchema = v.picklist(['REGRESSION', 'BINARY', 'MULTICLASS'])

export type MLModelType = v.InferOutput<typeof MLModelTypeSchema>

export const StringTypeSchema = v.pipe(v.string(), v.description('String type.'))

export type StringType = v.InferOutput<typeof StringTypeSchema>

export const TrainingParametersSchema = v.record(v.string(), StringTypeSchema)

export type TrainingParameters = v.InferOutput<typeof TrainingParametersSchema>

export const RecipeSchema = v.pipe(v.string(), v.maxCodePoints(131071))

export type Recipe = v.InferOutput<typeof RecipeSchema>

export const CreateMLModelInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('A user-supplied ID that uniquely identifies the <code>MLModel</code>.'),
    ),
  ]),
  MLModelName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>MLModel</code>.'),
      ),
    ]),
  ),
  MLModelType: v.intersect([
    MLModelTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The category of supervised learning that this <code>MLModel</code> will address. Choose from the following types:</p> <ul> <li> <p>Choose <code>REGRESSION</code> if the <code>MLModel</code> will be used to predict a numeric value.</p> </li> <li> <p>Choose <code>BINARY</code> if the <code>MLModel</code> result has two possible values.</p> </li> <li> <p>Choose <code>MULTICLASS</code> if the <code>MLModel</code> result has a limited number of values.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>.</p>',
      ),
    ),
  ]),
  Parameters: v.optional(
    v.intersect([
      TrainingParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  TrainingDataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The <code>DataSource</code> that points to the training data.')),
  ]),
  Recipe: v.optional(
    v.intersect([
      RecipeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The data recipe for creating the <code>MLModel</code>. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        ),
      ),
    ]),
  ),
  RecipeUri: v.optional(
    v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Simple Storage Service (Amazon S3) location and file name that contains the <code>MLModel</code> recipe. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        ),
      ),
    ]),
  ),
})

export type CreateMLModelInput = v.InferOutput<typeof CreateMLModelInputSchema>

export const IntegerTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Integer type that is a 32-bit signed number.'),
)

export type IntegerType = v.InferOutput<typeof IntegerTypeSchema>

export const EpochTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('A timestamp represented in epoch time.'),
)

export type EpochTime = v.InferOutput<typeof EpochTimeSchema>

export const VipURLSchema = v.pipe(
  v.string(),
  v.regex(/https:\/\/[a-zA-Z0-9-.]*\.amazon(aws)?\.com[\/]?/),
  v.maxCodePoints(2048),
)

export type VipURL = v.InferOutput<typeof VipURLSchema>

export const RealtimeEndpointStatusSchema = v.picklist(['NONE', 'READY', 'UPDATING', 'FAILED'])

export type RealtimeEndpointStatus = v.InferOutput<typeof RealtimeEndpointStatusSchema>

export const RealtimeEndpointInfoSchema = v.pipe(
  v.partial(
    v.object({
      PeakRequestsPerSecond: v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The maximum processing rate for the real-time endpoint for <code>MLModel</code>, measured in incoming requests per second.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the request to create the real-time endpoint for the <code>MLModel</code> was received. The time is expressed in epoch time.',
          ),
        ),
      ]),
      EndpointUrl: v.intersect([
        VipURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The URI that specifies where to send real-time prediction requests for the <code>MLModel</code>.</p> <p> <b>Note:</b> The application must wait until the real-time endpoint is ready before using this URI.</p>',
          ),
        ),
      ]),
      EndpointStatus: v.intersect([
        RealtimeEndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The current status of the real-time endpoint for the <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>NONE</code> - Endpoint does not exist or was previously deleted.</p> </li> <li> <p> <code>READY</code> - Endpoint is ready to be used for real-time predictions.</p> </li> <li> <p> <code>UPDATING</code> - Updating/creating the endpoint. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Describes the real-time endpoint information for an <code>MLModel</code>.'),
)

export type RealtimeEndpointInfo = v.InferOutput<typeof RealtimeEndpointInfoSchema>

export const CreateRealtimeEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
          ),
        ),
      ]),
      RealtimeEndpointInfo: v.intersect([
        RealtimeEndpointInfoSchema,
        v.pipe(v.any(), v.description('The endpoint information of the <code>MLModel</code> ')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>CreateRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>.</p> <p> <b>Note:</b> The endpoint information includes the URI of the <code>MLModel</code>; that is, the location to send online prediction requests for the specified <code>MLModel</code>.</p>',
  ),
)

export type CreateRealtimeEndpointOutput = v.InferOutput<typeof CreateRealtimeEndpointOutputSchema>

export const CreateRealtimeEndpointInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID assigned to the <code>MLModel</code> during creation.')),
  ]),
})

export type CreateRealtimeEndpointInput = v.InferOutput<typeof CreateRealtimeEndpointInputSchema>

export const DeleteBatchPredictionOutputSchema = v.pipe(
  v.partial(
    v.object({
      BatchPredictionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>DeleteBatchPrediction</code> operation.</p> <p>You can use the <code>GetBatchPrediction</code> operation and check the value of the <code>Status</code> parameter to see whether a <code>BatchPrediction</code> is marked as <code>DELETED</code>.</p>',
  ),
)

export type DeleteBatchPredictionOutput = v.InferOutput<typeof DeleteBatchPredictionOutputSchema>

export const DeleteBatchPredictionInputSchema = v.object({
  BatchPredictionId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      ),
    ),
  ]),
})

export type DeleteBatchPredictionInput = v.InferOutput<typeof DeleteBatchPredictionInputSchema>

export const DeleteDataSourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Represents the output of a <code>DeleteDataSource</code> operation.'),
)

export type DeleteDataSourceOutput = v.InferOutput<typeof DeleteDataSourceOutputSchema>

export const DeleteDataSourceInputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('A user-supplied ID that uniquely identifies the <code>DataSource</code>.'),
    ),
  ]),
})

export type DeleteDataSourceInput = v.InferOutput<typeof DeleteDataSourceInputSchema>

export const DeleteEvaluationOutputSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>DeleteEvaluation</code> operation. The output indicates that Amazon Machine Learning (Amazon ML) received the request.</p> <p>You can use the <code>GetEvaluation</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>Evaluation</code> is marked as <code>DELETED</code>.</p>',
  ),
)

export type DeleteEvaluationOutput = v.InferOutput<typeof DeleteEvaluationOutputSchema>

export const DeleteEvaluationInputSchema = v.object({
  EvaluationId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-supplied ID that uniquely identifies the <code>Evaluation</code> to delete.',
      ),
    ),
  ]),
})

export type DeleteEvaluationInput = v.InferOutput<typeof DeleteEvaluationInputSchema>

export const DeleteMLModelOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelID</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of a <code>DeleteMLModel</code> operation.</p> <p>You can use the <code>GetMLModel</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>MLModel</code> is marked as <code>DELETED</code>.</p>',
  ),
)

export type DeleteMLModelOutput = v.InferOutput<typeof DeleteMLModelOutputSchema>

export const DeleteMLModelInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('A user-supplied ID that uniquely identifies the <code>MLModel</code>.'),
    ),
  ]),
})

export type DeleteMLModelInput = v.InferOutput<typeof DeleteMLModelInputSchema>

export const DeleteRealtimeEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
          ),
        ),
      ]),
      RealtimeEndpointInfo: v.intersect([
        RealtimeEndpointInfoSchema,
        v.pipe(v.any(), v.description('The endpoint information of the <code>MLModel</code> ')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>DeleteRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>. </p>',
  ),
)

export type DeleteRealtimeEndpointOutput = v.InferOutput<typeof DeleteRealtimeEndpointOutputSchema>

export const DeleteRealtimeEndpointInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID assigned to the <code>MLModel</code> during creation.')),
  ]),
})

export type DeleteRealtimeEndpointInput = v.InferOutput<typeof DeleteRealtimeEndpointInputSchema>

export const DeleteTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID of the ML object from which tags were deleted.')),
      ]),
      ResourceType: v.intersect([
        TaggableResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the ML object from which tags were deleted.')),
      ]),
    }),
  ),
  v.description('Amazon ML returns the following elements.'),
)

export type DeleteTagsOutput = v.InferOutput<typeof DeleteTagsOutputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.maxLength(100))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const DeleteTagsInputSchema = v.object({
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('One or more tags to delete.')),
  ]),
  ResourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the tagged ML object. For example, <code>exampleModelId</code>.'),
    ),
  ]),
  ResourceType: v.intersect([
    TaggableResourceTypeSchema,
    v.pipe(v.any(), v.description('The type of the tagged ML object.')),
  ]),
})

export type DeleteTagsInput = v.InferOutput<typeof DeleteTagsInputSchema>

export const AwsUserArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]+:((user\/.+)|(root))/)),
  v.description(
    'An Amazon Web Service (AWS) user account identifier. The account identifier can be an AWS root account or an AWS Identity and Access Management (IAM) user.',
  ),
)

export type AwsUserArn = v.InferOutput<typeof AwsUserArnSchema>

export const EntityStatusSchema = v.pipe(
  v.picklist(['PENDING', 'INPROGRESS', 'FAILED', 'COMPLETED', 'DELETED']),
  v.description(
    '<p>Object status with the following possible values:</p> <ul> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>INPROGRESS</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
  ),
)

export type EntityStatus = v.InferOutput<typeof EntityStatusSchema>

export const MessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10240)),
  v.description('Description of the most recent details about an object.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const LongTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Long integer type that is a 64-bit signed number.'),
)

export type LongType = v.InferOutput<typeof LongTypeSchema>

export const BatchPredictionSchema = v.pipe(
  v.partial(
    v.object({
      BatchPredictionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request. ',
          ),
        ),
      ]),
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
          ),
        ),
      ]),
      BatchPredictionDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
          ),
        ),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>BatchPrediction</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the <code>BatchPrediction</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate predictions for a batch of observations.</p> </li> <li> <p> <code>INPROGRESS</code> - The process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      OutputUri: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            "The location of an Amazon S3 bucket or directory to receive the operation results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.",
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about processing the batch prediction request.',
          ),
        ),
      ]),
      ComputeTime: LongTypeSchema,
      FinishedAt: EpochTimeSchema,
      StartedAt: EpochTimeSchema,
      TotalRecordCount: LongTypeSchema,
      InvalidRecordCount: LongTypeSchema,
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>GetBatchPrediction</code> operation.</p> <p> The content consists of the detailed metadata, the status, and the data file information of a <code>Batch Prediction</code>.</p>',
  ),
)

export type BatchPrediction = v.InferOutput<typeof BatchPredictionSchema>

export const BatchPredictionsSchema = v.array(BatchPredictionSchema)

export type BatchPredictions = v.InferOutput<typeof BatchPredictionsSchema>

export const DescribeBatchPredictionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        BatchPredictionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>BatchPrediction</code> objects that meet the search criteria. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>DescribeBatchPredictions</code> operation. The content is essentially a list of <code>BatchPrediction</code>s.',
  ),
)

export type DescribeBatchPredictionsOutput = v.InferOutput<
  typeof DescribeBatchPredictionsOutputSchema
>

export const BatchPredictionFilterVariableSchema = v.pipe(
  v.picklist([
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ]),
  v.description(
    '<p>A list of the variables to use in searching or filtering <code>BatchPrediction</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>BatchPrediction</code> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  ),
)

export type BatchPredictionFilterVariable = v.InferOutput<
  typeof BatchPredictionFilterVariableSchema
>

export const ComparatorValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*|^$/), v.maxCodePoints(1024)),
  v.description(
    'The value specified in a filtering condition. The <code>ComparatorValue</code> becomes the reference value when matching or evaluating data values in filtering and searching functions.',
  ),
)

export type ComparatorValue = v.InferOutput<typeof ComparatorValueSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['asc', 'dsc']),
  v.description(
    '<p>The sort order specified in a listing condition. Possible values include the following:</p> <ul> <li> <p> <code>asc</code> - Present the information in ascending order (from A-Z).</p> </li> <li> <p> <code>dsc</code> - Present the information in descending order (from Z-A).</p> </li> </ul>',
  ),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const PageLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PageLimit = v.InferOutput<typeof PageLimitSchema>

export const DescribeBatchPredictionsInputSchema = v.partial(
  v.object({
    FilterVariable: v.intersect([
      BatchPredictionFilterVariableSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        ),
      ),
    ]),
    EQ: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        ),
      ),
    ]),
    GT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        ),
      ),
    ]),
    LT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        ),
      ),
    ]),
    GE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        ),
      ),
    ]),
    LE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        ),
      ),
    ]),
    NE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        ),
      ),
    ]),
    Prefix: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('An ID of the page in the paginated results.')),
    ]),
    Limit: v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeBatchPredictionsInput = v.InferOutput<
  typeof DescribeBatchPredictionsInputSchema
>

export const RedshiftMetadataSchema = v.pipe(
  v.partial(
    v.object({
      RedshiftDatabase: RedshiftDatabaseSchema,
      DatabaseUserName: RedshiftDatabaseUsernameSchema,
      SelectSqlQuery: v.intersect([
        RedshiftSelectSqlQuerySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The SQL query that is specified during <a>CreateDataSourceFromRedshift</a>. Returns only if <code>Verbose</code> is true in GetDataSourceInput. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the <code>DataSource</code> details specific to Amazon Redshift.'),
)

export type RedshiftMetadata = v.InferOutput<typeof RedshiftMetadataSchema>

export const EDPPipelineIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type EDPPipelineId = v.InferOutput<typeof EDPPipelineIdSchema>

export const RDSMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Database: v.intersect([
        RDSDatabaseSchema,
        v.pipe(
          v.any(),
          v.description('The database details required to connect to an Amazon RDS.'),
        ),
      ]),
      DatabaseUserName: RDSDatabaseUsernameSchema,
      SelectSqlQuery: v.intersect([
        RDSSelectSqlQuerySchema,
        v.pipe(
          v.any(),
          v.description(
            'The SQL query that is supplied during <a>CreateDataSourceFromRDS</a>. Returns only if <code>Verbose</code> is true in <code>GetDataSourceInput</code>. ',
          ),
        ),
      ]),
      ResourceRole: v.intersect([
        EDPResourceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role (DataPipelineDefaultResourceRole) assumed by an Amazon EC2 instance to carry out the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
          ),
        ),
      ]),
      ServiceRole: v.intersect([
        EDPServiceRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role (DataPipelineDefaultRole) assumed by the Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
          ),
        ),
      ]),
      DataPipelineId: v.intersect([
        EDPPipelineIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Pipeline instance that is used to carry to copy data from Amazon RDS to Amazon S3. You can use the ID to find details about the instance in the Data Pipeline console.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The datasource details that are specific to Amazon RDS.'),
)

export type RDSMetadata = v.InferOutput<typeof RDSMetadataSchema>

export const DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID that is assigned to the <code>DataSource</code> during creation.'),
        ),
      ]),
      DataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location and name of the data in Amazon Simple Storage Service (Amazon S3) that is used by a <code>DataSource</code>.',
          ),
        ),
      ]),
      DataRearrangement: v.intersect([
        DataRearrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      DataSizeInBytes: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of observations contained in the data files that the <code>DataSource</code> references.',
          ),
        ),
      ]),
      NumberOfFiles: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description('The number of data files referenced by the <code>DataSource</code>.'),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>DataSource</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the <code>DataSource</code>. This element can have one of the following values: </p> <ul> <li> <p>PENDING - Amazon Machine Learning (Amazon ML) submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p>INPROGRESS - The creation process is underway.</p> </li> <li> <p>FAILED - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p>COMPLETED - The creation process completed successfully.</p> </li> <li> <p>DELETED - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about creating the <code>DataSource</code>.',
          ),
        ),
      ]),
      RedshiftMetadata: RedshiftMetadataSchema,
      RDSMetadata: RDSMetadataSchema,
      RoleARN: RoleARNSchema,
      ComputeStatistics: v.intersect([
        ComputeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
          ),
        ),
      ]),
      ComputeTime: LongTypeSchema,
      FinishedAt: EpochTimeSchema,
      StartedAt: EpochTimeSchema,
    }),
  ),
  v.description(
    '<p> Represents the output of the <code>GetDataSource</code> operation. </p> <p> The content consists of the detailed metadata and data file information and the current status of the <code>DataSource</code>. </p>',
  ),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const DataSourcesSchema = v.array(DataSourceSchema)

export type DataSources = v.InferOutput<typeof DataSourcesSchema>

export const DescribeDataSourcesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        DataSourcesSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>DataSource</code> that meet the search criteria. '),
        ),
      ]),
      NextToken: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ID of the next page in the paginated results that indicates at least one more page follows.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the query results from a <a>DescribeDataSources</a> operation. The content is essentially a list of <code>DataSource</code>.',
  ),
)

export type DescribeDataSourcesOutput = v.InferOutput<typeof DescribeDataSourcesOutputSchema>

export const DataSourceFilterVariableSchema = v.pipe(
  v.picklist(['CreatedAt', 'LastUpdatedAt', 'Status', 'Name', 'DataLocationS3', 'IAMUser']),
  v.description(
    '<p>A list of the variables to use in searching or filtering <code>DataSource</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul> <p> <b>Note:</b> The variable names should match the variable names in the <code>DataSource</code>.</p>',
  ),
)

export type DataSourceFilterVariable = v.InferOutput<typeof DataSourceFilterVariableSchema>

export const DescribeDataSourcesInputSchema = v.partial(
  v.object({
    FilterVariable: v.intersect([
      DataSourceFilterVariableSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
        ),
      ),
    ]),
    EQ: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        ),
      ),
    ]),
    GT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        ),
      ),
    ]),
    LT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        ),
      ),
    ]),
    GE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        ),
      ),
    ]),
    LE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        ),
      ),
    ]),
    NE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        ),
      ),
    ]),
    Prefix: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The ID of the page in the paginated results.')),
    ]),
    Limit: v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(' The maximum number of <code>DataSource</code> to include in the result.'),
      ),
    ]),
  }),
)

export type DescribeDataSourcesInput = v.InferOutput<typeof DescribeDataSourcesInputSchema>

export const PerformanceMetricsPropertyValueSchema = v.string()

export type PerformanceMetricsPropertyValue = v.InferOutput<
  typeof PerformanceMetricsPropertyValueSchema
>

export const PerformanceMetricsPropertiesSchema = v.record(
  v.string(),
  PerformanceMetricsPropertyValueSchema,
)

export type PerformanceMetricsProperties = v.InferOutput<typeof PerformanceMetricsPropertiesSchema>

export const PerformanceMetricsSchema = v.pipe(
  v.partial(v.object({ Properties: PerformanceMetricsPropertiesSchema })),
  v.description(
    '<p>Measurements of how well the <code>MLModel</code> performed on known observations. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: The binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: The regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: The multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
  ),
)

export type PerformanceMetrics = v.InferOutput<typeof PerformanceMetricsSchema>

export const EvaluationSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID that is assigned to the <code>Evaluation</code> at creation.'),
        ),
      ]),
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the <code>MLModel</code> that is the focus of the evaluation.'),
        ),
      ]),
      EvaluationDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DataSource</code> that is used to evaluate the <code>MLModel</code>.',
          ),
        ),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location and name of the data in Amazon Simple Storage Server (Amazon S3) that is used in the evaluation.',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>Evaluation</code>. '),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      PerformanceMetrics: v.intersect([
        PerformanceMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Measurements of how well the <code>MLModel</code> performed, using observations referenced by the <code>DataSource</code>. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about evaluating the <code>MLModel</code>.',
          ),
        ),
      ]),
      ComputeTime: LongTypeSchema,
      FinishedAt: EpochTimeSchema,
      StartedAt: EpochTimeSchema,
    }),
  ),
  v.description(
    '<p> Represents the output of <code>GetEvaluation</code> operation. </p> <p>The content consists of the detailed metadata and data file information and the current status of the <code>Evaluation</code>.</p>',
  ),
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const EvaluationsSchema = v.array(EvaluationSchema)

export type Evaluations = v.InferOutput<typeof EvaluationsSchema>

export const DescribeEvaluationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        EvaluationsSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>Evaluation</code> that meet the search criteria. '),
        ),
      ]),
      NextToken: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the query results from a <code>DescribeEvaluations</code> operation. The content is essentially a list of <code>Evaluation</code>.',
  ),
)

export type DescribeEvaluationsOutput = v.InferOutput<typeof DescribeEvaluationsOutputSchema>

export const EvaluationFilterVariableSchema = v.pipe(
  v.picklist([
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ]),
  v.description(
    '<p>A list of the variables to use in searching or filtering <code>Evaluation</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an evaluation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>Predictor</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in evaluation.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in evaluation. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  ),
)

export type EvaluationFilterVariable = v.InferOutput<typeof EvaluationFilterVariableSchema>

export const DescribeEvaluationsInputSchema = v.partial(
  v.object({
    FilterVariable: v.intersect([
      EvaluationFilterVariableSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use one of the following variable to filter a list of <code>Evaluation</code> objects:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an <code>Evaluation</code>.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in <code>Evaluation</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in <code>Evaluation</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        ),
      ),
    ]),
    EQ: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        ),
      ),
    ]),
    GT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        ),
      ),
    ]),
    LT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        ),
      ),
    ]),
    GE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        ),
      ),
    ]),
    LE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        ),
      ),
    ]),
    NE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The not equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        ),
      ),
    ]),
    Prefix: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>Evaluation</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>Evaluation</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A two-value parameter that determines the sequence of the resulting list of <code>Evaluation</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The ID of the page in the paginated results.')),
    ]),
    Limit: v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(' The maximum number of <code>Evaluation</code> to include in the result.'),
      ),
    ]),
  }),
)

export type DescribeEvaluationsInput = v.InferOutput<typeof DescribeEvaluationsInputSchema>

export const MLModelNameSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type MLModelName = v.InferOutput<typeof MLModelNameSchema>

export const AlgorithmSchema = v.pipe(
  v.literal('sgd'),
  v.description(
    '<p>The function used to train an <code>MLModel</code>. Training choices supported by Amazon ML include the following:</p> <ul> <li> <p> <code>SGD</code> - Stochastic Gradient Descent.</p> </li> <li> <p> <code>RandomForest</code> - Random forest of decision trees.</p> </li> </ul>',
  ),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const ScoreThresholdSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type ScoreThreshold = v.InferOutput<typeof ScoreThresholdSchema>

export const MLModelSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to the <code>MLModel</code> at creation.')),
      ]),
      TrainingDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the training <code>DataSource</code>. The <code>CreateMLModel</code> operation uses the <code>TrainingDataSourceId</code>.',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        MLModelNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>MLModel</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of an <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to create an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create an <code>MLModel</code> didn't run to completion. The model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
          ),
        ),
      ]),
      SizeInBytes: LongTypeSchema,
      EndpointInfo: v.intersect([
        RealtimeEndpointInfoSchema,
        v.pipe(v.any(), v.description('The current endpoint of the <code>MLModel</code>.')),
      ]),
      TrainingParameters: v.intersect([
        TrainingParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm, which controls overfitting the data by penalizing large coefficients. This parameter tends to drive coefficients to zero, resulting in sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm, which controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
          ),
        ),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      Algorithm: v.intersect([
        AlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The algorithm used to train the <code>MLModel</code>. The following algorithm is supported:</p> <ul> <li> <p> <code>SGD</code> -- Stochastic gradient descent. The goal of <code>SGD</code> is to minimize the gradient of the loss function. </p> </li> </ul>',
          ),
        ),
      ]),
      MLModelType: v.intersect([
        MLModelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies the <code>MLModel</code> category. The following are the available types:</p> <ul> <li> <p> <code>REGRESSION</code> - Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p> <code>BINARY</code> - Produces one of two possible results. For example, "Is this a child-friendly web site?".</p> </li> <li> <p> <code>MULTICLASS</code> - Produces one of several possible results. For example, "Is this a HIGH-, LOW-, or MEDIUM-risk trade?".</p> </li> </ul>',
          ),
        ),
      ]),
      ScoreThreshold: ScoreThresholdSchema,
      ScoreThresholdLastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about accessing the <code>MLModel</code>.',
          ),
        ),
      ]),
      ComputeTime: LongTypeSchema,
      FinishedAt: EpochTimeSchema,
      StartedAt: EpochTimeSchema,
    }),
  ),
  v.description(
    '<p> Represents the output of a <code>GetMLModel</code> operation. </p> <p>The content consists of the detailed metadata and the current status of the <code>MLModel</code>.</p>',
  ),
)

export type MLModel = v.InferOutput<typeof MLModelSchema>

export const MLModelsSchema = v.array(MLModelSchema)

export type MLModels = v.InferOutput<typeof MLModelsSchema>

export const DescribeMLModelsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        MLModelsSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>MLModel</code> that meet the search criteria.'),
        ),
      ]),
      NextToken: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>DescribeMLModels</code> operation. The content is essentially a list of <code>MLModel</code>.',
  ),
)

export type DescribeMLModelsOutput = v.InferOutput<typeof DescribeMLModelsOutputSchema>

export const MLModelFilterVariableSchema = v.picklist([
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
])

export type MLModelFilterVariable = v.InferOutput<typeof MLModelFilterVariableSchema>

export const DescribeMLModelsInputSchema = v.partial(
  v.object({
    FilterVariable: v.intersect([
      MLModelFilterVariableSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
        ),
      ),
    ]),
    EQ: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        ),
      ),
    ]),
    GT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        ),
      ),
    ]),
    LT: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        ),
      ),
    ]),
    GE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        ),
      ),
    ]),
    LE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        ),
      ),
    ]),
    NE: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        ),
      ),
    ]),
    Prefix: v.intersect([
      ComparatorValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The ID of the page in the paginated results.')),
    ]),
    Limit: v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeMLModelsInput = v.InferOutput<typeof DescribeMLModelsInputSchema>

export const DescribeTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID of the tagged ML object.')),
      ]),
      ResourceType: v.intersect([
        TaggableResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the tagged ML object.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the ML object.')),
      ]),
    }),
  ),
  v.description('Amazon ML returns the following elements.'),
)

export type DescribeTagsOutput = v.InferOutput<typeof DescribeTagsOutputSchema>

export const DescribeTagsInputSchema = v.object({
  ResourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the ML object. For example, <code>exampleModelId</code>. '),
    ),
  ]),
  ResourceType: v.intersect([
    TaggableResourceTypeSchema,
    v.pipe(v.any(), v.description('The type of the ML object.')),
  ]),
})

export type DescribeTagsInput = v.InferOutput<typeof DescribeTagsInputSchema>

export const PresignedS3UrlSchema = v.string()

export type PresignedS3Url = v.InferOutput<typeof PresignedS3UrlSchema>

export const GetBatchPredictionOutputSchema = v.pipe(
  v.partial(
    v.object({
      BatchPredictionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
          ),
        ),
      ]),
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
          ),
        ),
      ]),
      BatchPredictionDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DataSource</code> that was used to create the <code>BatchPrediction</code>. ',
          ),
        ),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to <code>BatchPrediction</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>BatchPrediction</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the <code>BatchPrediction</code>, which can be one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate batch predictions.</p> </li> <li> <p> <code>INPROGRESS</code> - The batch predictions are in progress.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      OutputUri: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of an Amazon S3 bucket or directory to receive the operation results.',
          ),
        ),
      ]),
      LogUri: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the file that contains logs of the <code>CreateBatchPrediction</code> operation.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about processing the batch prediction request.',
          ),
        ),
      ]),
      ComputeTime: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>BatchPrediction</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>BatchPrediction</code> is in the <code>COMPLETED</code> state.',
          ),
        ),
      ]),
      FinishedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>BatchPrediction</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          ),
        ),
      ]),
      StartedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>BatchPrediction</code> is in the <code>PENDING</code> state.",
          ),
        ),
      ]),
      TotalRecordCount: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of total records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
          ),
        ),
      ]),
      InvalidRecordCount: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of invalid records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>GetBatchPrediction</code> operation and describes a <code>BatchPrediction</code>.',
  ),
)

export type GetBatchPredictionOutput = v.InferOutput<typeof GetBatchPredictionOutputSchema>

export const GetBatchPredictionInputSchema = v.object({
  BatchPredictionId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('An ID assigned to the <code>BatchPrediction</code> at creation.'),
    ),
  ]),
})

export type GetBatchPredictionInput = v.InferOutput<typeof GetBatchPredictionInputSchema>

export const GetDataSourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>DataSource</code> at creation. This value should be identical to the value of the <code>DataSourceId</code> in the request.',
          ),
        ),
      ]),
      DataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      DataRearrangement: v.intersect([
        DataRearrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>DataSource</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      DataSizeInBytes: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description('The total size of observations in the data files.')),
      ]),
      NumberOfFiles: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description('The number of data files referenced by the <code>DataSource</code>.'),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>DataSource</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the <code>DataSource</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon ML submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      LogUri: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the file containing logs of <code>CreateDataSourceFrom*</code> operations.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-supplied description of the most recent details about creating the <code>DataSource</code>.',
          ),
        ),
      ]),
      RedshiftMetadata: RedshiftMetadataSchema,
      RDSMetadata: RDSMetadataSchema,
      RoleARN: RoleARNSchema,
      ComputeStatistics: v.intersect([
        ComputeStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
          ),
        ),
      ]),
      ComputeTime: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>DataSource</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>DataSource</code> is in the <code>COMPLETED</code> state and the <code>ComputeStatistics</code> is set to true.',
          ),
        ),
      ]),
      FinishedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>DataSource</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          ),
        ),
      ]),
      StartedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>DataSource</code> is in the <code>PENDING</code> state.",
          ),
        ),
      ]),
      DataSourceSchema: v.intersect([
        DataSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schema used by all of the data files of this <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>GetDataSource</code> operation and describes a <code>DataSource</code>.',
  ),
)

export type GetDataSourceOutput = v.InferOutput<typeof GetDataSourceOutputSchema>

export const VerboseSchema = v.pipe(
  v.boolean(),
  v.description(
    'Specifies whether a describe operation should return exhaustive or abbreviated information.',
  ),
)

export type Verbose = v.InferOutput<typeof VerboseSchema>

export const GetDataSourceInputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID assigned to the <code>DataSource</code> at creation.')),
  ]),
  Verbose: v.optional(
    v.intersect([
      VerboseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the <code>GetDataSource</code> operation should return <code>DataSourceSchema</code>.</p> <p>If true, <code>DataSourceSchema</code> is returned.</p> <p>If false, <code>DataSourceSchema</code> is not returned.</p>',
        ),
      ),
    ]),
  ),
})

export type GetDataSourceInput = v.InferOutput<typeof GetDataSourceInputSchema>

export const GetEvaluationOutputSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The evaluation ID which is same as the <code>EvaluationId</code> in the request.',
          ),
        ),
      ]),
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the <code>MLModel</code> that was the focus of the evaluation.'),
        ),
      ]),
      EvaluationDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The <code>DataSource</code> used for this evaluation.')),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>Evaluation</code>. '),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Language (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          ),
        ),
      ]),
      PerformanceMetrics: v.intersect([
        PerformanceMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Measurements of how well the <code>MLModel</code> performed using observations referenced by the <code>DataSource</code>. One of the following metric is returned based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
          ),
        ),
      ]),
      LogUri: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the file that contains logs of the <code>CreateEvaluation</code> operation.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about evaluating the <code>MLModel</code>.',
          ),
        ),
      ]),
      ComputeTime: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>Evaluation</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>Evaluation</code> is in the <code>COMPLETED</code> state.',
          ),
        ),
      ]),
      FinishedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>Evaluation</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          ),
        ),
      ]),
      StartedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>Evaluation</code> is in the <code>PENDING</code> state.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>GetEvaluation</code> operation and describes an <code>Evaluation</code>.',
  ),
)

export type GetEvaluationOutput = v.InferOutput<typeof GetEvaluationOutputSchema>

export const GetEvaluationInputSchema = v.object({
  EvaluationId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the <code>Evaluation</code> to retrieve. The evaluation of each <code>MLModel</code> is recorded and cataloged. The ID provides the means to access the information. ',
      ),
    ),
  ]),
})

export type GetEvaluationInput = v.InferOutput<typeof GetEvaluationInputSchema>

export const GetMLModelOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MLModel ID, which is same as the <code>MLModelId</code> in the request.',
          ),
        ),
      ]),
      TrainingDataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID of the training <code>DataSource</code>.')),
      ]),
      CreatedByIamUser: v.intersect([
        AwsUserArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      Name: v.intersect([
        MLModelNameSchema,
        v.pipe(
          v.any(),
          v.description('A user-supplied name or description of the <code>MLModel</code>.'),
        ),
      ]),
      Status: v.intersect([
        EntityStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the <code>MLModel</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to describe a <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The request is processing.</p> </li> <li> <p> <code>FAILED</code> - The request did not run to completion. The ML model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The request completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
          ),
        ),
      ]),
      SizeInBytes: LongTypeSchema,
      EndpointInfo: v.intersect([
        RealtimeEndpointInfoSchema,
        v.pipe(v.any(), v.description('The current endpoint of the <code>MLModel</code> ')),
      ]),
      TrainingParameters: v.intersect([
        TrainingParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
          ),
        ),
      ]),
      InputDataLocationS3: v.intersect([
        S3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          ),
        ),
      ]),
      MLModelType: v.intersect([
        MLModelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies the <code>MLModel</code> category. The following are the available types: </p> <ul> <li> <p>REGRESSION -- Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p>BINARY -- Produces one of two possible results. For example, "Is this an e-commerce website?"</p> </li> <li> <p>MULTICLASS -- Produces one of several possible results. For example, "Is this a HIGH, LOW or MEDIUM risk trade?"</p> </li> </ul>',
          ),
        ),
      ]),
      ScoreThreshold: v.intersect([
        ScoreThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scoring threshold is used in binary classification <code>MLModel</code> models. It marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the threshold receive a positive result from the MLModel, such as <code>true</code>. Output values less than the threshold receive a negative response from the MLModel, such as <code>false</code>.</p>',
          ),
        ),
      ]),
      ScoreThresholdLastUpdatedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
          ),
        ),
      ]),
      LogUri: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the file that contains logs of the <code>CreateMLModel</code> operation.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the most recent details about accessing the <code>MLModel</code>.',
          ),
        ),
      ]),
      ComputeTime: v.intersect([
        LongTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>MLModel</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>MLModel</code> is in the <code>COMPLETED</code> state.',
          ),
        ),
      ]),
      FinishedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>MLModel</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          ),
        ),
      ]),
      StartedAt: v.intersect([
        EpochTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>MLModel</code> is in the <code>PENDING</code> state.",
          ),
        ),
      ]),
      Recipe: v.intersect([
        RecipeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The recipe to use when training the <code>MLModel</code>. The <code>Recipe</code> provides detailed information about the observation data to use during training, and manipulations to perform on the observation data during training.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          ),
        ),
      ]),
      Schema: v.intersect([
        DataSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schema used by all of the data files referenced by the <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>GetMLModel</code> operation, and provides detailed information about a <code>MLModel</code>.',
  ),
)

export type GetMLModelOutput = v.InferOutput<typeof GetMLModelOutputSchema>

export const GetMLModelInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID assigned to the <code>MLModel</code> at creation.')),
  ]),
  Verbose: v.optional(
    v.intersect([
      VerboseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the <code>GetMLModel</code> operation should return <code>Recipe</code>.</p> <p>If true, <code>Recipe</code> is returned.</p> <p>If false, <code>Recipe</code> is not returned.</p>',
        ),
      ),
    ]),
  ),
})

export type GetMLModelInput = v.InferOutput<typeof GetMLModelInputSchema>

export const LabelSchema = v.pipe(v.string(), v.minCodePoints(1))

export type Label = v.InferOutput<typeof LabelSchema>

export const FloatLabelSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type FloatLabel = v.InferOutput<typeof FloatLabelSchema>

export const ScoreValueSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type ScoreValue = v.InferOutput<typeof ScoreValueSchema>

export const ScoreValuePerLabelMapSchema = v.pipe(
  v.record(v.string(), ScoreValueSchema),
  v.description('Provides the raw classification score corresponding to each label.'),
)

export type ScoreValuePerLabelMap = v.InferOutput<typeof ScoreValuePerLabelMapSchema>

export const DetailsValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type DetailsValue = v.InferOutput<typeof DetailsValueSchema>

export const DetailsMapSchema = v.pipe(
  v.record(v.string(), DetailsValueSchema),
  v.description('Provides any additional details regarding the prediction.'),
)

export type DetailsMap = v.InferOutput<typeof DetailsMapSchema>

export const PredictionSchema = v.pipe(
  v.partial(
    v.object({
      predictedLabel: v.intersect([
        LabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prediction label for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code>.',
          ),
        ),
      ]),
      predictedValue: v.intersect([
        FloatLabelSchema,
        v.pipe(
          v.any(),
          v.description('The prediction value for <code>REGRESSION</code> <code>MLModel</code>.'),
        ),
      ]),
      predictedScores: ScoreValuePerLabelMapSchema,
      details: DetailsMapSchema,
    }),
  ),
  v.description(
    '<p>The output from a <code>Predict</code> operation: </p> <ul> <li> <p> <code>Details</code> - Contains the following attributes: <code>DetailsAttributes.PREDICTIVE_MODEL_TYPE - REGRESSION | BINARY | MULTICLASS</code> <code>DetailsAttributes.ALGORITHM - SGD</code> </p> </li> <li> <p> <code>PredictedLabel</code> - Present for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code> request. </p> </li> <li> <p> <code>PredictedScores</code> - Contains the raw classification score corresponding to each label. </p> </li> <li> <p> <code>PredictedValue</code> - Present for a <code>REGRESSION</code> <code>MLModel</code> request. </p> </li> </ul>',
  ),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const PredictOutputSchema = v.partial(v.object({ Prediction: PredictionSchema }))

export type PredictOutput = v.InferOutput<typeof PredictOutputSchema>

export const VariableValueSchema = v.pipe(
  v.string(),
  v.description(
    "The value of a variable. Currently it's used to specify values of the target value, weights, and tag variables and for filtering variable values.",
  ),
)

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const RecordSchema = v.pipe(
  v.record(v.string(), VariableValueSchema),
  v.description('A map of variable name-value pairs that represent an observation.'),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const PredictInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('A unique identifier of the <code>MLModel</code>.')),
  ]),
  Record: RecordSchema,
  PredictEndpoint: VipURLSchema,
})

export type PredictInput = v.InferOutput<typeof PredictInputSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const PredictorNotMountedExceptionSchema = v.any()

export type PredictorNotMountedException = v.InferOutput<typeof PredictorNotMountedExceptionSchema>

export const UpdateBatchPredictionOutputSchema = v.pipe(
  v.partial(
    v.object({
      BatchPredictionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>BatchPrediction</code> during creation. This value should be identical to the value of the <code>BatchPredictionId</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>UpdateBatchPrediction</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  ),
)

export type UpdateBatchPredictionOutput = v.InferOutput<typeof UpdateBatchPredictionOutputSchema>

export const UpdateBatchPredictionInputSchema = v.object({
  BatchPredictionId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID assigned to the <code>BatchPrediction</code> during creation.'),
    ),
  ]),
  BatchPredictionName: v.intersect([
    EntityNameSchema,
    v.pipe(
      v.any(),
      v.description('A new user-supplied name or description of the <code>BatchPrediction</code>.'),
    ),
  ]),
})

export type UpdateBatchPredictionInput = v.InferOutput<typeof UpdateBatchPredictionInputSchema>

export const UpdateDataSourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataSourceId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>DataSource</code> during creation. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>UpdateDataSource</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  ),
)

export type UpdateDataSourceOutput = v.InferOutput<typeof UpdateDataSourceOutputSchema>

export const UpdateDataSourceInputSchema = v.object({
  DataSourceId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID assigned to the <code>DataSource</code> during creation.'),
    ),
  ]),
  DataSourceName: v.intersect([
    EntityNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A new user-supplied name or description of the <code>DataSource</code> that will replace the current description. ',
      ),
    ),
  ]),
})

export type UpdateDataSourceInput = v.InferOutput<typeof UpdateDataSourceInputSchema>

export const UpdateEvaluationOutputSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>Evaluation</code> during creation. This value should be identical to the value of the <code>Evaluation</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>UpdateEvaluation</code> operation.</p> <p>You can see the updated content by using the <code>GetEvaluation</code> operation.</p>',
  ),
)

export type UpdateEvaluationOutput = v.InferOutput<typeof UpdateEvaluationOutputSchema>

export const UpdateEvaluationInputSchema = v.object({
  EvaluationId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID assigned to the <code>Evaluation</code> during creation.'),
    ),
  ]),
  EvaluationName: v.intersect([
    EntityNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A new user-supplied name or description of the <code>Evaluation</code> that will replace the current content. ',
      ),
    ),
  ]),
})

export type UpdateEvaluationInput = v.InferOutput<typeof UpdateEvaluationInputSchema>

export const UpdateMLModelOutputSchema = v.pipe(
  v.partial(
    v.object({
      MLModelId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID assigned to the <code>MLModel</code> during creation. This value should be identical to the value of the <code>MLModelID</code> in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of an <code>UpdateMLModel</code> operation.</p> <p>You can see the updated content by using the <code>GetMLModel</code> operation.</p>',
  ),
)

export type UpdateMLModelOutput = v.InferOutput<typeof UpdateMLModelOutputSchema>

export const UpdateMLModelInputSchema = v.object({
  MLModelId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID assigned to the <code>MLModel</code> during creation.')),
  ]),
  MLModelName: v.optional(
    v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('A user-supplied name or description of the <code>MLModel</code>.'),
      ),
    ]),
  ),
  ScoreThreshold: v.optional(
    v.intersect([
      ScoreThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>ScoreThreshold</code> used in binary classification <code>MLModel</code> that marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the <code>ScoreThreshold</code> receive a positive result from the <code>MLModel</code>, such as <code>true</code>. Output values less than the <code>ScoreThreshold</code> receive a negative response from the <code>MLModel</code>, such as <code>false</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateMLModelInput = v.InferOutput<typeof UpdateMLModelInputSchema>

export const DetailsAttributesSchema = v.pipe(
  v.picklist(['PredictiveModelType', 'Algorithm']),
  v.description(
    '<p>Contains the key values of <code>DetailsMap</code>:</p> <ul> <li> <p> <code>PredictiveModelType</code> - Indicates the type of the <code>MLModel</code>.</p> </li> <li> <p> <code>Algorithm</code> - Indicates the algorithm that was used for the <code>MLModel</code>.</p> </li> </ul>',
  ),
)

export type DetailsAttributes = v.InferOutput<typeof DetailsAttributesSchema>

export const PerformanceMetricsPropertyKeySchema = v.string()

export type PerformanceMetricsPropertyKey = v.InferOutput<
  typeof PerformanceMetricsPropertyKeySchema
>

export const VariableNameSchema = v.pipe(
  v.string(),
  v.description(
    "The name of a variable. Currently it's used to specify the name of the target value, label, weight, and tags.",
  ),
)

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonML20141212AddTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateBatchPredictionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateBatchPrediction'),
  }),
  json: CreateBatchPredictionInputSchema,
  response: CreateBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRDSHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateDataSourceFromRDS'),
  }),
  json: CreateDataSourceFromRDSInputSchema,
  response: CreateDataSourceFromRDSOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateDataSourceFromRedshift'),
  }),
  json: CreateDataSourceFromRedshiftInputSchema,
  response: CreateDataSourceFromRedshiftOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromS3Handler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateDataSourceFromS3'),
  }),
  json: CreateDataSourceFromS3InputSchema,
  response: CreateDataSourceFromS3OutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateEvaluationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateEvaluation'),
  }),
  json: CreateEvaluationInputSchema,
  response: CreateEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateMLModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateMLModel'),
  }),
  json: CreateMLModelInputSchema,
  response: CreateMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateRealtimeEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.CreateRealtimeEndpoint'),
  }),
  json: CreateRealtimeEndpointInputSchema,
  response: CreateRealtimeEndpointOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteBatchPredictionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteBatchPrediction'),
  }),
  json: DeleteBatchPredictionInputSchema,
  response: DeleteBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteDataSourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteDataSource'),
  }),
  json: DeleteDataSourceInputSchema,
  response: DeleteDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteEvaluationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteEvaluation'),
  }),
  json: DeleteEvaluationInputSchema,
  response: DeleteEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteMLModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteMLModel'),
  }),
  json: DeleteMLModelInputSchema,
  response: DeleteMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteRealtimeEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteRealtimeEndpoint'),
  }),
  json: DeleteRealtimeEndpointInputSchema,
  response: DeleteRealtimeEndpointOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DeleteTags'),
  }),
  json: DeleteTagsInputSchema,
  response: DeleteTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeBatchPredictionsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DescribeBatchPredictions'),
  }),
  json: DescribeBatchPredictionsInputSchema,
  response: DescribeBatchPredictionsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeDataSourcesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DescribeDataSources'),
  }),
  json: DescribeDataSourcesInputSchema,
  response: DescribeDataSourcesOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeEvaluationsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DescribeEvaluations'),
  }),
  json: DescribeEvaluationsInputSchema,
  response: DescribeEvaluationsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeMLModelsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DescribeMLModels'),
  }),
  json: DescribeMLModelsInputSchema,
  response: DescribeMLModelsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.DescribeTags'),
  }),
  json: DescribeTagsInputSchema,
  response: DescribeTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetBatchPredictionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.GetBatchPrediction'),
  }),
  json: GetBatchPredictionInputSchema,
  response: GetBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetDataSourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.GetDataSource'),
  }),
  json: GetDataSourceInputSchema,
  response: GetDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetEvaluationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.GetEvaluation'),
  }),
  json: GetEvaluationInputSchema,
  response: GetEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetMLModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.GetMLModel'),
  }),
  json: GetMLModelInputSchema,
  response: GetMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212PredictHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.Predict'),
  }),
  json: PredictInputSchema,
  response: PredictOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateBatchPredictionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.UpdateBatchPrediction'),
  }),
  json: UpdateBatchPredictionInputSchema,
  response: UpdateBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateDataSourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.UpdateDataSource'),
  }),
  json: UpdateDataSourceInputSchema,
  response: UpdateDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateEvaluationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.UpdateEvaluation'),
  }),
  json: UpdateEvaluationInputSchema,
  response: UpdateEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateMLModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonML_20141212.UpdateMLModel'),
  }),
  json: UpdateMLModelInputSchema,
  response: UpdateMLModelOutputSchema,
})
