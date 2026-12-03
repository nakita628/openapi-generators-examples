import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EntityIdSchema = Type.String({
  ref: 'EntityId',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 64,
})

export type EntityId = Static<typeof EntityIdSchema>

export const TaggableResourceTypeSchema = Type.Union(
  [
    Type.Literal('BatchPrediction'),
    Type.Literal('DataSource'),
    Type.Literal('Evaluation'),
    Type.Literal('MLModel'),
  ],
  { ref: 'TaggableResourceType' },
)

export type TaggableResourceType = Static<typeof TaggableResourceTypeSchema>

export const AddTagsOutputSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the ML object that was tagged.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        TaggableResourceTypeSchema,
        Type.Any({ description: 'The type of the ML object that was tagged.' }),
      ]),
    ),
  },
  { ref: 'AddTagsOutput', description: 'Amazon ML returns the following elements.' },
)

export type AddTagsOutput = Static<typeof AddTagsOutputSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'A unique identifier for the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'An optional string, typically used to describe or define the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description: 'A custom key-value pair associated with an ML object, such as an ML model.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', maxItems: 100 })

export type TagList = Static<typeof TagListSchema>

export const AddTagsInputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The key-value pairs to use to create tags. If you specify a key without specifying a value, Amazon ML creates a tag with the specified key and a value of null.',
      }),
    ]),
    ResourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the ML object to tag. For example, <code>exampleModelId</code>.',
      }),
    ]),
    ResourceType: Type.Intersect([
      TaggableResourceTypeSchema,
      Type.Any({ description: 'The type of the ML object to tag.' }),
    ]),
  },
  { ref: 'AddTagsInput' },
)

export type AddTagsInput = Static<typeof AddTagsInputSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = Type.Any({ ref: 'TagLimitExceededException' })

export type TagLimitExceededException = Static<typeof TagLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const CreateBatchPredictionOutputSchema = Type.Object(
  {
    BatchPredictionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value is identical to the value of the <code>BatchPredictionId</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBatchPredictionOutput',
    description:
      '<p> Represents the output of a <code>CreateBatchPrediction</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateBatchPrediction</code> operation is asynchronous. You can poll for status updates by using the <code>&gt;GetBatchPrediction</code> operation and checking the <code>Status</code> parameter of the result. </p>',
  },
)

export type CreateBatchPredictionOutput = Static<typeof CreateBatchPredictionOutputSchema>

export const EntityNameSchema = Type.String({
  ref: 'EntityName',
  pattern: '.*\\S.*|^$',
  maxLength: 1024,
  description: 'A user-supplied name or description of the Amazon ML resource.',
})

export type EntityName = Static<typeof EntityNameSchema>

export const S3UrlSchema = Type.String({
  ref: 'S3Url',
  pattern: 's3://([^/]+)(/.*)?',
  maxLength: 2048,
  description: 'A reference to a file or bucket on Amazon Simple Storage Service (Amazon S3).',
})

export type S3Url = Static<typeof S3UrlSchema>

export const CreateBatchPredictionInputSchema = Type.Object(
  {
    BatchPredictionId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      }),
    ]),
    BatchPredictionName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'A user-supplied name or description of the <code>BatchPrediction</code>. <code>BatchPredictionName</code> can only use the UTF-8 character set.',
        }),
      ]),
    ),
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The ID of the <code>MLModel</code> that will generate predictions for the group of observations. ',
      }),
    ]),
    BatchPredictionDataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
      }),
    ]),
    OutputUri: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          "<p>The location of an Amazon Simple Storage Service (Amazon S3) bucket or directory to store the batch prediction results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.</p> <p>Amazon ML needs permissions to store and retrieve the logs on your behalf. For information about how to set permissions, see the <a href=\"https://docs.aws.amazon.com/machine-learning/latest/dg\">Amazon Machine Learning Developer Guide</a>.</p>",
      }),
    ]),
  },
  { ref: 'CreateBatchPredictionInput' },
)

export type CreateBatchPredictionInput = Static<typeof CreateBatchPredictionInputSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataSourceFromRDSOutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDataSourceFromRDSOutput',
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRDS</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRDS</code>&gt; operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. You can inspect the <code>Message</code> when <code>Status</code> shows up as <code>FAILED</code>. You can also check the progress of the copy operation by going to the <code>DataPipeline</code> console and looking up the pipeline using the <code>pipelineId </code> from the describe call.</p>',
  },
)

export type CreateDataSourceFromRDSOutput = Static<typeof CreateDataSourceFromRDSOutputSchema>

export const RDSInstanceIdentifierSchema = Type.String({
  ref: 'RDSInstanceIdentifier',
  pattern: '[a-z0-9-]+',
  minLength: 1,
  maxLength: 63,
  description: 'Identifier of RDS DB Instances.',
})

export type RDSInstanceIdentifier = Static<typeof RDSInstanceIdentifierSchema>

export const RDSDatabaseNameSchema = Type.String({
  ref: 'RDSDatabaseName',
  minLength: 1,
  maxLength: 64,
  description: 'The name of a database hosted on an RDS DB instance.',
})

export type RDSDatabaseName = Static<typeof RDSDatabaseNameSchema>

export const RDSDatabaseSchema = Type.Object(
  {
    InstanceIdentifier: Type.Intersect([
      RDSInstanceIdentifierSchema,
      Type.Any({ description: 'The ID of an RDS DB instance.' }),
    ]),
    DatabaseName: RDSDatabaseNameSchema,
  },
  { ref: 'RDSDatabase', description: 'The database details of an Amazon RDS database.' },
)

export type RDSDatabase = Static<typeof RDSDatabaseSchema>

export const RDSSelectSqlQuerySchema = Type.String({
  ref: 'RDSSelectSqlQuery',
  minLength: 1,
  maxLength: 16777216,
  description:
    'The SQL query to be executed against the Amazon RDS database. The SQL query should be valid for the Amazon RDS type being used.',
})

export type RDSSelectSqlQuery = Static<typeof RDSSelectSqlQuerySchema>

export const RDSDatabaseUsernameSchema = Type.String({
  ref: 'RDSDatabaseUsername',
  minLength: 1,
  maxLength: 128,
  description:
    'The username to be used by Amazon ML to connect to database on an Amazon RDS instance. The username should have sufficient permissions to execute an <code>RDSSelectSqlQuery</code> query.',
})

export type RDSDatabaseUsername = Static<typeof RDSDatabaseUsernameSchema>

export const RDSDatabasePasswordSchema = Type.String({
  ref: 'RDSDatabasePassword',
  minLength: 8,
  maxLength: 128,
  description:
    'The password to be used by Amazon ML to connect to a database on an RDS DB instance. The password should have sufficient permissions to execute the <code>RDSSelectQuery</code> query.',
})

export type RDSDatabasePassword = Static<typeof RDSDatabasePasswordSchema>

export const RDSDatabaseCredentialsSchema = Type.Object(
  { Username: RDSDatabaseUsernameSchema, Password: RDSDatabasePasswordSchema },
  {
    ref: 'RDSDatabaseCredentials',
    description: 'The database credentials to connect to a database on an RDS DB instance.',
  },
)

export type RDSDatabaseCredentials = Static<typeof RDSDatabaseCredentialsSchema>

export const DataRearrangementSchema = Type.String({ ref: 'DataRearrangement' })

export type DataRearrangement = Static<typeof DataRearrangementSchema>

export const DataSchemaSchema = Type.String({
  ref: 'DataSchema',
  maxLength: 131071,
  description:
    '<p>The schema of a <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>. The DataSource schema is expressed in JSON format.</p> <p> <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>{ "version": "1.0", "recordAnnotationFieldName": "F1", "recordWeightFieldName": "F2", "targetFieldName": "F3", "dataFormat": "CSV", "dataFileContainsHeader": true, "variables": [ { "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ], "excludedVariableNames": [ "F6" ] }</p>',
})

export type DataSchema = Static<typeof DataSchemaSchema>

export const EDPResourceRoleSchema = Type.String({
  ref: 'EDPResourceRole',
  minLength: 1,
  maxLength: 64,
})

export type EDPResourceRole = Static<typeof EDPResourceRoleSchema>

export const EDPServiceRoleSchema = Type.String({
  ref: 'EDPServiceRole',
  minLength: 1,
  maxLength: 64,
})

export type EDPServiceRole = Static<typeof EDPServiceRoleSchema>

export const EDPSubnetIdSchema = Type.String({ ref: 'EDPSubnetId', minLength: 1, maxLength: 255 })

export type EDPSubnetId = Static<typeof EDPSubnetIdSchema>

export const EDPSecurityGroupIdSchema = Type.String({
  ref: 'EDPSecurityGroupId',
  minLength: 1,
  maxLength: 255,
})

export type EDPSecurityGroupId = Static<typeof EDPSecurityGroupIdSchema>

export const EDPSecurityGroupIdsSchema = Type.Array(EDPSecurityGroupIdSchema, {
  ref: 'EDPSecurityGroupIds',
})

export type EDPSecurityGroupIds = Static<typeof EDPSecurityGroupIdsSchema>

export const RDSDataSpecSchema = Type.Object(
  {
    DatabaseInformation: Type.Intersect([
      RDSDatabaseSchema,
      Type.Any({
        description:
          'Describes the <code>DatabaseName</code> and <code>InstanceIdentifier</code> of an Amazon RDS database.',
      }),
    ]),
    SelectSqlQuery: Type.Intersect([
      RDSSelectSqlQuerySchema,
      Type.Any({
        description:
          'The query that is used to retrieve the observation data for the <code>DataSource</code>.',
      }),
    ]),
    DatabaseCredentials: Type.Intersect([
      RDSDatabaseCredentialsSchema,
      Type.Any({
        description:
          'The AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon RDS database.',
      }),
    ]),
    S3StagingLocation: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          'The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.',
      }),
    ]),
    DataRearrangement: Type.Optional(
      Type.Intersect([
        DataRearrangementSchema,
        Type.Any({
          description:
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataSchema: Type.Optional(
      Type.Intersect([
        DataSchemaSchema,
        Type.Any({
          description:
            '<p>A JSON string that represents the schema for an Amazon RDS <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
        }),
      ]),
    ),
    DataSchemaUri: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({ description: 'The Amazon S3 location of the <code>DataSchema</code>. ' }),
      ]),
    ),
    ResourceRole: Type.Intersect([
      EDPResourceRoleSchema,
      Type.Any({
        description:
          'The role (DataPipelineDefaultResourceRole) assumed by an Amazon Elastic Compute Cloud (Amazon EC2) instance to carry out the copy operation from Amazon RDS to an Amazon S3 task. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
      }),
    ]),
    ServiceRole: Type.Intersect([
      EDPServiceRoleSchema,
      Type.Any({
        description:
          'The role (DataPipelineDefaultRole) assumed by AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
      }),
    ]),
    SubnetId: Type.Intersect([
      EDPSubnetIdSchema,
      Type.Any({
        description:
          'The subnet ID to be used to access a VPC-based RDS DB instance. This attribute is used by Data Pipeline to carry out the copy task from Amazon RDS to Amazon S3.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      EDPSecurityGroupIdsSchema,
      Type.Any({
        description:
          'The security group IDs to be used to access a VPC-based RDS DB instance. Ensure that there are appropriate ingress rules set up to allow access to the RDS DB instance. This attribute is used by Data Pipeline to carry out the copy operation from Amazon RDS to an Amazon S3 task.',
      }),
    ]),
  },
  {
    ref: 'RDSDataSpec',
    description:
      'The data specification of an Amazon Relational Database Service (Amazon RDS) <code>DataSource</code>.',
  },
)

export type RDSDataSpec = Static<typeof RDSDataSpecSchema>

export const RoleARNSchema = Type.String({
  ref: 'RoleARN',
  minLength: 1,
  maxLength: 110,
  description:
    'The Amazon Resource Name (ARN) of an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html#roles-about-termsandconcepts">AWS IAM Role</a>, such as the following: arn:aws:iam::account:role/rolename. ',
})

export type RoleARN = Static<typeof RoleARNSchema>

export const ComputeStatisticsSchema = Type.Boolean({ ref: 'ComputeStatistics' })

export type ComputeStatistics = Static<typeof ComputeStatisticsSchema>

export const CreateDataSourceFromRDSInputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A user-supplied ID that uniquely identifies the <code>DataSource</code>. Typically, an Amazon Resource Number (ARN) becomes the ID for a <code>DataSource</code>.',
      }),
    ]),
    DataSourceName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>DataSource</code>.',
        }),
      ]),
    ),
    RDSData: Type.Intersect([
      RDSDataSpecSchema,
      Type.Any({
        description:
          '<p>The data specification of an Amazon RDS <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon RDS database.</p> </li> <li> <p> <code>InstanceIdentifier </code> - A unique identifier for the Amazon RDS database instance.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon RDS database.</p> </li> <li> <p>ResourceRole - A role (DataPipelineDefaultResourceRole) assumed by an EC2 instance to carry out the copy task from Amazon RDS to Amazon Simple Storage Service (Amazon S3). For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>ServiceRole - A role (DataPipelineDefaultRole) assumed by the AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>SecurityInfo - The security information to use to access an RDS DB instance. You need to set up appropriate ingress rules for the security entity IDs provided to allow access to the Amazon RDS instance. Specify a [<code>SubnetId</code>, <code>SecurityGroupIds</code>] pair for a VPC-based RDS DB instance.</p> </li> <li> <p>SelectSqlQuery - A query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          "<p>The role that Amazon ML assumes on behalf of the user to create and activate a data pipeline in the user's account and copy data using the <code>SelectSqlQuery</code> query from Amazon RDS to Amazon S3.</p> <p/>",
      }),
    ]),
    ComputeStatistics: Type.Optional(
      Type.Intersect([
        ComputeStatisticsSchema,
        Type.Any({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceFromRDSInput' },
)

export type CreateDataSourceFromRDSInput = Static<typeof CreateDataSourceFromRDSInputSchema>

export const CreateDataSourceFromRedshiftOutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDataSourceFromRedshiftOutput',
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRedshift</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRedshift</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export type CreateDataSourceFromRedshiftOutput = Static<
  typeof CreateDataSourceFromRedshiftOutputSchema
>

export const RedshiftDatabaseNameSchema = Type.String({
  ref: 'RedshiftDatabaseName',
  pattern: '[a-z0-9]+',
  minLength: 1,
  maxLength: 64,
  description: 'The name of a database hosted on an Amazon Redshift cluster.',
})

export type RedshiftDatabaseName = Static<typeof RedshiftDatabaseNameSchema>

export const RedshiftClusterIdentifierSchema = Type.String({
  ref: 'RedshiftClusterIdentifier',
  pattern: '[a-z0-9-]+',
  minLength: 1,
  maxLength: 63,
  description: 'The ID of an Amazon Redshift cluster.',
})

export type RedshiftClusterIdentifier = Static<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseSchema = Type.Object(
  { DatabaseName: RedshiftDatabaseNameSchema, ClusterIdentifier: RedshiftClusterIdentifierSchema },
  {
    ref: 'RedshiftDatabase',
    description:
      'Describes the database details required to connect to an Amazon Redshift database.',
  },
)

export type RedshiftDatabase = Static<typeof RedshiftDatabaseSchema>

export const RedshiftSelectSqlQuerySchema = Type.String({
  ref: 'RedshiftSelectSqlQuery',
  minLength: 1,
  maxLength: 16777216,
  description:
    ' Describes the SQL query to execute on the Amazon Redshift database. The SQL query should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_SELECT_synopsis.html">SELECT</a>. ',
})

export type RedshiftSelectSqlQuery = Static<typeof RedshiftSelectSqlQuerySchema>

export const RedshiftDatabaseUsernameSchema = Type.String({
  ref: 'RedshiftDatabaseUsername',
  minLength: 1,
  maxLength: 128,
  description:
    'A username to be used by Amazon Machine Learning (Amazon ML)to connect to a database on an Amazon Redshift cluster. The username should have sufficient permissions to execute the <code>RedshiftSelectSqlQuery</code> query. The username should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
})

export type RedshiftDatabaseUsername = Static<typeof RedshiftDatabaseUsernameSchema>

export const RedshiftDatabasePasswordSchema = Type.String({
  ref: 'RedshiftDatabasePassword',
  minLength: 8,
  maxLength: 64,
  description:
    'A password to be used by Amazon ML to connect to a database on an Amazon Redshift cluster. The password should have sufficient permissions to execute a <code>RedshiftSelectSqlQuery</code> query. The password should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
})

export type RedshiftDatabasePassword = Static<typeof RedshiftDatabasePasswordSchema>

export const RedshiftDatabaseCredentialsSchema = Type.Object(
  { Username: RedshiftDatabaseUsernameSchema, Password: RedshiftDatabasePasswordSchema },
  {
    ref: 'RedshiftDatabaseCredentials',
    description:
      'Describes the database credentials for connecting to a database on an Amazon Redshift cluster.',
  },
)

export type RedshiftDatabaseCredentials = Static<typeof RedshiftDatabaseCredentialsSchema>

export const RedshiftDataSpecSchema = Type.Object(
  {
    DatabaseInformation: Type.Intersect([
      RedshiftDatabaseSchema,
      Type.Any({
        description:
          'Describes the <code>DatabaseName</code> and <code>ClusterIdentifier</code> for an Amazon Redshift <code>DataSource</code>.',
      }),
    ]),
    SelectSqlQuery: Type.Intersect([
      RedshiftSelectSqlQuerySchema,
      Type.Any({
        description:
          'Describes the SQL Query to execute on an Amazon Redshift database for an Amazon Redshift <code>DataSource</code>.',
      }),
    ]),
    DatabaseCredentials: Type.Intersect([
      RedshiftDatabaseCredentialsSchema,
      Type.Any({
        description:
          'Describes AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon Redshift database.',
      }),
    ]),
    S3StagingLocation: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          'Describes an Amazon S3 location to store the result set of the <code>SelectSqlQuery</code> query.',
      }),
    ]),
    DataRearrangement: Type.Optional(
      Type.Intersect([
        DataRearrangementSchema,
        Type.Any({
          description:
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataSchema: Type.Optional(
      Type.Intersect([
        DataSchemaSchema,
        Type.Any({
          description:
            '<p>A JSON string that represents the schema for an Amazon Redshift <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
        }),
      ]),
    ),
    DataSchemaUri: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'Describes the schema location for an Amazon Redshift <code>DataSource</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftDataSpec',
    description: 'Describes the data specification of an Amazon Redshift <code>DataSource</code>.',
  },
)

export type RedshiftDataSpec = Static<typeof RedshiftDataSpecSchema>

export const CreateDataSourceFromRedshiftInputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
      }),
    ]),
    DataSourceName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>DataSource</code>. ',
        }),
      ]),
    ),
    DataSpec: Type.Intersect([
      RedshiftDataSpecSchema,
      Type.Any({
        description:
          '<p>The data specification of an Amazon Redshift <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon Redshift database.</p> </li> <li> <p> <code> ClusterIdentifier</code> - The unique ID for the Amazon Redshift cluster.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - The AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon Redshift database.</p> </li> <li> <p>SelectSqlQuery - The query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon Simple Storage Service (Amazon S3) location for staging Amazon Redshift data. The data retrieved from Amazon Redshift using the <code>SelectSqlQuery</code> query is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>DataSource</code>.</p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          '<p>A fully specified role Amazon Resource Name (ARN). Amazon ML assumes the role on behalf of the user to create the following:</p> <ul> <li> <p>A security group to allow Amazon ML to execute the <code>SelectSqlQuery</code> query on an Amazon Redshift cluster</p> </li> <li> <p>An Amazon S3 bucket policy to grant Amazon ML read/write permissions on the <code>S3StagingLocation</code> </p> </li> </ul>',
      }),
    ]),
    ComputeStatistics: Type.Optional(
      Type.Intersect([
        ComputeStatisticsSchema,
        Type.Any({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code>DataSource</code> needs to be used for <code>MLModel</code> training.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceFromRedshiftInput' },
)

export type CreateDataSourceFromRedshiftInput = Static<
  typeof CreateDataSourceFromRedshiftInputSchema
>

export const CreateDataSourceFromS3OutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDataSourceFromS3Output',
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromS3</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromS3</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export type CreateDataSourceFromS3Output = Static<typeof CreateDataSourceFromS3OutputSchema>

export const S3DataSpecSchema = Type.Object(
  {
    DataLocationS3: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          'The location of the data file(s) used by a <code>DataSource</code>. The URI specifies a data file or an Amazon Simple Storage Service (Amazon S3) directory or bucket containing data files.',
      }),
    ]),
    DataRearrangement: Type.Optional(
      Type.Intersect([
        DataRearrangementSchema,
        Type.Any({
          description:
            '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DataSchema: Type.Optional(
      Type.Intersect([
        DataSchemaSchema,
        Type.Any({
          description:
            '<p> A JSON string that represents the schema for an Amazon S3 <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
        }),
      ]),
    ),
    DataSchemaLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'Describes the schema location in Amazon S3. You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DataSpec',
    description: ' Describes the data specification of a <code>DataSource</code>.',
  },
)

export type S3DataSpec = Static<typeof S3DataSpecSchema>

export const CreateDataSourceFromS3InputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A user-supplied identifier that uniquely identifies the <code>DataSource</code>. ',
      }),
    ]),
    DataSourceName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>DataSource</code>. ',
        }),
      ]),
    ),
    DataSpec: Type.Intersect([
      S3DataSpecSchema,
      Type.Any({
        description:
          '<p>The data specification of a <code>DataSource</code>:</p> <ul> <li> <p>DataLocationS3 - The Amazon S3 location of the observation data.</p> </li> <li> <p>DataSchemaLocationS3 - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
    ]),
    ComputeStatistics: Type.Optional(
      Type.Intersect([
        ComputeStatisticsSchema,
        Type.Any({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceFromS3Input' },
)

export type CreateDataSourceFromS3Input = Static<typeof CreateDataSourceFromS3InputSchema>

export const CreateEvaluationOutputSchema = Type.Object(
  {
    EvaluationId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEvaluationOutput',
    description:
      '<p> Represents the output of a <code>CreateEvaluation</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p> <code>CreateEvaluation</code> operation is asynchronous. You can poll for status updates by using the <code>GetEvcaluation</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export type CreateEvaluationOutput = Static<typeof CreateEvaluationOutputSchema>

export const CreateEvaluationInputSchema = Type.Object(
  {
    EvaluationId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'A user-supplied ID that uniquely identifies the <code>Evaluation</code>.',
      }),
    ]),
    EvaluationName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>Evaluation</code>.',
        }),
      ]),
    ),
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          '<p>The ID of the <code>MLModel</code> to evaluate.</p> <p>The schema used in creating the <code>MLModel</code> must match the schema of the <code>DataSource</code> used in the <code>Evaluation</code>.</p>',
      }),
    ]),
    EvaluationDataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DataSource</code> for the evaluation. The schema of the <code>DataSource</code> must match the schema used to create the <code>MLModel</code>.',
      }),
    ]),
  },
  { ref: 'CreateEvaluationInput' },
)

export type CreateEvaluationInput = Static<typeof CreateEvaluationInputSchema>

export const CreateMLModelOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateMLModelOutput',
    description:
      '<p> Represents the output of a <code>CreateMLModel</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateMLModel</code> operation is asynchronous. You can poll for status updates by using the <code>GetMLModel</code> operation and checking the <code>Status</code> parameter. </p>',
  },
)

export type CreateMLModelOutput = Static<typeof CreateMLModelOutputSchema>

export const MLModelTypeSchema = Type.Union(
  [Type.Literal('REGRESSION'), Type.Literal('BINARY'), Type.Literal('MULTICLASS')],
  { ref: 'MLModelType' },
)

export type MLModelType = Static<typeof MLModelTypeSchema>

export const StringTypeSchema = Type.String({ ref: 'StringType', description: 'String type.' })

export type StringType = Static<typeof StringTypeSchema>

export const TrainingParametersSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'TrainingParameters',
})

export type TrainingParameters = Static<typeof TrainingParametersSchema>

export const RecipeSchema = Type.String({ ref: 'Recipe', maxLength: 131071 })

export type Recipe = Static<typeof RecipeSchema>

export const CreateMLModelInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
      }),
    ]),
    MLModelName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>MLModel</code>.',
        }),
      ]),
    ),
    MLModelType: Type.Intersect([
      MLModelTypeSchema,
      Type.Any({
        description:
          '<p>The category of supervised learning that this <code>MLModel</code> will address. Choose from the following types:</p> <ul> <li> <p>Choose <code>REGRESSION</code> if the <code>MLModel</code> will be used to predict a numeric value.</p> </li> <li> <p>Choose <code>BINARY</code> if the <code>MLModel</code> result has two possible values.</p> </li> <li> <p>Choose <code>MULTICLASS</code> if the <code>MLModel</code> result has a limited number of values.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>.</p>',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        TrainingParametersSchema,
        Type.Any({
          description:
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
        }),
      ]),
    ),
    TrainingDataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The <code>DataSource</code> that points to the training data.' }),
    ]),
    Recipe: Type.Optional(
      Type.Intersect([
        RecipeSchema,
        Type.Any({
          description:
            "The data recipe for creating the <code>MLModel</code>. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        }),
      ]),
    ),
    RecipeUri: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            "The Amazon Simple Storage Service (Amazon S3) location and file name that contains the <code>MLModel</code> recipe. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        }),
      ]),
    ),
  },
  { ref: 'CreateMLModelInput' },
)

export type CreateMLModelInput = Static<typeof CreateMLModelInputSchema>

export const IntegerTypeSchema = Type.Integer({
  ref: 'IntegerType',
  description: 'Integer type that is a 32-bit signed number.',
})

export type IntegerType = Static<typeof IntegerTypeSchema>

export const EpochTimeSchema = Type.String({
  ref: 'EpochTime',
  format: 'date-time',
  description: 'A timestamp represented in epoch time.',
})

export type EpochTime = Static<typeof EpochTimeSchema>

export const VipURLSchema = Type.String({
  ref: 'VipURL',
  pattern: 'https://[a-zA-Z0-9-.]*\\.amazon(aws)?\\.com[/]?',
  maxLength: 2048,
})

export type VipURL = Static<typeof VipURLSchema>

export const RealtimeEndpointStatusSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('READY'), Type.Literal('UPDATING'), Type.Literal('FAILED')],
  { ref: 'RealtimeEndpointStatus' },
)

export type RealtimeEndpointStatus = Static<typeof RealtimeEndpointStatusSchema>

export const RealtimeEndpointInfoSchema = Type.Object(
  {
    PeakRequestsPerSecond: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({
          description:
            ' The maximum processing rate for the real-time endpoint for <code>MLModel</code>, measured in incoming requests per second.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the request to create the real-time endpoint for the <code>MLModel</code> was received. The time is expressed in epoch time.',
        }),
      ]),
    ),
    EndpointUrl: Type.Optional(
      Type.Intersect([
        VipURLSchema,
        Type.Any({
          description:
            '<p>The URI that specifies where to send real-time prediction requests for the <code>MLModel</code>.</p> <p> <b>Note:</b> The application must wait until the real-time endpoint is ready before using this URI.</p>',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([
        RealtimeEndpointStatusSchema,
        Type.Any({
          description:
            '<p> The current status of the real-time endpoint for the <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>NONE</code> - Endpoint does not exist or was previously deleted.</p> </li> <li> <p> <code>READY</code> - Endpoint is ready to be used for real-time predictions.</p> </li> <li> <p> <code>UPDATING</code> - Updating/creating the endpoint. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RealtimeEndpointInfo',
    description: ' Describes the real-time endpoint information for an <code>MLModel</code>.',
  },
)

export type RealtimeEndpointInfo = Static<typeof RealtimeEndpointInfoSchema>

export const CreateRealtimeEndpointOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
        }),
      ]),
    ),
    RealtimeEndpointInfo: Type.Optional(
      Type.Intersect([
        RealtimeEndpointInfoSchema,
        Type.Any({ description: 'The endpoint information of the <code>MLModel</code> ' }),
      ]),
    ),
  },
  {
    ref: 'CreateRealtimeEndpointOutput',
    description:
      '<p>Represents the output of an <code>CreateRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>.</p> <p> <b>Note:</b> The endpoint information includes the URI of the <code>MLModel</code>; that is, the location to send online prediction requests for the specified <code>MLModel</code>.</p>',
  },
)

export type CreateRealtimeEndpointOutput = Static<typeof CreateRealtimeEndpointOutputSchema>

export const CreateRealtimeEndpointInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
    ]),
  },
  { ref: 'CreateRealtimeEndpointInput' },
)

export type CreateRealtimeEndpointInput = Static<typeof CreateRealtimeEndpointInputSchema>

export const DeleteBatchPredictionOutputSchema = Type.Object(
  {
    BatchPredictionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteBatchPredictionOutput',
    description:
      '<p> Represents the output of a <code>DeleteBatchPrediction</code> operation.</p> <p>You can use the <code>GetBatchPrediction</code> operation and check the value of the <code>Status</code> parameter to see whether a <code>BatchPrediction</code> is marked as <code>DELETED</code>.</p>',
  },
)

export type DeleteBatchPredictionOutput = Static<typeof DeleteBatchPredictionOutputSchema>

export const DeleteBatchPredictionInputSchema = Type.Object(
  {
    BatchPredictionId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      }),
    ]),
  },
  { ref: 'DeleteBatchPredictionInput' },
)

export type DeleteBatchPredictionInput = Static<typeof DeleteBatchPredictionInputSchema>

export const DeleteDataSourceOutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteDataSourceOutput',
    description: ' Represents the output of a <code>DeleteDataSource</code> operation.',
  },
)

export type DeleteDataSourceOutput = Static<typeof DeleteDataSourceOutputSchema>

export const DeleteDataSourceInputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
      }),
    ]),
  },
  { ref: 'DeleteDataSourceInput' },
)

export type DeleteDataSourceInput = Static<typeof DeleteDataSourceInputSchema>

export const DeleteEvaluationOutputSchema = Type.Object(
  {
    EvaluationId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteEvaluationOutput',
    description:
      '<p> Represents the output of a <code>DeleteEvaluation</code> operation. The output indicates that Amazon Machine Learning (Amazon ML) received the request.</p> <p>You can use the <code>GetEvaluation</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>Evaluation</code> is marked as <code>DELETED</code>.</p>',
  },
)

export type DeleteEvaluationOutput = Static<typeof DeleteEvaluationOutputSchema>

export const DeleteEvaluationInputSchema = Type.Object(
  {
    EvaluationId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A user-supplied ID that uniquely identifies the <code>Evaluation</code> to delete.',
      }),
    ]),
  },
  { ref: 'DeleteEvaluationInput' },
)

export type DeleteEvaluationInput = Static<typeof DeleteEvaluationInputSchema>

export const DeleteMLModelOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelID</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteMLModelOutput',
    description:
      '<p>Represents the output of a <code>DeleteMLModel</code> operation.</p> <p>You can use the <code>GetMLModel</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>MLModel</code> is marked as <code>DELETED</code>.</p>',
  },
)

export type DeleteMLModelOutput = Static<typeof DeleteMLModelOutputSchema>

export const DeleteMLModelInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
      }),
    ]),
  },
  { ref: 'DeleteMLModelInput' },
)

export type DeleteMLModelInput = Static<typeof DeleteMLModelInputSchema>

export const DeleteRealtimeEndpointOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
        }),
      ]),
    ),
    RealtimeEndpointInfo: Type.Optional(
      Type.Intersect([
        RealtimeEndpointInfoSchema,
        Type.Any({ description: 'The endpoint information of the <code>MLModel</code> ' }),
      ]),
    ),
  },
  {
    ref: 'DeleteRealtimeEndpointOutput',
    description:
      '<p>Represents the output of an <code>DeleteRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>. </p>',
  },
)

export type DeleteRealtimeEndpointOutput = Static<typeof DeleteRealtimeEndpointOutputSchema>

export const DeleteRealtimeEndpointInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
    ]),
  },
  { ref: 'DeleteRealtimeEndpointInput' },
)

export type DeleteRealtimeEndpointInput = Static<typeof DeleteRealtimeEndpointInputSchema>

export const DeleteTagsOutputSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the ML object from which tags were deleted.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        TaggableResourceTypeSchema,
        Type.Any({ description: 'The type of the ML object from which tags were deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteTagsOutput', description: 'Amazon ML returns the following elements.' },
)

export type DeleteTagsOutput = Static<typeof DeleteTagsOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList', maxItems: 100 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const DeleteTagsInputSchema = Type.Object(
  {
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'One or more tags to delete.' }),
    ]),
    ResourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the tagged ML object. For example, <code>exampleModelId</code>.',
      }),
    ]),
    ResourceType: Type.Intersect([
      TaggableResourceTypeSchema,
      Type.Any({ description: 'The type of the tagged ML object.' }),
    ]),
  },
  { ref: 'DeleteTagsInput' },
)

export type DeleteTagsInput = Static<typeof DeleteTagsInputSchema>

export const AwsUserArnSchema = Type.String({
  ref: 'AwsUserArn',
  pattern: 'arn:aws:iam::[0-9]+:((user/.+)|(root))',
  description:
    'An Amazon Web Service (AWS) user account identifier. The account identifier can be an AWS root account or an AWS Identity and Access Management (IAM) user.',
})

export type AwsUserArn = Static<typeof AwsUserArnSchema>

export const EntityStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('INPROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
    Type.Literal('DELETED'),
  ],
  {
    ref: 'EntityStatus',
    description:
      '<p>Object status with the following possible values:</p> <ul> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>INPROGRESS</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
  },
)

export type EntityStatus = Static<typeof EntityStatusSchema>

export const MessageSchema = Type.String({
  ref: 'Message',
  maxLength: 10240,
  description: 'Description of the most recent details about an object.',
})

export type Message = Static<typeof MessageSchema>

export const LongTypeSchema = Type.Integer({
  ref: 'LongType',
  description: 'Long integer type that is a 64-bit signed number.',
})

export type LongType = Static<typeof LongTypeSchema>

export const BatchPredictionSchema = Type.Object(
  {
    BatchPredictionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request. ',
        }),
      ]),
    ),
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
        }),
      ]),
    ),
    BatchPredictionDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
        }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>BatchPrediction</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The status of the <code>BatchPrediction</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate predictions for a batch of observations.</p> </li> <li> <p> <code>INPROGRESS</code> - The process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    OutputUri: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            "The location of an Amazon S3 bucket or directory to receive the operation results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.",
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about processing the batch prediction request.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(LongTypeSchema),
    FinishedAt: Type.Optional(EpochTimeSchema),
    StartedAt: Type.Optional(EpochTimeSchema),
    TotalRecordCount: Type.Optional(LongTypeSchema),
    InvalidRecordCount: Type.Optional(LongTypeSchema),
  },
  {
    ref: 'BatchPrediction',
    description:
      '<p> Represents the output of a <code>GetBatchPrediction</code> operation.</p> <p> The content consists of the detailed metadata, the status, and the data file information of a <code>Batch Prediction</code>.</p>',
  },
)

export type BatchPrediction = Static<typeof BatchPredictionSchema>

export const BatchPredictionsSchema = Type.Array(BatchPredictionSchema, { ref: 'BatchPredictions' })

export type BatchPredictions = Static<typeof BatchPredictionsSchema>

export const DescribeBatchPredictionsOutputSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        BatchPredictionsSchema,
        Type.Any({
          description:
            'A list of <code>BatchPrediction</code> objects that meet the search criteria. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeBatchPredictionsOutput',
    description:
      'Represents the output of a <code>DescribeBatchPredictions</code> operation. The content is essentially a list of <code>BatchPrediction</code>s.',
  },
)

export type DescribeBatchPredictionsOutput = Static<typeof DescribeBatchPredictionsOutputSchema>

export const BatchPredictionFilterVariableSchema = Type.Union(
  [
    Type.Literal('CreatedAt'),
    Type.Literal('LastUpdatedAt'),
    Type.Literal('Status'),
    Type.Literal('Name'),
    Type.Literal('IAMUser'),
    Type.Literal('MLModelId'),
    Type.Literal('DataSourceId'),
    Type.Literal('DataURI'),
  ],
  {
    ref: 'BatchPredictionFilterVariable',
    description:
      '<p>A list of the variables to use in searching or filtering <code>BatchPrediction</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>BatchPrediction</code> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  },
)

export type BatchPredictionFilterVariable = Static<typeof BatchPredictionFilterVariableSchema>

export const ComparatorValueSchema = Type.String({
  ref: 'ComparatorValue',
  pattern: '.*\\S.*|^$',
  maxLength: 1024,
  description:
    'The value specified in a filtering condition. The <code>ComparatorValue</code> becomes the reference value when matching or evaluating data values in filtering and searching functions.',
})

export type ComparatorValue = Static<typeof ComparatorValueSchema>

export const SortOrderSchema = Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
  ref: 'SortOrder',
  description:
    '<p>The sort order specified in a listing condition. Possible values include the following:</p> <ul> <li> <p> <code>asc</code> - Present the information in ascending order (from A-Z).</p> </li> <li> <p> <code>dsc</code> - Present the information in descending order (from Z-A).</p> </li> </ul>',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const PageLimitSchema = Type.Integer({ ref: 'PageLimit', minimum: 1, maximum: 100 })

export type PageLimit = Static<typeof PageLimitSchema>

export const DescribeBatchPredictionsInputSchema = Type.Object(
  {
    FilterVariable: Type.Optional(
      Type.Intersect([
        BatchPredictionFilterVariableSchema,
        Type.Any({
          description:
            '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
      ]),
    ),
    EQ: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
      ]),
    ),
    GT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
      ]),
    ),
    LT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
      ]),
    ),
    GE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
      ]),
    ),
    LE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
      ]),
    ),
    NE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: 'An ID of the page in the paginated results.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description:
            'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBatchPredictionsInput' },
)

export type DescribeBatchPredictionsInput = Static<typeof DescribeBatchPredictionsInputSchema>

export const RedshiftMetadataSchema = Type.Object(
  {
    RedshiftDatabase: Type.Optional(RedshiftDatabaseSchema),
    DatabaseUserName: Type.Optional(RedshiftDatabaseUsernameSchema),
    SelectSqlQuery: Type.Optional(
      Type.Intersect([
        RedshiftSelectSqlQuerySchema,
        Type.Any({
          description:
            ' The SQL query that is specified during <a>CreateDataSourceFromRedshift</a>. Returns only if <code>Verbose</code> is true in GetDataSourceInput. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftMetadata',
    description: 'Describes the <code>DataSource</code> details specific to Amazon Redshift.',
  },
)

export type RedshiftMetadata = Static<typeof RedshiftMetadataSchema>

export const EDPPipelineIdSchema = Type.String({
  ref: 'EDPPipelineId',
  minLength: 1,
  maxLength: 1024,
})

export type EDPPipelineId = Static<typeof EDPPipelineIdSchema>

export const RDSMetadataSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        RDSDatabaseSchema,
        Type.Any({ description: 'The database details required to connect to an Amazon RDS.' }),
      ]),
    ),
    DatabaseUserName: Type.Optional(RDSDatabaseUsernameSchema),
    SelectSqlQuery: Type.Optional(
      Type.Intersect([
        RDSSelectSqlQuerySchema,
        Type.Any({
          description:
            'The SQL query that is supplied during <a>CreateDataSourceFromRDS</a>. Returns only if <code>Verbose</code> is true in <code>GetDataSourceInput</code>. ',
        }),
      ]),
    ),
    ResourceRole: Type.Optional(
      Type.Intersect([
        EDPResourceRoleSchema,
        Type.Any({
          description:
            'The role (DataPipelineDefaultResourceRole) assumed by an Amazon EC2 instance to carry out the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        EDPServiceRoleSchema,
        Type.Any({
          description:
            'The role (DataPipelineDefaultRole) assumed by the Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        }),
      ]),
    ),
    DataPipelineId: Type.Optional(
      Type.Intersect([
        EDPPipelineIdSchema,
        Type.Any({
          description:
            'The ID of the Data Pipeline instance that is used to carry to copy data from Amazon RDS to Amazon S3. You can use the ID to find details about the instance in the Data Pipeline console.',
        }),
      ]),
    ),
  },
  { ref: 'RDSMetadata', description: 'The datasource details that are specific to Amazon RDS.' },
)

export type RDSMetadata = Static<typeof RDSMetadataSchema>

export const DataSourceSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description: 'The ID that is assigned to the <code>DataSource</code> during creation.',
        }),
      ]),
    ),
    DataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location and name of the data in Amazon Simple Storage Service (Amazon S3) that is used by a <code>DataSource</code>.',
        }),
      ]),
    ),
    DataRearrangement: Type.Optional(
      Type.Intersect([
        DataRearrangementSchema,
        Type.Any({
          description:
            'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    DataSizeInBytes: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The total number of observations contained in the data files that the <code>DataSource</code> references.',
        }),
      ]),
    ),
    NumberOfFiles: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description: 'The number of data files referenced by the <code>DataSource</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>DataSource</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the <code>DataSource</code>. This element can have one of the following values: </p> <ul> <li> <p>PENDING - Amazon Machine Learning (Amazon ML) submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p>INPROGRESS - The creation process is underway.</p> </li> <li> <p>FAILED - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p>COMPLETED - The creation process completed successfully.</p> </li> <li> <p>DELETED - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about creating the <code>DataSource</code>.',
        }),
      ]),
    ),
    RedshiftMetadata: Type.Optional(RedshiftMetadataSchema),
    RDSMetadata: Type.Optional(RDSMetadataSchema),
    RoleARN: Type.Optional(RoleARNSchema),
    ComputeStatistics: Type.Optional(
      Type.Intersect([
        ComputeStatisticsSchema,
        Type.Any({
          description:
            ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(LongTypeSchema),
    FinishedAt: Type.Optional(EpochTimeSchema),
    StartedAt: Type.Optional(EpochTimeSchema),
  },
  {
    ref: 'DataSource',
    description:
      '<p> Represents the output of the <code>GetDataSource</code> operation. </p> <p> The content consists of the detailed metadata and data file information and the current status of the <code>DataSource</code>. </p>',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DataSourcesSchema = Type.Array(DataSourceSchema, { ref: 'DataSources' })

export type DataSources = Static<typeof DataSourcesSchema>

export const DescribeDataSourcesOutputSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        DataSourcesSchema,
        Type.Any({
          description: 'A list of <code>DataSource</code> that meet the search criteria. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'An ID of the next page in the paginated results that indicates at least one more page follows.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDataSourcesOutput',
    description:
      'Represents the query results from a <a>DescribeDataSources</a> operation. The content is essentially a list of <code>DataSource</code>.',
  },
)

export type DescribeDataSourcesOutput = Static<typeof DescribeDataSourcesOutputSchema>

export const DataSourceFilterVariableSchema = Type.Union(
  [
    Type.Literal('CreatedAt'),
    Type.Literal('LastUpdatedAt'),
    Type.Literal('Status'),
    Type.Literal('Name'),
    Type.Literal('DataLocationS3'),
    Type.Literal('IAMUser'),
  ],
  {
    ref: 'DataSourceFilterVariable',
    description:
      '<p>A list of the variables to use in searching or filtering <code>DataSource</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul> <p> <b>Note:</b> The variable names should match the variable names in the <code>DataSource</code>.</p>',
  },
)

export type DataSourceFilterVariable = Static<typeof DataSourceFilterVariableSchema>

export const DescribeDataSourcesInputSchema = Type.Object(
  {
    FilterVariable: Type.Optional(
      Type.Intersect([
        DataSourceFilterVariableSchema,
        Type.Any({
          description:
            '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
        }),
      ]),
    ),
    EQ: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
      ]),
    ),
    GT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
      ]),
    ),
    LT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
      ]),
    ),
    GE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
      ]),
    ),
    LE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
      ]),
    ),
    NE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: 'The ID of the page in the paginated results.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description: ' The maximum number of <code>DataSource</code> to include in the result.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSourcesInput' },
)

export type DescribeDataSourcesInput = Static<typeof DescribeDataSourcesInputSchema>

export const PerformanceMetricsPropertyValueSchema = Type.String({
  ref: 'PerformanceMetricsPropertyValue',
})

export type PerformanceMetricsPropertyValue = Static<typeof PerformanceMetricsPropertyValueSchema>

export const PerformanceMetricsPropertiesSchema = Type.Record(
  Type.String(),
  PerformanceMetricsPropertyValueSchema,
  { ref: 'PerformanceMetricsProperties' },
)

export type PerformanceMetricsProperties = Static<typeof PerformanceMetricsPropertiesSchema>

export const PerformanceMetricsSchema = Type.Object(
  { Properties: Type.Optional(PerformanceMetricsPropertiesSchema) },
  {
    ref: 'PerformanceMetrics',
    description:
      '<p>Measurements of how well the <code>MLModel</code> performed on known observations. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: The binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: The regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: The multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
  },
)

export type PerformanceMetrics = Static<typeof PerformanceMetricsSchema>

export const EvaluationSchema = Type.Object(
  {
    EvaluationId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description: 'The ID that is assigned to the <code>Evaluation</code> at creation.',
        }),
      ]),
    ),
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description: 'The ID of the <code>MLModel</code> that is the focus of the evaluation.',
        }),
      ]),
    ),
    EvaluationDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the <code>DataSource</code> that is used to evaluate the <code>MLModel</code>.',
        }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location and name of the data in Amazon Simple Storage Server (Amazon S3) that is used in the evaluation.',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>Evaluation</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    PerformanceMetrics: Type.Optional(
      Type.Intersect([
        PerformanceMetricsSchema,
        Type.Any({
          description:
            '<p>Measurements of how well the <code>MLModel</code> performed, using observations referenced by the <code>DataSource</code>. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about evaluating the <code>MLModel</code>.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(LongTypeSchema),
    FinishedAt: Type.Optional(EpochTimeSchema),
    StartedAt: Type.Optional(EpochTimeSchema),
  },
  {
    ref: 'Evaluation',
    description:
      '<p> Represents the output of <code>GetEvaluation</code> operation. </p> <p>The content consists of the detailed metadata and data file information and the current status of the <code>Evaluation</code>.</p>',
  },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const EvaluationsSchema = Type.Array(EvaluationSchema, { ref: 'Evaluations' })

export type Evaluations = Static<typeof EvaluationsSchema>

export const DescribeEvaluationsOutputSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        EvaluationsSchema,
        Type.Any({
          description: 'A list of <code>Evaluation</code> that meet the search criteria. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEvaluationsOutput',
    description:
      'Represents the query results from a <code>DescribeEvaluations</code> operation. The content is essentially a list of <code>Evaluation</code>.',
  },
)

export type DescribeEvaluationsOutput = Static<typeof DescribeEvaluationsOutputSchema>

export const EvaluationFilterVariableSchema = Type.Union(
  [
    Type.Literal('CreatedAt'),
    Type.Literal('LastUpdatedAt'),
    Type.Literal('Status'),
    Type.Literal('Name'),
    Type.Literal('IAMUser'),
    Type.Literal('MLModelId'),
    Type.Literal('DataSourceId'),
    Type.Literal('DataURI'),
  ],
  {
    ref: 'EvaluationFilterVariable',
    description:
      '<p>A list of the variables to use in searching or filtering <code>Evaluation</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an evaluation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>Predictor</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in evaluation.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in evaluation. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  },
)

export type EvaluationFilterVariable = Static<typeof EvaluationFilterVariableSchema>

export const DescribeEvaluationsInputSchema = Type.Object(
  {
    FilterVariable: Type.Optional(
      Type.Intersect([
        EvaluationFilterVariableSchema,
        Type.Any({
          description:
            '<p>Use one of the following variable to filter a list of <code>Evaluation</code> objects:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an <code>Evaluation</code>.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in <code>Evaluation</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in <code>Evaluation</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
      ]),
    ),
    EQ: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
      ]),
    ),
    GT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
      ]),
    ),
    LT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
      ]),
    ),
    GE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
      ]),
    ),
    LE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
      ]),
    ),
    NE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The not equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>Evaluation</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>Evaluation</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>Evaluation</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: 'The ID of the page in the paginated results.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description: ' The maximum number of <code>Evaluation</code> to include in the result.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEvaluationsInput' },
)

export type DescribeEvaluationsInput = Static<typeof DescribeEvaluationsInputSchema>

export const MLModelNameSchema = Type.String({ ref: 'MLModelName', maxLength: 1024 })

export type MLModelName = Static<typeof MLModelNameSchema>

export const AlgorithmSchema = Type.Literal('sgd', {
  ref: 'Algorithm',
  description:
    '<p>The function used to train an <code>MLModel</code>. Training choices supported by Amazon ML include the following:</p> <ul> <li> <p> <code>SGD</code> - Stochastic Gradient Descent.</p> </li> <li> <p> <code>RandomForest</code> - Random forest of decision trees.</p> </li> </ul>',
})

export type Algorithm = Static<typeof AlgorithmSchema>

export const ScoreThresholdSchema = Type.Number({ ref: 'ScoreThreshold' })

export type ScoreThreshold = Static<typeof ScoreThresholdSchema>

export const MLModelSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID assigned to the <code>MLModel</code> at creation.' }),
      ]),
    ),
    TrainingDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the training <code>DataSource</code>. The <code>CreateMLModel</code> operation uses the <code>TrainingDataSourceId</code>.',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MLModelNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>MLModel</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            "<p>The current status of an <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to create an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create an <code>MLModel</code> didn't run to completion. The model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
        }),
      ]),
    ),
    SizeInBytes: Type.Optional(LongTypeSchema),
    EndpointInfo: Type.Optional(
      Type.Intersect([
        RealtimeEndpointInfoSchema,
        Type.Any({ description: 'The current endpoint of the <code>MLModel</code>.' }),
      ]),
    ),
    TrainingParameters: Type.Optional(
      Type.Intersect([
        TrainingParametersSchema,
        Type.Any({
          description:
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm, which controls overfitting the data by penalizing large coefficients. This parameter tends to drive coefficients to zero, resulting in sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm, which controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
        }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    Algorithm: Type.Optional(
      Type.Intersect([
        AlgorithmSchema,
        Type.Any({
          description:
            '<p>The algorithm used to train the <code>MLModel</code>. The following algorithm is supported:</p> <ul> <li> <p> <code>SGD</code> -- Stochastic gradient descent. The goal of <code>SGD</code> is to minimize the gradient of the loss function. </p> </li> </ul>',
        }),
      ]),
    ),
    MLModelType: Type.Optional(
      Type.Intersect([
        MLModelTypeSchema,
        Type.Any({
          description:
            '<p>Identifies the <code>MLModel</code> category. The following are the available types:</p> <ul> <li> <p> <code>REGRESSION</code> - Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p> <code>BINARY</code> - Produces one of two possible results. For example, "Is this a child-friendly web site?".</p> </li> <li> <p> <code>MULTICLASS</code> - Produces one of several possible results. For example, "Is this a HIGH-, LOW-, or MEDIUM-risk trade?".</p> </li> </ul>',
        }),
      ]),
    ),
    ScoreThreshold: Type.Optional(ScoreThresholdSchema),
    ScoreThresholdLastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about accessing the <code>MLModel</code>.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(LongTypeSchema),
    FinishedAt: Type.Optional(EpochTimeSchema),
    StartedAt: Type.Optional(EpochTimeSchema),
  },
  {
    ref: 'MLModel',
    description:
      '<p> Represents the output of a <code>GetMLModel</code> operation. </p> <p>The content consists of the detailed metadata and the current status of the <code>MLModel</code>.</p>',
  },
)

export type MLModel = Static<typeof MLModelSchema>

export const MLModelsSchema = Type.Array(MLModelSchema, { ref: 'MLModels' })

export type MLModels = Static<typeof MLModelsSchema>

export const DescribeMLModelsOutputSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        MLModelsSchema,
        Type.Any({ description: 'A list of <code>MLModel</code> that meet the search criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The ID of the next page in the paginated results that indicates at least one more page follows.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeMLModelsOutput',
    description:
      'Represents the output of a <code>DescribeMLModels</code> operation. The content is essentially a list of <code>MLModel</code>.',
  },
)

export type DescribeMLModelsOutput = Static<typeof DescribeMLModelsOutputSchema>

export const MLModelFilterVariableSchema = Type.Union(
  [
    Type.Literal('CreatedAt'),
    Type.Literal('LastUpdatedAt'),
    Type.Literal('Status'),
    Type.Literal('Name'),
    Type.Literal('IAMUser'),
    Type.Literal('TrainingDataSourceId'),
    Type.Literal('RealtimeEndpointStatus'),
    Type.Literal('MLModelType'),
    Type.Literal('Algorithm'),
    Type.Literal('TrainingDataURI'),
  ],
  { ref: 'MLModelFilterVariable' },
)

export type MLModelFilterVariable = Static<typeof MLModelFilterVariableSchema>

export const DescribeMLModelsInputSchema = Type.Object(
  {
    FilterVariable: Type.Optional(
      Type.Intersect([
        MLModelFilterVariableSchema,
        Type.Any({
          description:
            '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
      ]),
    ),
    EQ: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
      ]),
    ),
    GT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
      ]),
    ),
    LT: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
      ]),
    ),
    GE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
      ]),
    ),
    LE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
      ]),
    ),
    NE: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        ComparatorValueSchema,
        Type.Any({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: 'The ID of the page in the paginated results.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description:
            'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMLModelsInput' },
)

export type DescribeMLModelsInput = Static<typeof DescribeMLModelsInputSchema>

export const DescribeTagsOutputSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the tagged ML object.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        TaggableResourceTypeSchema,
        Type.Any({ description: 'The type of the tagged ML object.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with the ML object.' }),
      ]),
    ),
  },
  { ref: 'DescribeTagsOutput', description: 'Amazon ML returns the following elements.' },
)

export type DescribeTagsOutput = Static<typeof DescribeTagsOutputSchema>

export const DescribeTagsInputSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the ML object. For example, <code>exampleModelId</code>. ',
      }),
    ]),
    ResourceType: Type.Intersect([
      TaggableResourceTypeSchema,
      Type.Any({ description: 'The type of the ML object.' }),
    ]),
  },
  { ref: 'DescribeTagsInput' },
)

export type DescribeTagsInput = Static<typeof DescribeTagsInputSchema>

export const PresignedS3UrlSchema = Type.String({ ref: 'PresignedS3Url' })

export type PresignedS3Url = Static<typeof PresignedS3UrlSchema>

export const GetBatchPredictionOutputSchema = Type.Object(
  {
    BatchPredictionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'An ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
        }),
      ]),
    ),
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
        }),
      ]),
    ),
    BatchPredictionDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the <code>DataSource</code> that was used to create the <code>BatchPrediction</code>. ',
        }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time when the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to <code>BatchPrediction</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>BatchPrediction</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The status of the <code>BatchPrediction</code>, which can be one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate batch predictions.</p> </li> <li> <p> <code>INPROGRESS</code> - The batch predictions are in progress.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    OutputUri: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of an Amazon S3 bucket or directory to receive the operation results.',
        }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A link to the file that contains logs of the <code>CreateBatchPrediction</code> operation.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about processing the batch prediction request.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>BatchPrediction</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>BatchPrediction</code> is in the <code>COMPLETED</code> state.',
        }),
      ]),
    ),
    FinishedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>BatchPrediction</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            "The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>BatchPrediction</code> is in the <code>PENDING</code> state.",
        }),
      ]),
    ),
    TotalRecordCount: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The number of total records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
        }),
      ]),
    ),
    InvalidRecordCount: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The number of invalid records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBatchPredictionOutput',
    description:
      'Represents the output of a <code>GetBatchPrediction</code> operation and describes a <code>BatchPrediction</code>.',
  },
)

export type GetBatchPredictionOutput = Static<typeof GetBatchPredictionOutputSchema>

export const GetBatchPredictionInputSchema = Type.Object(
  {
    BatchPredictionId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'An ID assigned to the <code>BatchPrediction</code> at creation.' }),
    ]),
  },
  { ref: 'GetBatchPredictionInput' },
)

export type GetBatchPredictionInput = Static<typeof GetBatchPredictionInputSchema>

export const GetDataSourceOutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>DataSource</code> at creation. This value should be identical to the value of the <code>DataSourceId</code> in the request.',
        }),
      ]),
    ),
    DataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    DataRearrangement: Type.Optional(
      Type.Intersect([
        DataRearrangementSchema,
        Type.Any({
          description:
            'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>DataSource</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    DataSizeInBytes: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({ description: 'The total size of observations in the data files.' }),
      ]),
    ),
    NumberOfFiles: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description: 'The number of data files referenced by the <code>DataSource</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>DataSource</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the <code>DataSource</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon ML submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A link to the file containing logs of <code>CreateDataSourceFrom*</code> operations.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The user-supplied description of the most recent details about creating the <code>DataSource</code>.',
        }),
      ]),
    ),
    RedshiftMetadata: Type.Optional(RedshiftMetadataSchema),
    RDSMetadata: Type.Optional(RDSMetadataSchema),
    RoleARN: Type.Optional(RoleARNSchema),
    ComputeStatistics: Type.Optional(
      Type.Intersect([
        ComputeStatisticsSchema,
        Type.Any({
          description:
            ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>DataSource</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>DataSource</code> is in the <code>COMPLETED</code> state and the <code>ComputeStatistics</code> is set to true.',
        }),
      ]),
    ),
    FinishedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>DataSource</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            "The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>DataSource</code> is in the <code>PENDING</code> state.",
        }),
      ]),
    ),
    DataSourceSchema: Type.Optional(
      Type.Intersect([
        DataSchemaSchema,
        Type.Any({
          description:
            '<p>The schema used by all of the data files of this <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDataSourceOutput',
    description:
      'Represents the output of a <code>GetDataSource</code> operation and describes a <code>DataSource</code>.',
  },
)

export type GetDataSourceOutput = Static<typeof GetDataSourceOutputSchema>

export const VerboseSchema = Type.Boolean({
  ref: 'Verbose',
  description:
    'Specifies whether a describe operation should return exhaustive or abbreviated information.',
})

export type Verbose = Static<typeof VerboseSchema>

export const GetDataSourceInputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>DataSource</code> at creation.' }),
    ]),
    Verbose: Type.Optional(
      Type.Intersect([
        VerboseSchema,
        Type.Any({
          description:
            '<p>Specifies whether the <code>GetDataSource</code> operation should return <code>DataSourceSchema</code>.</p> <p>If true, <code>DataSourceSchema</code> is returned.</p> <p>If false, <code>DataSourceSchema</code> is not returned.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDataSourceInput' },
)

export type GetDataSourceInput = Static<typeof GetDataSourceInputSchema>

export const GetEvaluationOutputSchema = Type.Object(
  {
    EvaluationId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The evaluation ID which is same as the <code>EvaluationId</code> in the request.',
        }),
      ]),
    ),
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description: 'The ID of the <code>MLModel</code> that was the focus of the evaluation.',
        }),
      ]),
    ),
    EvaluationDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The <code>DataSource</code> used for this evaluation.' }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>Evaluation</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Language (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
        }),
      ]),
    ),
    PerformanceMetrics: Type.Optional(
      Type.Intersect([
        PerformanceMetricsSchema,
        Type.Any({
          description:
            '<p>Measurements of how well the <code>MLModel</code> performed using observations referenced by the <code>DataSource</code>. One of the following metric is returned based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
        }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A link to the file that contains logs of the <code>CreateEvaluation</code> operation.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about evaluating the <code>MLModel</code>.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>Evaluation</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>Evaluation</code> is in the <code>COMPLETED</code> state.',
        }),
      ]),
    ),
    FinishedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>Evaluation</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            "The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>Evaluation</code> is in the <code>PENDING</code> state.",
        }),
      ]),
    ),
  },
  {
    ref: 'GetEvaluationOutput',
    description:
      'Represents the output of a <code>GetEvaluation</code> operation and describes an <code>Evaluation</code>.',
  },
)

export type GetEvaluationOutput = Static<typeof GetEvaluationOutputSchema>

export const GetEvaluationInputSchema = Type.Object(
  {
    EvaluationId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The ID of the <code>Evaluation</code> to retrieve. The evaluation of each <code>MLModel</code> is recorded and cataloged. The ID provides the means to access the information. ',
      }),
    ]),
  },
  { ref: 'GetEvaluationInput' },
)

export type GetEvaluationInput = Static<typeof GetEvaluationInputSchema>

export const GetMLModelOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The MLModel ID, which is same as the <code>MLModelId</code> in the request.',
        }),
      ]),
    ),
    TrainingDataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the training <code>DataSource</code>.' }),
      ]),
    ),
    CreatedByIamUser: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description:
            'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MLModelNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>MLModel</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EntityStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the <code>MLModel</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to describe a <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The request is processing.</p> </li> <li> <p> <code>FAILED</code> - The request did not run to completion. The ML model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The request completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
        }),
      ]),
    ),
    SizeInBytes: Type.Optional(LongTypeSchema),
    EndpointInfo: Type.Optional(
      Type.Intersect([
        RealtimeEndpointInfoSchema,
        Type.Any({ description: 'The current endpoint of the <code>MLModel</code> ' }),
      ]),
    ),
    TrainingParameters: Type.Optional(
      Type.Intersect([
        TrainingParametersSchema,
        Type.Any({
          description:
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
        }),
      ]),
    ),
    InputDataLocationS3: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({
          description:
            'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
        }),
      ]),
    ),
    MLModelType: Type.Optional(
      Type.Intersect([
        MLModelTypeSchema,
        Type.Any({
          description:
            '<p>Identifies the <code>MLModel</code> category. The following are the available types: </p> <ul> <li> <p>REGRESSION -- Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p>BINARY -- Produces one of two possible results. For example, "Is this an e-commerce website?"</p> </li> <li> <p>MULTICLASS -- Produces one of several possible results. For example, "Is this a HIGH, LOW or MEDIUM risk trade?"</p> </li> </ul>',
        }),
      ]),
    ),
    ScoreThreshold: Type.Optional(
      Type.Intersect([
        ScoreThresholdSchema,
        Type.Any({
          description:
            '<p>The scoring threshold is used in binary classification <code>MLModel</code> models. It marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the threshold receive a positive result from the MLModel, such as <code>true</code>. Output values less than the threshold receive a negative response from the MLModel, such as <code>false</code>.</p>',
        }),
      ]),
    ),
    ScoreThresholdLastUpdatedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
        }),
      ]),
    ),
    LogUri: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A link to the file that contains logs of the <code>CreateMLModel</code> operation.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'A description of the most recent details about accessing the <code>MLModel</code>.',
        }),
      ]),
    ),
    ComputeTime: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({
          description:
            'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>MLModel</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>MLModel</code> is in the <code>COMPLETED</code> state.',
        }),
      ]),
    ),
    FinishedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            'The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>MLModel</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        EpochTimeSchema,
        Type.Any({
          description:
            "The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>MLModel</code> is in the <code>PENDING</code> state.",
        }),
      ]),
    ),
    Recipe: Type.Optional(
      Type.Intersect([
        RecipeSchema,
        Type.Any({
          description:
            '<p>The recipe to use when training the <code>MLModel</code>. The <code>Recipe</code> provides detailed information about the observation data to use during training, and manipulations to perform on the observation data during training.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
        }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        DataSchemaSchema,
        Type.Any({
          description:
            '<p>The schema used by all of the data files referenced by the <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetMLModelOutput',
    description:
      'Represents the output of a <code>GetMLModel</code> operation, and provides detailed information about a <code>MLModel</code>.',
  },
)

export type GetMLModelOutput = Static<typeof GetMLModelOutputSchema>

export const GetMLModelInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>MLModel</code> at creation.' }),
    ]),
    Verbose: Type.Optional(
      Type.Intersect([
        VerboseSchema,
        Type.Any({
          description:
            '<p>Specifies whether the <code>GetMLModel</code> operation should return <code>Recipe</code>.</p> <p>If true, <code>Recipe</code> is returned.</p> <p>If false, <code>Recipe</code> is not returned.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetMLModelInput' },
)

export type GetMLModelInput = Static<typeof GetMLModelInputSchema>

export const LabelSchema = Type.String({ ref: 'Label', minLength: 1 })

export type Label = Static<typeof LabelSchema>

export const FloatLabelSchema = Type.Number({ ref: 'floatLabel' })

export type FloatLabel = Static<typeof FloatLabelSchema>

export const ScoreValueSchema = Type.Number({ ref: 'ScoreValue' })

export type ScoreValue = Static<typeof ScoreValueSchema>

export const ScoreValuePerLabelMapSchema = Type.Record(Type.String(), ScoreValueSchema, {
  ref: 'ScoreValuePerLabelMap',
  description: 'Provides the raw classification score corresponding to each label.',
})

export type ScoreValuePerLabelMap = Static<typeof ScoreValuePerLabelMapSchema>

export const DetailsValueSchema = Type.String({ ref: 'DetailsValue', minLength: 1 })

export type DetailsValue = Static<typeof DetailsValueSchema>

export const DetailsMapSchema = Type.Record(Type.String(), DetailsValueSchema, {
  ref: 'DetailsMap',
  description: 'Provides any additional details regarding the prediction.',
})

export type DetailsMap = Static<typeof DetailsMapSchema>

export const PredictionSchema = Type.Object(
  {
    predictedLabel: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({
          description:
            'The prediction label for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code>.',
        }),
      ]),
    ),
    predictedValue: Type.Optional(
      Type.Intersect([
        FloatLabelSchema,
        Type.Any({
          description: 'The prediction value for <code>REGRESSION</code> <code>MLModel</code>.',
        }),
      ]),
    ),
    predictedScores: Type.Optional(ScoreValuePerLabelMapSchema),
    details: Type.Optional(DetailsMapSchema),
  },
  {
    ref: 'Prediction',
    description:
      '<p>The output from a <code>Predict</code> operation: </p> <ul> <li> <p> <code>Details</code> - Contains the following attributes: <code>DetailsAttributes.PREDICTIVE_MODEL_TYPE - REGRESSION | BINARY | MULTICLASS</code> <code>DetailsAttributes.ALGORITHM - SGD</code> </p> </li> <li> <p> <code>PredictedLabel</code> - Present for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code> request. </p> </li> <li> <p> <code>PredictedScores</code> - Contains the raw classification score corresponding to each label. </p> </li> <li> <p> <code>PredictedValue</code> - Present for a <code>REGRESSION</code> <code>MLModel</code> request. </p> </li> </ul>',
  },
)

export type Prediction = Static<typeof PredictionSchema>

export const PredictOutputSchema = Type.Object(
  { Prediction: Type.Optional(PredictionSchema) },
  { ref: 'PredictOutput' },
)

export type PredictOutput = Static<typeof PredictOutputSchema>

export const VariableValueSchema = Type.String({
  ref: 'VariableValue',
  description:
    "The value of a variable. Currently it's used to specify values of the target value, weights, and tag variables and for filtering variable values.",
})

export type VariableValue = Static<typeof VariableValueSchema>

export const RecordSchema = Type.Record(Type.String(), VariableValueSchema, {
  ref: 'Record',
  description: 'A map of variable name-value pairs that represent an observation.',
})

export type Record = Static<typeof RecordSchema>

export const PredictInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'A unique identifier of the <code>MLModel</code>.' }),
    ]),
    Record: RecordSchema,
    PredictEndpoint: VipURLSchema,
  },
  { ref: 'PredictInput' },
)

export type PredictInput = Static<typeof PredictInputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const PredictorNotMountedExceptionSchema = Type.Any({ ref: 'PredictorNotMountedException' })

export type PredictorNotMountedException = Static<typeof PredictorNotMountedExceptionSchema>

export const UpdateBatchPredictionOutputSchema = Type.Object(
  {
    BatchPredictionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>BatchPrediction</code> during creation. This value should be identical to the value of the <code>BatchPredictionId</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBatchPredictionOutput',
    description:
      '<p>Represents the output of an <code>UpdateBatchPrediction</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  },
)

export type UpdateBatchPredictionOutput = Static<typeof UpdateBatchPredictionOutputSchema>

export const UpdateBatchPredictionInputSchema = Type.Object(
  {
    BatchPredictionId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID assigned to the <code>BatchPrediction</code> during creation.',
      }),
    ]),
    BatchPredictionName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'A new user-supplied name or description of the <code>BatchPrediction</code>.',
      }),
    ]),
  },
  { ref: 'UpdateBatchPredictionInput' },
)

export type UpdateBatchPredictionInput = Static<typeof UpdateBatchPredictionInputSchema>

export const UpdateDataSourceOutputSchema = Type.Object(
  {
    DataSourceId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>DataSource</code> during creation. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDataSourceOutput',
    description:
      '<p>Represents the output of an <code>UpdateDataSource</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  },
)

export type UpdateDataSourceOutput = Static<typeof UpdateDataSourceOutputSchema>

export const UpdateDataSourceInputSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>DataSource</code> during creation.' }),
    ]),
    DataSourceName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'A new user-supplied name or description of the <code>DataSource</code> that will replace the current description. ',
      }),
    ]),
  },
  { ref: 'UpdateDataSourceInput' },
)

export type UpdateDataSourceInput = Static<typeof UpdateDataSourceInputSchema>

export const UpdateEvaluationOutputSchema = Type.Object(
  {
    EvaluationId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>Evaluation</code> during creation. This value should be identical to the value of the <code>Evaluation</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateEvaluationOutput',
    description:
      '<p>Represents the output of an <code>UpdateEvaluation</code> operation.</p> <p>You can see the updated content by using the <code>GetEvaluation</code> operation.</p>',
  },
)

export type UpdateEvaluationOutput = Static<typeof UpdateEvaluationOutputSchema>

export const UpdateEvaluationInputSchema = Type.Object(
  {
    EvaluationId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>Evaluation</code> during creation.' }),
    ]),
    EvaluationName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'A new user-supplied name or description of the <code>Evaluation</code> that will replace the current content. ',
      }),
    ]),
  },
  { ref: 'UpdateEvaluationInput' },
)

export type UpdateEvaluationInput = Static<typeof UpdateEvaluationInputSchema>

export const UpdateMLModelOutputSchema = Type.Object(
  {
    MLModelId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID assigned to the <code>MLModel</code> during creation. This value should be identical to the value of the <code>MLModelID</code> in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateMLModelOutput',
    description:
      '<p>Represents the output of an <code>UpdateMLModel</code> operation.</p> <p>You can see the updated content by using the <code>GetMLModel</code> operation.</p>',
  },
)

export type UpdateMLModelOutput = Static<typeof UpdateMLModelOutputSchema>

export const UpdateMLModelInputSchema = Type.Object(
  {
    MLModelId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
    ]),
    MLModelName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'A user-supplied name or description of the <code>MLModel</code>.',
        }),
      ]),
    ),
    ScoreThreshold: Type.Optional(
      Type.Intersect([
        ScoreThresholdSchema,
        Type.Any({
          description:
            '<p>The <code>ScoreThreshold</code> used in binary classification <code>MLModel</code> that marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the <code>ScoreThreshold</code> receive a positive result from the <code>MLModel</code>, such as <code>true</code>. Output values less than the <code>ScoreThreshold</code> receive a negative response from the <code>MLModel</code>, such as <code>false</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMLModelInput' },
)

export type UpdateMLModelInput = Static<typeof UpdateMLModelInputSchema>

export const DetailsAttributesSchema = Type.Union(
  [Type.Literal('PredictiveModelType'), Type.Literal('Algorithm')],
  {
    ref: 'DetailsAttributes',
    description:
      '<p>Contains the key values of <code>DetailsMap</code>:</p> <ul> <li> <p> <code>PredictiveModelType</code> - Indicates the type of the <code>MLModel</code>.</p> </li> <li> <p> <code>Algorithm</code> - Indicates the algorithm that was used for the <code>MLModel</code>.</p> </li> </ul>',
  },
)

export type DetailsAttributes = Static<typeof DetailsAttributesSchema>

export const PerformanceMetricsPropertyKeySchema = Type.String({
  ref: 'PerformanceMetricsPropertyKey',
})

export type PerformanceMetricsPropertyKey = Static<typeof PerformanceMetricsPropertyKeySchema>

export const VariableNameSchema = Type.String({
  ref: 'VariableName',
  description:
    "The name of a variable. Currently it's used to specify the name of the target value, label, weight, and tags.",
})

export type VariableName = Static<typeof VariableNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
