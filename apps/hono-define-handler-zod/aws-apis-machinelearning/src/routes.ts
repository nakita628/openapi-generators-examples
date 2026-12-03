import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EntityIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(64)

export type EntityId = z.infer<typeof EntityIdSchema>

export const TaggableResourceTypeSchema = z.enum([
  'BatchPrediction',
  'DataSource',
  'Evaluation',
  'MLModel',
])

export type TaggableResourceType = z.infer<typeof TaggableResourceTypeSchema>

export const AddTagsOutputSchema = z
  .object({
    ResourceId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID of the ML object that was tagged.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        TaggableResourceTypeSchema,
        z.any().meta({ description: 'The type of the ML object that was tagged.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon ML returns the following elements.' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'An optional string, typically used to describe or define the tag. Valid characters include Unicode letters, digits, white space, _, ., /, =, +, -, %, and @.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A custom key-value pair associated with an ML object, such as an ML model.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).max(100)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsInputSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'The key-value pairs to use to create tags. If you specify a key without specifying a value, Amazon ML creates a tag with the specified key and a value of null.',
      }),
  ),
  ResourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the ML object to tag. For example, <code>exampleModelId</code>.',
      }),
  ),
  ResourceType: z.intersection(
    TaggableResourceTypeSchema,
    z.any().meta({ description: 'The type of the ML object to tag.' }),
  ),
})

export type AddTagsInput = z.infer<typeof AddTagsInputSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const TagLimitExceededExceptionSchema = z.any()

export type TagLimitExceededException = z.infer<typeof TagLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const CreateBatchPredictionOutputSchema = z
  .object({
    BatchPredictionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value is identical to the value of the <code>BatchPredictionId</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateBatchPrediction</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateBatchPrediction</code> operation is asynchronous. You can poll for status updates by using the <code>&gt;GetBatchPrediction</code> operation and checking the <code>Status</code> parameter of the result. </p>',
  })

export type CreateBatchPredictionOutput = z.infer<typeof CreateBatchPredictionOutputSchema>

export const EntityNameSchema = z
  .string()
  .regex(/.*\S.*|^$/)
  .max(1024)
  .meta({ description: 'A user-supplied name or description of the Amazon ML resource.' })

export type EntityName = z.infer<typeof EntityNameSchema>

export const S3UrlSchema = z
  .string()
  .regex(/s3:\/\/([^\/]+)(\/.*)?/)
  .max(2048)
  .meta({
    description: 'A reference to a file or bucket on Amazon Simple Storage Service (Amazon S3).',
  })

export type S3Url = z.infer<typeof S3UrlSchema>

export const CreateBatchPredictionInputSchema = z.object({
  BatchPredictionId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      }),
  ),
  BatchPredictionName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'A user-supplied name or description of the <code>BatchPrediction</code>. <code>BatchPredictionName</code> can only use the UTF-8 character set.',
        }),
    )
    .exactOptional(),
  MLModelId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the <code>MLModel</code> that will generate predictions for the group of observations. ',
      }),
  ),
  BatchPredictionDataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
      }),
  ),
  OutputUri: z.intersection(
    S3UrlSchema,
    z
      .any()
      .meta({
        description:
          "<p>The location of an Amazon Simple Storage Service (Amazon S3) bucket or directory to store the batch prediction results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.</p> <p>Amazon ML needs permissions to store and retrieve the logs on your behalf. For information about how to set permissions, see the <a href=\"https://docs.aws.amazon.com/machine-learning/latest/dg\">Amazon Machine Learning Developer Guide</a>.</p>",
      }),
  ),
})

export type CreateBatchPredictionInput = z.infer<typeof CreateBatchPredictionInputSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateDataSourceFromRDSOutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRDS</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRDS</code>&gt; operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. You can inspect the <code>Message</code> when <code>Status</code> shows up as <code>FAILED</code>. You can also check the progress of the copy operation by going to the <code>DataPipeline</code> console and looking up the pipeline using the <code>pipelineId </code> from the describe call.</p>',
  })

export type CreateDataSourceFromRDSOutput = z.infer<typeof CreateDataSourceFromRDSOutputSchema>

export const RDSInstanceIdentifierSchema = z
  .string()
  .regex(/[a-z0-9-]+/)
  .min(1)
  .max(63)
  .meta({ description: 'Identifier of RDS DB Instances.' })

export type RDSInstanceIdentifier = z.infer<typeof RDSInstanceIdentifierSchema>

export const RDSDatabaseNameSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ description: 'The name of a database hosted on an RDS DB instance.' })

export type RDSDatabaseName = z.infer<typeof RDSDatabaseNameSchema>

export const RDSDatabaseSchema = z
  .object({
    InstanceIdentifier: z.intersection(
      RDSInstanceIdentifierSchema,
      z.any().meta({ description: 'The ID of an RDS DB instance.' }),
    ),
    DatabaseName: RDSDatabaseNameSchema,
  })
  .meta({ description: 'The database details of an Amazon RDS database.' })

export type RDSDatabase = z.infer<typeof RDSDatabaseSchema>

export const RDSSelectSqlQuerySchema = z
  .string()
  .min(1)
  .max(16777216)
  .meta({
    description:
      'The SQL query to be executed against the Amazon RDS database. The SQL query should be valid for the Amazon RDS type being used.',
  })

export type RDSSelectSqlQuery = z.infer<typeof RDSSelectSqlQuerySchema>

export const RDSDatabaseUsernameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'The username to be used by Amazon ML to connect to database on an Amazon RDS instance. The username should have sufficient permissions to execute an <code>RDSSelectSqlQuery</code> query.',
  })

export type RDSDatabaseUsername = z.infer<typeof RDSDatabaseUsernameSchema>

export const RDSDatabasePasswordSchema = z
  .string()
  .min(8)
  .max(128)
  .meta({
    description:
      'The password to be used by Amazon ML to connect to a database on an RDS DB instance. The password should have sufficient permissions to execute the <code>RDSSelectQuery</code> query.',
  })

export type RDSDatabasePassword = z.infer<typeof RDSDatabasePasswordSchema>

export const RDSDatabaseCredentialsSchema = z
  .object({ Username: RDSDatabaseUsernameSchema, Password: RDSDatabasePasswordSchema })
  .meta({ description: 'The database credentials to connect to a database on an RDS DB instance.' })

export type RDSDatabaseCredentials = z.infer<typeof RDSDatabaseCredentialsSchema>

export const DataRearrangementSchema = z.string()

export type DataRearrangement = z.infer<typeof DataRearrangementSchema>

export const DataSchemaSchema = z
  .string()
  .max(131071)
  .meta({
    description:
      '<p>The schema of a <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>. The DataSource schema is expressed in JSON format.</p> <p> <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>{ "version": "1.0", "recordAnnotationFieldName": "F1", "recordWeightFieldName": "F2", "targetFieldName": "F3", "dataFormat": "CSV", "dataFileContainsHeader": true, "variables": [ { "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ], "excludedVariableNames": [ "F6" ] }</p>',
  })

export type DataSchema = z.infer<typeof DataSchemaSchema>

export const EDPResourceRoleSchema = z.string().min(1).max(64)

export type EDPResourceRole = z.infer<typeof EDPResourceRoleSchema>

export const EDPServiceRoleSchema = z.string().min(1).max(64)

export type EDPServiceRole = z.infer<typeof EDPServiceRoleSchema>

export const EDPSubnetIdSchema = z.string().min(1).max(255)

export type EDPSubnetId = z.infer<typeof EDPSubnetIdSchema>

export const EDPSecurityGroupIdSchema = z.string().min(1).max(255)

export type EDPSecurityGroupId = z.infer<typeof EDPSecurityGroupIdSchema>

export const EDPSecurityGroupIdsSchema = z.array(EDPSecurityGroupIdSchema)

export type EDPSecurityGroupIds = z.infer<typeof EDPSecurityGroupIdsSchema>

export const RDSDataSpecSchema = z
  .object({
    DatabaseInformation: z.intersection(
      RDSDatabaseSchema,
      z
        .any()
        .meta({
          description:
            'Describes the <code>DatabaseName</code> and <code>InstanceIdentifier</code> of an Amazon RDS database.',
        }),
    ),
    SelectSqlQuery: z.intersection(
      RDSSelectSqlQuerySchema,
      z
        .any()
        .meta({
          description:
            'The query that is used to retrieve the observation data for the <code>DataSource</code>.',
        }),
    ),
    DatabaseCredentials: z.intersection(
      RDSDatabaseCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon RDS database.',
        }),
    ),
    S3StagingLocation: z.intersection(
      S3UrlSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.',
        }),
    ),
    DataRearrangement: z
      .intersection(
        DataRearrangementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DataSchema: z
      .intersection(
        DataSchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string that represents the schema for an Amazon RDS <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code> </p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          }),
      )
      .exactOptional(),
    DataSchemaUri: z
      .intersection(
        S3UrlSchema,
        z.any().meta({ description: 'The Amazon S3 location of the <code>DataSchema</code>. ' }),
      )
      .exactOptional(),
    ResourceRole: z.intersection(
      EDPResourceRoleSchema,
      z
        .any()
        .meta({
          description:
            'The role (DataPipelineDefaultResourceRole) assumed by an Amazon Elastic Compute Cloud (Amazon EC2) instance to carry out the copy operation from Amazon RDS to an Amazon S3 task. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        }),
    ),
    ServiceRole: z.intersection(
      EDPServiceRoleSchema,
      z
        .any()
        .meta({
          description:
            'The role (DataPipelineDefaultRole) assumed by AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
        }),
    ),
    SubnetId: z.intersection(
      EDPSubnetIdSchema,
      z
        .any()
        .meta({
          description:
            'The subnet ID to be used to access a VPC-based RDS DB instance. This attribute is used by Data Pipeline to carry out the copy task from Amazon RDS to Amazon S3.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      EDPSecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The security group IDs to be used to access a VPC-based RDS DB instance. Ensure that there are appropriate ingress rules set up to allow access to the RDS DB instance. This attribute is used by Data Pipeline to carry out the copy operation from Amazon RDS to an Amazon S3 task.',
        }),
    ),
  })
  .meta({
    description:
      'The data specification of an Amazon Relational Database Service (Amazon RDS) <code>DataSource</code>.',
  })

export type RDSDataSpec = z.infer<typeof RDSDataSpecSchema>

export const RoleARNSchema = z
  .string()
  .min(1)
  .max(110)
  .meta({
    description:
      'The Amazon Resource Name (ARN) of an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html#roles-about-termsandconcepts">AWS IAM Role</a>, such as the following: arn:aws:iam::account:role/rolename. ',
  })

export type RoleARN = z.infer<typeof RoleARNSchema>

export const ComputeStatisticsSchema = z.boolean()

export type ComputeStatistics = z.infer<typeof ComputeStatisticsSchema>

export const CreateDataSourceFromRDSInputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A user-supplied ID that uniquely identifies the <code>DataSource</code>. Typically, an Amazon Resource Number (ARN) becomes the ID for a <code>DataSource</code>.',
      }),
  ),
  DataSourceName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'A user-supplied name or description of the <code>DataSource</code>.',
        }),
    )
    .exactOptional(),
  RDSData: z.intersection(
    RDSDataSpecSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data specification of an Amazon RDS <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon RDS database.</p> </li> <li> <p> <code>InstanceIdentifier </code> - A unique identifier for the Amazon RDS database instance.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon RDS database.</p> </li> <li> <p>ResourceRole - A role (DataPipelineDefaultResourceRole) assumed by an EC2 instance to carry out the copy task from Amazon RDS to Amazon Simple Storage Service (Amazon S3). For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>ServiceRole - A role (DataPipelineDefaultRole) assumed by the AWS Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.</p> </li> <li> <p>SecurityInfo - The security information to use to access an RDS DB instance. You need to set up appropriate ingress rules for the security entity IDs provided to allow access to the Amazon RDS instance. Specify a [<code>SubnetId</code>, <code>SecurityGroupIds</code>] pair for a VPC-based RDS DB instance.</p> </li> <li> <p>SelectSqlQuery - A query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon S3 location for staging Amazon RDS data. The data retrieved from Amazon RDS using <code>SelectSqlQuery</code> is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
  ),
  RoleARN: z.intersection(
    RoleARNSchema,
    z
      .any()
      .meta({
        description:
          "<p>The role that Amazon ML assumes on behalf of the user to create and activate a data pipeline in the user's account and copy data using the <code>SelectSqlQuery</code> query from Amazon RDS to Amazon S3.</p> <p/>",
      }),
  ),
  ComputeStatistics: z
    .intersection(
      ComputeStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training. ',
        }),
    )
    .exactOptional(),
})

export type CreateDataSourceFromRDSInput = z.infer<typeof CreateDataSourceFromRDSInputSchema>

export const CreateDataSourceFromRedshiftOutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the datasource. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromRedshift</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromRedshift</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  })

export type CreateDataSourceFromRedshiftOutput = z.infer<
  typeof CreateDataSourceFromRedshiftOutputSchema
>

export const RedshiftDatabaseNameSchema = z
  .string()
  .regex(/[a-z0-9]+/)
  .min(1)
  .max(64)
  .meta({ description: 'The name of a database hosted on an Amazon Redshift cluster.' })

export type RedshiftDatabaseName = z.infer<typeof RedshiftDatabaseNameSchema>

export const RedshiftClusterIdentifierSchema = z
  .string()
  .regex(/[a-z0-9-]+/)
  .min(1)
  .max(63)
  .meta({ description: 'The ID of an Amazon Redshift cluster.' })

export type RedshiftClusterIdentifier = z.infer<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseSchema = z
  .object({
    DatabaseName: RedshiftDatabaseNameSchema,
    ClusterIdentifier: RedshiftClusterIdentifierSchema,
  })
  .meta({
    description:
      'Describes the database details required to connect to an Amazon Redshift database.',
  })

export type RedshiftDatabase = z.infer<typeof RedshiftDatabaseSchema>

export const RedshiftSelectSqlQuerySchema = z
  .string()
  .min(1)
  .max(16777216)
  .meta({
    description:
      ' Describes the SQL query to execute on the Amazon Redshift database. The SQL query should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_SELECT_synopsis.html">SELECT</a>. ',
  })

export type RedshiftSelectSqlQuery = z.infer<typeof RedshiftSelectSqlQuerySchema>

export const RedshiftDatabaseUsernameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'A username to be used by Amazon Machine Learning (Amazon ML)to connect to a database on an Amazon Redshift cluster. The username should have sufficient permissions to execute the <code>RedshiftSelectSqlQuery</code> query. The username should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  })

export type RedshiftDatabaseUsername = z.infer<typeof RedshiftDatabaseUsernameSchema>

export const RedshiftDatabasePasswordSchema = z
  .string()
  .min(8)
  .max(64)
  .meta({
    description:
      'A password to be used by Amazon ML to connect to a database on an Amazon Redshift cluster. The password should have sufficient permissions to execute a <code>RedshiftSelectSqlQuery</code> query. The password should be valid for an Amazon Redshift <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">USER</a>.',
  })

export type RedshiftDatabasePassword = z.infer<typeof RedshiftDatabasePasswordSchema>

export const RedshiftDatabaseCredentialsSchema = z
  .object({ Username: RedshiftDatabaseUsernameSchema, Password: RedshiftDatabasePasswordSchema })
  .meta({
    description:
      'Describes the database credentials for connecting to a database on an Amazon Redshift cluster.',
  })

export type RedshiftDatabaseCredentials = z.infer<typeof RedshiftDatabaseCredentialsSchema>

export const RedshiftDataSpecSchema = z
  .object({
    DatabaseInformation: z.intersection(
      RedshiftDatabaseSchema,
      z
        .any()
        .meta({
          description:
            'Describes the <code>DatabaseName</code> and <code>ClusterIdentifier</code> for an Amazon Redshift <code>DataSource</code>.',
        }),
    ),
    SelectSqlQuery: z.intersection(
      RedshiftSelectSqlQuerySchema,
      z
        .any()
        .meta({
          description:
            'Describes the SQL Query to execute on an Amazon Redshift database for an Amazon Redshift <code>DataSource</code>.',
        }),
    ),
    DatabaseCredentials: z.intersection(
      RedshiftDatabaseCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'Describes AWS Identity and Access Management (IAM) credentials that are used connect to the Amazon Redshift database.',
        }),
    ),
    S3StagingLocation: z.intersection(
      S3UrlSchema,
      z
        .any()
        .meta({
          description:
            'Describes an Amazon S3 location to store the result set of the <code>SelectSqlQuery</code> query.',
        }),
    ),
    DataRearrangement: z
      .intersection(
        DataRearrangementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DataSchema: z
      .intersection(
        DataSchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string that represents the schema for an Amazon Redshift <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>A <code>DataSchema</code> is not required if you specify a <code>DataSchemaUri</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          }),
      )
      .exactOptional(),
    DataSchemaUri: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'Describes the schema location for an Amazon Redshift <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the data specification of an Amazon Redshift <code>DataSource</code>.',
  })

export type RedshiftDataSpec = z.infer<typeof RedshiftDataSpecSchema>

export const CreateDataSourceFromRedshiftInputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
      }),
  ),
  DataSourceName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'A user-supplied name or description of the <code>DataSource</code>. ',
        }),
    )
    .exactOptional(),
  DataSpec: z.intersection(
    RedshiftDataSpecSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data specification of an Amazon Redshift <code>DataSource</code>:</p> <ul> <li> <p>DatabaseInformation -</p> <ul> <li> <p> <code>DatabaseName</code> - The name of the Amazon Redshift database.</p> </li> <li> <p> <code> ClusterIdentifier</code> - The unique ID for the Amazon Redshift cluster.</p> </li> </ul> </li> <li> <p>DatabaseCredentials - The AWS Identity and Access Management (IAM) credentials that are used to connect to the Amazon Redshift database.</p> </li> <li> <p>SelectSqlQuery - The query that is used to retrieve the observation data for the <code>Datasource</code>.</p> </li> <li> <p>S3StagingLocation - The Amazon Simple Storage Service (Amazon S3) location for staging Amazon Redshift data. The data retrieved from Amazon Redshift using the <code>SelectSqlQuery</code> query is stored in this location.</p> </li> <li> <p>DataSchemaUri - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>DataSource</code>.</p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
  ),
  RoleARN: z.intersection(
    RoleARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>A fully specified role Amazon Resource Name (ARN). Amazon ML assumes the role on behalf of the user to create the following:</p> <ul> <li> <p>A security group to allow Amazon ML to execute the <code>SelectSqlQuery</code> query on an Amazon Redshift cluster</p> </li> <li> <p>An Amazon S3 bucket policy to grant Amazon ML read/write permissions on the <code>S3StagingLocation</code> </p> </li> </ul>',
      }),
  ),
  ComputeStatistics: z
    .intersection(
      ComputeStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code>DataSource</code> needs to be used for <code>MLModel</code> training.',
        }),
    )
    .exactOptional(),
})

export type CreateDataSourceFromRedshiftInput = z.infer<
  typeof CreateDataSourceFromRedshiftInputSchema
>

export const CreateDataSourceFromS3OutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateDataSourceFromS3</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateDataSourceFromS3</code> operation is asynchronous. You can poll for updates by using the <code>GetBatchPrediction</code> operation and checking the <code>Status</code> parameter. </p>',
  })

export type CreateDataSourceFromS3Output = z.infer<typeof CreateDataSourceFromS3OutputSchema>

export const S3DataSpecSchema = z
  .object({
    DataLocationS3: z.intersection(
      S3UrlSchema,
      z
        .any()
        .meta({
          description:
            'The location of the data file(s) used by a <code>DataSource</code>. The URI specifies a data file or an Amazon Simple Storage Service (Amazon S3) directory or bucket containing data files.',
        }),
    ),
    DataRearrangement: z
      .intersection(
        DataRearrangementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string that represents the splitting and rearrangement processing to be applied to a <code>DataSource</code>. If the <code>DataRearrangement</code> parameter is not provided, all of the input data is used to create the <code>Datasource</code>.</p> <p>There are multiple parameters that control what data is used to create a datasource:</p> <ul> <li> <p> <b> <code>percentBegin</code> </b> </p> <p>Use <code>percentBegin</code> to indicate the beginning of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>percentEnd</code> </b> </p> <p>Use <code>percentEnd</code> to indicate the end of the range of the data used to create the Datasource. If you do not include <code>percentBegin</code> and <code>percentEnd</code>, Amazon ML includes all of the data when creating the datasource.</p> </li> <li> <p> <b> <code>complement</code> </b> </p> <p>The <code>complement</code> parameter instructs Amazon ML to use the data that is not included in the range of <code>percentBegin</code> to <code>percentEnd</code> to create a datasource. The <code>complement</code> parameter is useful if you need to create complementary datasources for training and evaluation. To create a complementary datasource, use the same values for <code>percentBegin</code> and <code>percentEnd</code>, along with the <code>complement</code> parameter.</p> <p>For example, the following two datasources do not share any data, and can be used to train and evaluate a model. The first datasource has 25 percent of the data, and the second one has 75 percent of the data.</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":0, "percentEnd":25}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":0, "percentEnd":25, "complement":"true"}}</code> </p> </li> <li> <p> <b> <code>strategy</code> </b> </p> <p>To change how Amazon ML splits the data for a datasource, use the <code>strategy</code> parameter.</p> <p>The default value for the <code>strategy</code> parameter is <code>sequential</code>, meaning that Amazon ML takes all of the data records between the <code>percentBegin</code> and <code>percentEnd</code> parameters for the datasource, in the order that the records appear in the input data.</p> <p>The following two <code>DataRearrangement</code> lines are examples of sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"sequential", "complement":"true"}}</code> </p> <p>To randomly split the input data into the proportions indicated by the percentBegin and percentEnd parameters, set the <code>strategy</code> parameter to <code>random</code> and provide a string that is used as the seed value for the random data splitting (for example, you can use the S3 path to your data as the random seed string). If you choose the random split strategy, Amazon ML assigns each row of data a pseudo-random number between 0 and 100, and then selects the rows that have an assigned number between <code>percentBegin</code> and <code>percentEnd</code>. Pseudo-random numbers are assigned using both the input seed string value and the byte offset as a seed, so changing the data results in a different split. Any existing ordering is preserved. The random splitting strategy ensures that variables in the training and evaluation data are distributed similarly. It is useful in the cases where the input data may have an implicit sort order, which would otherwise result in training and evaluation datasources containing non-similar data records.</p> <p>The following two <code>DataRearrangement</code> lines are examples of non-sequentially ordered training and evaluation datasources:</p> <p>Datasource for evaluation: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv"}}</code> </p> <p>Datasource for training: <code>{"splitting":{"percentBegin":70, "percentEnd":100, "strategy":"random", "randomSeed"="s3://my_s3_path/bucket/file.csv", "complement":"true"}}</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DataSchema: z
      .intersection(
        DataSchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p> A JSON string that represents the schema for an Amazon S3 <code>DataSource</code>. The <code>DataSchema</code> defines the structure of the observation data in the data file(s) referenced in the <code>DataSource</code>.</p> <p>You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.</p> <p>Define your <code>DataSchema</code> as a series of key-value pairs. <code>attributes</code> and <code>excludedVariableNames</code> have an array of key-value pairs for their value. Use the following format to define your <code>DataSchema</code>.</p> <p>{ "version": "1.0",</p> <p>"recordAnnotationFieldName": "F1",</p> <p>"recordWeightFieldName": "F2",</p> <p>"targetFieldName": "F3",</p> <p>"dataFormat": "CSV",</p> <p>"dataFileContainsHeader": true,</p> <p>"attributes": [</p> <p>{ "fieldName": "F1", "fieldType": "TEXT" }, { "fieldName": "F2", "fieldType": "NUMERIC" }, { "fieldName": "F3", "fieldType": "CATEGORICAL" }, { "fieldName": "F4", "fieldType": "NUMERIC" }, { "fieldName": "F5", "fieldType": "CATEGORICAL" }, { "fieldName": "F6", "fieldType": "TEXT" }, { "fieldName": "F7", "fieldType": "WEIGHTED_INT_SEQUENCE" }, { "fieldName": "F8", "fieldType": "WEIGHTED_STRING_SEQUENCE" } ],</p> <p>"excludedVariableNames": [ "F6" ] }</p>',
          }),
      )
      .exactOptional(),
    DataSchemaLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'Describes the schema location in Amazon S3. You must provide either the <code>DataSchema</code> or the <code>DataSchemaLocationS3</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes the data specification of a <code>DataSource</code>.' })

export type S3DataSpec = z.infer<typeof S3DataSpecSchema>

export const CreateDataSourceFromS3InputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A user-supplied identifier that uniquely identifies the <code>DataSource</code>. ',
      }),
  ),
  DataSourceName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'A user-supplied name or description of the <code>DataSource</code>. ',
        }),
    )
    .exactOptional(),
  DataSpec: z.intersection(
    S3DataSpecSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data specification of a <code>DataSource</code>:</p> <ul> <li> <p>DataLocationS3 - The Amazon S3 location of the observation data.</p> </li> <li> <p>DataSchemaLocationS3 - The Amazon S3 location of the <code>DataSchema</code>.</p> </li> <li> <p>DataSchema - A JSON string representing the schema. This is not required if <code>DataSchemaUri</code> is specified. </p> </li> <li> <p>DataRearrangement - A JSON string that represents the splitting and rearrangement requirements for the <code>Datasource</code>. </p> <p> Sample - <code> "{\\"splitting\\":{\\"percentBegin\\":10,\\"percentEnd\\":60}}"</code> </p> </li> </ul>',
      }),
  ),
  ComputeStatistics: z
    .intersection(
      ComputeStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'The compute statistics for a <code>DataSource</code>. The statistics are generated from the observation data referenced by a <code>DataSource</code>. Amazon ML uses the statistics internally during <code>MLModel</code> training. This parameter must be set to <code>true</code> if the <code/>DataSource<code/> needs to be used for <code>MLModel</code> training.',
        }),
    )
    .exactOptional(),
})

export type CreateDataSourceFromS3Input = z.infer<typeof CreateDataSourceFromS3InputSchema>

export const CreateEvaluationOutputSchema = z
  .object({
    EvaluationId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateEvaluation</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p> <code>CreateEvaluation</code> operation is asynchronous. You can poll for status updates by using the <code>GetEvcaluation</code> operation and checking the <code>Status</code> parameter. </p>',
  })

export type CreateEvaluationOutput = z.infer<typeof CreateEvaluationOutputSchema>

export const CreateEvaluationInputSchema = z.object({
  EvaluationId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'A user-supplied ID that uniquely identifies the <code>Evaluation</code>.',
      }),
  ),
  EvaluationName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'A user-supplied name or description of the <code>Evaluation</code>.',
        }),
    )
    .exactOptional(),
  MLModelId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the <code>MLModel</code> to evaluate.</p> <p>The schema used in creating the <code>MLModel</code> must match the schema of the <code>DataSource</code> used in the <code>Evaluation</code>.</p>',
      }),
  ),
  EvaluationDataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the <code>DataSource</code> for the evaluation. The schema of the <code>DataSource</code> must match the schema used to create the <code>MLModel</code>.',
      }),
  ),
})

export type CreateEvaluationInput = z.infer<typeof CreateEvaluationInputSchema>

export const CreateMLModelOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>CreateMLModel</code> operation, and is an acknowledgement that Amazon ML received the request.</p> <p>The <code>CreateMLModel</code> operation is asynchronous. You can poll for status updates by using the <code>GetMLModel</code> operation and checking the <code>Status</code> parameter. </p>',
  })

export type CreateMLModelOutput = z.infer<typeof CreateMLModelOutputSchema>

export const MLModelTypeSchema = z.enum(['REGRESSION', 'BINARY', 'MULTICLASS'])

export type MLModelType = z.infer<typeof MLModelTypeSchema>

export const StringTypeSchema = z.string().meta({ description: 'String type.' })

export type StringType = z.infer<typeof StringTypeSchema>

export const TrainingParametersSchema = z.record(z.string(), StringTypeSchema)

export type TrainingParameters = z.infer<typeof TrainingParametersSchema>

export const RecipeSchema = z.string().max(131071)

export type Recipe = z.infer<typeof RecipeSchema>

export const CreateMLModelInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
      }),
  ),
  MLModelName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({ description: 'A user-supplied name or description of the <code>MLModel</code>.' }),
    )
    .exactOptional(),
  MLModelType: z.intersection(
    MLModelTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The category of supervised learning that this <code>MLModel</code> will address. Choose from the following types:</p> <ul> <li> <p>Choose <code>REGRESSION</code> if the <code>MLModel</code> will be used to predict a numeric value.</p> </li> <li> <p>Choose <code>BINARY</code> if the <code>MLModel</code> result has two possible values.</p> </li> <li> <p>Choose <code>MULTICLASS</code> if the <code>MLModel</code> result has a limited number of values.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>.</p>',
      }),
  ),
  Parameters: z
    .intersection(
      TrainingParametersSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  TrainingDataSourceId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The <code>DataSource</code> that points to the training data.' }),
  ),
  Recipe: z
    .intersection(
      RecipeSchema,
      z
        .any()
        .meta({
          description:
            "The data recipe for creating the <code>MLModel</code>. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        }),
    )
    .exactOptional(),
  RecipeUri: z
    .intersection(
      S3UrlSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Simple Storage Service (Amazon S3) location and file name that contains the <code>MLModel</code> recipe. You must specify either the recipe or its URI. If you don't specify a recipe or its URI, Amazon ML creates a default.",
        }),
    )
    .exactOptional(),
})

export type CreateMLModelInput = z.infer<typeof CreateMLModelInputSchema>

export const IntegerTypeSchema = z
  .int()
  .meta({ description: 'Integer type that is a 32-bit signed number.' })

export type IntegerType = z.infer<typeof IntegerTypeSchema>

export const EpochTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'A timestamp represented in epoch time.' })

export type EpochTime = z.infer<typeof EpochTimeSchema>

export const VipURLSchema = z
  .string()
  .regex(/https:\/\/[a-zA-Z0-9-.]*\.amazon(aws)?\.com[\/]?/)
  .max(2048)

export type VipURL = z.infer<typeof VipURLSchema>

export const RealtimeEndpointStatusSchema = z.enum(['NONE', 'READY', 'UPDATING', 'FAILED'])

export type RealtimeEndpointStatus = z.infer<typeof RealtimeEndpointStatusSchema>

export const RealtimeEndpointInfoSchema = z
  .object({
    PeakRequestsPerSecond: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The maximum processing rate for the real-time endpoint for <code>MLModel</code>, measured in incoming requests per second.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the request to create the real-time endpoint for the <code>MLModel</code> was received. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    EndpointUrl: z
      .intersection(
        VipURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>The URI that specifies where to send real-time prediction requests for the <code>MLModel</code>.</p> <p> <b>Note:</b> The application must wait until the real-time endpoint is ready before using this URI.</p>',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(
        RealtimeEndpointStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> The current status of the real-time endpoint for the <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>NONE</code> - Endpoint does not exist or was previously deleted.</p> </li> <li> <p> <code>READY</code> - Endpoint is ready to be used for real-time predictions.</p> </li> <li> <p> <code>UPDATING</code> - Updating/creating the endpoint. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Describes the real-time endpoint information for an <code>MLModel</code>.',
  })

export type RealtimeEndpointInfo = z.infer<typeof RealtimeEndpointInfoSchema>

export const CreateRealtimeEndpointOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
          }),
      )
      .exactOptional(),
    RealtimeEndpointInfo: z
      .intersection(
        RealtimeEndpointInfoSchema,
        z.any().meta({ description: 'The endpoint information of the <code>MLModel</code> ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>CreateRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>.</p> <p> <b>Note:</b> The endpoint information includes the URI of the <code>MLModel</code>; that is, the location to send online prediction requests for the specified <code>MLModel</code>.</p>',
  })

export type CreateRealtimeEndpointOutput = z.infer<typeof CreateRealtimeEndpointOutputSchema>

export const CreateRealtimeEndpointInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
  ),
})

export type CreateRealtimeEndpointInput = z.infer<typeof CreateRealtimeEndpointInputSchema>

export const DeleteBatchPredictionOutputSchema = z
  .object({
    BatchPredictionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>DeleteBatchPrediction</code> operation.</p> <p>You can use the <code>GetBatchPrediction</code> operation and check the value of the <code>Status</code> parameter to see whether a <code>BatchPrediction</code> is marked as <code>DELETED</code>.</p>',
  })

export type DeleteBatchPredictionOutput = z.infer<typeof DeleteBatchPredictionOutputSchema>

export const DeleteBatchPredictionInputSchema = z.object({
  BatchPredictionId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A user-supplied ID that uniquely identifies the <code>BatchPrediction</code>.',
      }),
  ),
})

export type DeleteBatchPredictionInput = z.infer<typeof DeleteBatchPredictionInputSchema>

export const DeleteDataSourceOutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>DataSource</code>. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents the output of a <code>DeleteDataSource</code> operation.' })

export type DeleteDataSourceOutput = z.infer<typeof DeleteDataSourceOutputSchema>

export const DeleteDataSourceInputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'A user-supplied ID that uniquely identifies the <code>DataSource</code>.',
      }),
  ),
})

export type DeleteDataSourceInput = z.infer<typeof DeleteDataSourceInputSchema>

export const DeleteEvaluationOutputSchema = z
  .object({
    EvaluationId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>Evaluation</code>. This value should be identical to the value of the <code>EvaluationId</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>DeleteEvaluation</code> operation. The output indicates that Amazon Machine Learning (Amazon ML) received the request.</p> <p>You can use the <code>GetEvaluation</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>Evaluation</code> is marked as <code>DELETED</code>.</p>',
  })

export type DeleteEvaluationOutput = z.infer<typeof DeleteEvaluationOutputSchema>

export const DeleteEvaluationInputSchema = z.object({
  EvaluationId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A user-supplied ID that uniquely identifies the <code>Evaluation</code> to delete.',
      }),
  ),
})

export type DeleteEvaluationInput = z.infer<typeof DeleteEvaluationInputSchema>

export const DeleteMLModelOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelID</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of a <code>DeleteMLModel</code> operation.</p> <p>You can use the <code>GetMLModel</code> operation and check the value of the <code>Status</code> parameter to see whether an <code>MLModel</code> is marked as <code>DELETED</code>.</p>',
  })

export type DeleteMLModelOutput = z.infer<typeof DeleteMLModelOutputSchema>

export const DeleteMLModelInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'A user-supplied ID that uniquely identifies the <code>MLModel</code>.',
      }),
  ),
})

export type DeleteMLModelInput = z.infer<typeof DeleteMLModelInputSchema>

export const DeleteRealtimeEndpointOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied ID that uniquely identifies the <code>MLModel</code>. This value should be identical to the value of the <code>MLModelId</code> in the request.',
          }),
      )
      .exactOptional(),
    RealtimeEndpointInfo: z
      .intersection(
        RealtimeEndpointInfoSchema,
        z.any().meta({ description: 'The endpoint information of the <code>MLModel</code> ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>DeleteRealtimeEndpoint</code> operation.</p> <p>The result contains the <code>MLModelId</code> and the endpoint information for the <code>MLModel</code>. </p>',
  })

export type DeleteRealtimeEndpointOutput = z.infer<typeof DeleteRealtimeEndpointOutputSchema>

export const DeleteRealtimeEndpointInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
  ),
})

export type DeleteRealtimeEndpointInput = z.infer<typeof DeleteRealtimeEndpointInputSchema>

export const DeleteTagsOutputSchema = z
  .object({
    ResourceId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID of the ML object from which tags were deleted.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        TaggableResourceTypeSchema,
        z.any().meta({ description: 'The type of the ML object from which tags were deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon ML returns the following elements.' })

export type DeleteTagsOutput = z.infer<typeof DeleteTagsOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).max(100)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const DeleteTagsInputSchema = z.object({
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'One or more tags to delete.' }),
  ),
  ResourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the tagged ML object. For example, <code>exampleModelId</code>.',
      }),
  ),
  ResourceType: z.intersection(
    TaggableResourceTypeSchema,
    z.any().meta({ description: 'The type of the tagged ML object.' }),
  ),
})

export type DeleteTagsInput = z.infer<typeof DeleteTagsInputSchema>

export const AwsUserArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]+:((user\/.+)|(root))/)
  .meta({
    description:
      'An Amazon Web Service (AWS) user account identifier. The account identifier can be an AWS root account or an AWS Identity and Access Management (IAM) user.',
  })

export type AwsUserArn = z.infer<typeof AwsUserArnSchema>

export const EntityStatusSchema = z
  .enum(['PENDING', 'INPROGRESS', 'FAILED', 'COMPLETED', 'DELETED'])
  .meta({
    description:
      '<p>Object status with the following possible values:</p> <ul> <li> <p> <code>PENDING</code> </p> </li> <li> <p> <code>INPROGRESS</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
  })

export type EntityStatus = z.infer<typeof EntityStatusSchema>

export const MessageSchema = z
  .string()
  .max(10240)
  .meta({ description: 'Description of the most recent details about an object.' })

export type Message = z.infer<typeof MessageSchema>

export const LongTypeSchema = z
  .int()
  .meta({ description: 'Long integer type that is a 64-bit signed number.' })

export type LongType = z.infer<typeof LongTypeSchema>

export const BatchPredictionSchema = z
  .object({
    BatchPredictionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request. ',
          }),
      )
      .exactOptional(),
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
          }),
      )
      .exactOptional(),
    BatchPredictionDataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>DataSource</code> that points to the group of observations to predict.',
          }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>BatchPrediction</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the <code>BatchPrediction</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate predictions for a batch of observations.</p> </li> <li> <p> <code>INPROGRESS</code> - The process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OutputUri: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              "The location of an Amazon S3 bucket or directory to receive the operation results. The following substrings are not allowed in the <code>s3 key</code> portion of the <code>outputURI</code> field: ':', '//', '/./', '/../'.",
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about processing the batch prediction request.',
          }),
      )
      .exactOptional(),
    ComputeTime: LongTypeSchema.exactOptional(),
    FinishedAt: EpochTimeSchema.exactOptional(),
    StartedAt: EpochTimeSchema.exactOptional(),
    TotalRecordCount: LongTypeSchema.exactOptional(),
    InvalidRecordCount: LongTypeSchema.exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>GetBatchPrediction</code> operation.</p> <p> The content consists of the detailed metadata, the status, and the data file information of a <code>Batch Prediction</code>.</p>',
  })

export type BatchPrediction = z.infer<typeof BatchPredictionSchema>

export const BatchPredictionsSchema = z.array(BatchPredictionSchema)

export type BatchPredictions = z.infer<typeof BatchPredictionsSchema>

export const DescribeBatchPredictionsOutputSchema = z
  .object({
    Results: z
      .intersection(
        BatchPredictionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>BatchPrediction</code> objects that meet the search criteria. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the next page in the paginated results that indicates at least one more page follows.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>DescribeBatchPredictions</code> operation. The content is essentially a list of <code>BatchPrediction</code>s.',
  })

export type DescribeBatchPredictionsOutput = z.infer<typeof DescribeBatchPredictionsOutputSchema>

export const BatchPredictionFilterVariableSchema = z
  .enum([
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ])
  .meta({
    description:
      '<p>A list of the variables to use in searching or filtering <code>BatchPrediction</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>BatchPrediction</code> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  })

export type BatchPredictionFilterVariable = z.infer<typeof BatchPredictionFilterVariableSchema>

export const ComparatorValueSchema = z
  .string()
  .regex(/.*\S.*|^$/)
  .max(1024)
  .meta({
    description:
      'The value specified in a filtering condition. The <code>ComparatorValue</code> becomes the reference value when matching or evaluating data values in filtering and searching functions.',
  })

export type ComparatorValue = z.infer<typeof ComparatorValueSchema>

export const SortOrderSchema = z
  .enum(['asc', 'dsc'])
  .meta({
    description:
      '<p>The sort order specified in a listing condition. Possible values include the following:</p> <ul> <li> <p> <code>asc</code> - Present the information in ascending order (from A-Z).</p> </li> <li> <p> <code>dsc</code> - Present the information in descending order (from Z-A).</p> </li> </ul>',
  })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const PageLimitSchema = z.int().min(1).max(100)

export type PageLimit = z.infer<typeof PageLimitSchema>

export const DescribeBatchPredictionsInputSchema = z.object({
  FilterVariable: z
    .intersection(
      BatchPredictionFilterVariableSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EQ: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
    )
    .exactOptional(),
  GT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
    )
    .exactOptional(),
  LT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
    )
    .exactOptional(),
  GE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
    )
    .exactOptional(),
  LE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
    )
    .exactOptional(),
  NE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
    )
    .exactOptional(),
  Prefix: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringTypeSchema,
      z.any().meta({ description: 'An ID of the page in the paginated results.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeBatchPredictionsInput = z.infer<typeof DescribeBatchPredictionsInputSchema>

export const RedshiftMetadataSchema = z
  .object({
    RedshiftDatabase: RedshiftDatabaseSchema.exactOptional(),
    DatabaseUserName: RedshiftDatabaseUsernameSchema.exactOptional(),
    SelectSqlQuery: z
      .intersection(
        RedshiftSelectSqlQuerySchema,
        z
          .any()
          .meta({
            description:
              ' The SQL query that is specified during <a>CreateDataSourceFromRedshift</a>. Returns only if <code>Verbose</code> is true in GetDataSourceInput. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the <code>DataSource</code> details specific to Amazon Redshift.',
  })

export type RedshiftMetadata = z.infer<typeof RedshiftMetadataSchema>

export const EDPPipelineIdSchema = z.string().min(1).max(1024)

export type EDPPipelineId = z.infer<typeof EDPPipelineIdSchema>

export const RDSMetadataSchema = z
  .object({
    Database: z
      .intersection(
        RDSDatabaseSchema,
        z.any().meta({ description: 'The database details required to connect to an Amazon RDS.' }),
      )
      .exactOptional(),
    DatabaseUserName: RDSDatabaseUsernameSchema.exactOptional(),
    SelectSqlQuery: z
      .intersection(
        RDSSelectSqlQuerySchema,
        z
          .any()
          .meta({
            description:
              'The SQL query that is supplied during <a>CreateDataSourceFromRDS</a>. Returns only if <code>Verbose</code> is true in <code>GetDataSourceInput</code>. ',
          }),
      )
      .exactOptional(),
    ResourceRole: z
      .intersection(
        EDPResourceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The role (DataPipelineDefaultResourceRole) assumed by an Amazon EC2 instance to carry out the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        EDPServiceRoleSchema,
        z
          .any()
          .meta({
            description:
              'The role (DataPipelineDefaultRole) assumed by the Data Pipeline service to monitor the progress of the copy task from Amazon RDS to Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-iam-roles.html">Role templates</a> for data pipelines.',
          }),
      )
      .exactOptional(),
    DataPipelineId: z
      .intersection(
        EDPPipelineIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Data Pipeline instance that is used to carry to copy data from Amazon RDS to Amazon S3. You can use the ID to find details about the instance in the Data Pipeline console.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The datasource details that are specific to Amazon RDS.' })

export type RDSMetadata = z.infer<typeof RDSMetadataSchema>

export const DataSourceSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that is assigned to the <code>DataSource</code> during creation.',
          }),
      )
      .exactOptional(),
    DataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location and name of the data in Amazon Simple Storage Service (Amazon S3) that is used by a <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    DataRearrangement: z
      .intersection(
        DataRearrangementSchema,
        z
          .any()
          .meta({
            description:
              'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>BatchPrediction</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    DataSizeInBytes: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The total number of observations contained in the data files that the <code>DataSource</code> references.',
          }),
      )
      .exactOptional(),
    NumberOfFiles: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description: 'The number of data files referenced by the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the <code>DataSource</code>. This element can have one of the following values: </p> <ul> <li> <p>PENDING - Amazon Machine Learning (Amazon ML) submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p>INPROGRESS - The creation process is underway.</p> </li> <li> <p>FAILED - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p>COMPLETED - The creation process completed successfully.</p> </li> <li> <p>DELETED - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about creating the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    RedshiftMetadata: RedshiftMetadataSchema.exactOptional(),
    RDSMetadata: RDSMetadataSchema.exactOptional(),
    RoleARN: RoleARNSchema.exactOptional(),
    ComputeStatistics: z
      .intersection(
        ComputeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
          }),
      )
      .exactOptional(),
    ComputeTime: LongTypeSchema.exactOptional(),
    FinishedAt: EpochTimeSchema.exactOptional(),
    StartedAt: EpochTimeSchema.exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of the <code>GetDataSource</code> operation. </p> <p> The content consists of the detailed metadata and data file information and the current status of the <code>DataSource</code>. </p>',
  })

export type DataSource = z.infer<typeof DataSourceSchema>

export const DataSourcesSchema = z.array(DataSourceSchema)

export type DataSources = z.infer<typeof DataSourcesSchema>

export const DescribeDataSourcesOutputSchema = z
  .object({
    Results: z
      .intersection(
        DataSourcesSchema,
        z
          .any()
          .meta({
            description: 'A list of <code>DataSource</code> that meet the search criteria. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'An ID of the next page in the paginated results that indicates at least one more page follows.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the query results from a <a>DescribeDataSources</a> operation. The content is essentially a list of <code>DataSource</code>.',
  })

export type DescribeDataSourcesOutput = z.infer<typeof DescribeDataSourcesOutputSchema>

export const DataSourceFilterVariableSchema = z
  .enum(['CreatedAt', 'LastUpdatedAt', 'Status', 'Name', 'DataLocationS3', 'IAMUser'])
  .meta({
    description:
      '<p>A list of the variables to use in searching or filtering <code>DataSource</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul> <p> <b>Note:</b> The variable names should match the variable names in the <code>DataSource</code>.</p>',
  })

export type DataSourceFilterVariable = z.infer<typeof DataSourceFilterVariableSchema>

export const DescribeDataSourcesInputSchema = z.object({
  FilterVariable: z
    .intersection(
      DataSourceFilterVariableSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EQ: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
    )
    .exactOptional(),
  GT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
    )
    .exactOptional(),
  LT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
    )
    .exactOptional(),
  GE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
    )
    .exactOptional(),
  LE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
    )
    .exactOptional(),
  NE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
    )
    .exactOptional(),
  Prefix: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The ID of the page in the paginated results.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description: ' The maximum number of <code>DataSource</code> to include in the result.',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSourcesInput = z.infer<typeof DescribeDataSourcesInputSchema>

export const PerformanceMetricsPropertyValueSchema = z.string()

export type PerformanceMetricsPropertyValue = z.infer<typeof PerformanceMetricsPropertyValueSchema>

export const PerformanceMetricsPropertiesSchema = z.record(
  z.string(),
  PerformanceMetricsPropertyValueSchema,
)

export type PerformanceMetricsProperties = z.infer<typeof PerformanceMetricsPropertiesSchema>

export const PerformanceMetricsSchema = z
  .object({ Properties: PerformanceMetricsPropertiesSchema.exactOptional() })
  .meta({
    description:
      '<p>Measurements of how well the <code>MLModel</code> performed on known observations. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: The binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: The regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: The multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
  })

export type PerformanceMetrics = z.infer<typeof PerformanceMetricsSchema>

export const EvaluationSchema = z
  .object({
    EvaluationId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that is assigned to the <code>Evaluation</code> at creation.',
          }),
      )
      .exactOptional(),
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the <code>MLModel</code> that is the focus of the evaluation.',
          }),
      )
      .exactOptional(),
    EvaluationDataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>DataSource</code> that is used to evaluate the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location and name of the data in Amazon Simple Storage Server (Amazon S3) that is used in the evaluation.',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>Evaluation</code>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PerformanceMetrics: z
      .intersection(
        PerformanceMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Measurements of how well the <code>MLModel</code> performed, using observations referenced by the <code>DataSource</code>. One of the following metrics is returned, based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about evaluating the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    ComputeTime: LongTypeSchema.exactOptional(),
    FinishedAt: EpochTimeSchema.exactOptional(),
    StartedAt: EpochTimeSchema.exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of <code>GetEvaluation</code> operation. </p> <p>The content consists of the detailed metadata and data file information and the current status of the <code>Evaluation</code>.</p>',
  })

export type Evaluation = z.infer<typeof EvaluationSchema>

export const EvaluationsSchema = z.array(EvaluationSchema)

export type Evaluations = z.infer<typeof EvaluationsSchema>

export const DescribeEvaluationsOutputSchema = z
  .object({
    Results: z
      .intersection(
        EvaluationsSchema,
        z
          .any()
          .meta({
            description: 'A list of <code>Evaluation</code> that meet the search criteria. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the next page in the paginated results that indicates at least one more page follows.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the query results from a <code>DescribeEvaluations</code> operation. The content is essentially a list of <code>Evaluation</code>.',
  })

export type DescribeEvaluationsOutput = z.infer<typeof DescribeEvaluationsOutputSchema>

export const EvaluationFilterVariableSchema = z
  .enum([
    'CreatedAt',
    'LastUpdatedAt',
    'Status',
    'Name',
    'IAMUser',
    'MLModelId',
    'DataSourceId',
    'DataURI',
  ])
  .meta({
    description:
      '<p>A list of the variables to use in searching or filtering <code>Evaluation</code>.</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an evaluation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>Predictor</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in evaluation.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in evaluation. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
  })

export type EvaluationFilterVariable = z.infer<typeof EvaluationFilterVariableSchema>

export const DescribeEvaluationsInputSchema = z.object({
  FilterVariable: z
    .intersection(
      EvaluationFilterVariableSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following variable to filter a list of <code>Evaluation</code> objects:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an <code>Evaluation</code>.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in <code>Evaluation</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in <code>Evaluation</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EQ: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
    )
    .exactOptional(),
  GT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
    )
    .exactOptional(),
  LT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
    )
    .exactOptional(),
  GE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
    )
    .exactOptional(),
  LE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
    )
    .exactOptional(),
  NE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The not equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
    )
    .exactOptional(),
  Prefix: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>Evaluation</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>Evaluation</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>Evaluation</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The ID of the page in the paginated results.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description: ' The maximum number of <code>Evaluation</code> to include in the result.',
        }),
    )
    .exactOptional(),
})

export type DescribeEvaluationsInput = z.infer<typeof DescribeEvaluationsInputSchema>

export const MLModelNameSchema = z.string().max(1024)

export type MLModelName = z.infer<typeof MLModelNameSchema>

export const AlgorithmSchema = z
  .literal('sgd')
  .meta({
    description:
      '<p>The function used to train an <code>MLModel</code>. Training choices supported by Amazon ML include the following:</p> <ul> <li> <p> <code>SGD</code> - Stochastic Gradient Descent.</p> </li> <li> <p> <code>RandomForest</code> - Random forest of decision trees.</p> </li> </ul>',
  })

export type Algorithm = z.infer<typeof AlgorithmSchema>

export const ScoreThresholdSchema = z.float32()

export type ScoreThreshold = z.infer<typeof ScoreThresholdSchema>

export const MLModelSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID assigned to the <code>MLModel</code> at creation.' }),
      )
      .exactOptional(),
    TrainingDataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the training <code>DataSource</code>. The <code>CreateMLModel</code> operation uses the <code>TrainingDataSourceId</code>.',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MLModelNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of an <code>MLModel</code>. This element can have one of the following values: </p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to create an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create an <code>MLModel</code> didn't run to completion. The model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SizeInBytes: LongTypeSchema.exactOptional(),
    EndpointInfo: z
      .intersection(
        RealtimeEndpointInfoSchema,
        z.any().meta({ description: 'The current endpoint of the <code>MLModel</code>.' }),
      )
      .exactOptional(),
    TrainingParameters: z
      .intersection(
        TrainingParametersSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling the data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm, which controls overfitting the data by penalizing large coefficients. This parameter tends to drive coefficients to zero, resulting in sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm, which controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    Algorithm: z
      .intersection(
        AlgorithmSchema,
        z
          .any()
          .meta({
            description:
              '<p>The algorithm used to train the <code>MLModel</code>. The following algorithm is supported:</p> <ul> <li> <p> <code>SGD</code> -- Stochastic gradient descent. The goal of <code>SGD</code> is to minimize the gradient of the loss function. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MLModelType: z
      .intersection(
        MLModelTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the <code>MLModel</code> category. The following are the available types:</p> <ul> <li> <p> <code>REGRESSION</code> - Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p> <code>BINARY</code> - Produces one of two possible results. For example, "Is this a child-friendly web site?".</p> </li> <li> <p> <code>MULTICLASS</code> - Produces one of several possible results. For example, "Is this a HIGH-, LOW-, or MEDIUM-risk trade?".</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ScoreThreshold: ScoreThresholdSchema.exactOptional(),
    ScoreThresholdLastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about accessing the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    ComputeTime: LongTypeSchema.exactOptional(),
    FinishedAt: EpochTimeSchema.exactOptional(),
    StartedAt: EpochTimeSchema.exactOptional(),
  })
  .meta({
    description:
      '<p> Represents the output of a <code>GetMLModel</code> operation. </p> <p>The content consists of the detailed metadata and the current status of the <code>MLModel</code>.</p>',
  })

export type MLModel = z.infer<typeof MLModelSchema>

export const MLModelsSchema = z.array(MLModelSchema)

export type MLModels = z.infer<typeof MLModelsSchema>

export const DescribeMLModelsOutputSchema = z
  .object({
    Results: z
      .intersection(
        MLModelsSchema,
        z
          .any()
          .meta({ description: 'A list of <code>MLModel</code> that meet the search criteria.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the next page in the paginated results that indicates at least one more page follows.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>DescribeMLModels</code> operation. The content is essentially a list of <code>MLModel</code>.',
  })

export type DescribeMLModelsOutput = z.infer<typeof DescribeMLModelsOutputSchema>

export const MLModelFilterVariableSchema = z.enum([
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

export type MLModelFilterVariable = z.infer<typeof MLModelFilterVariableSchema>

export const DescribeMLModelsInputSchema = z.object({
  FilterVariable: z
    .intersection(
      MLModelFilterVariableSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EQ: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
        }),
    )
    .exactOptional(),
  GT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
        }),
    )
    .exactOptional(),
  LT: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
        }),
    )
    .exactOptional(),
  GE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
        }),
    )
    .exactOptional(),
  LE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
        }),
    )
    .exactOptional(),
  NE: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
        }),
    )
    .exactOptional(),
  Prefix: z
    .intersection(
      ComparatorValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The ID of the page in the paginated results.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The number of pages of information to include in the result. The range of acceptable values is <code>1</code> through <code>100</code>. The default value is <code>100</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeMLModelsInput = z.infer<typeof DescribeMLModelsInputSchema>

export const DescribeTagsOutputSchema = z
  .object({
    ResourceId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID of the tagged ML object.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        TaggableResourceTypeSchema,
        z.any().meta({ description: 'The type of the tagged ML object.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags associated with the ML object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon ML returns the following elements.' })

export type DescribeTagsOutput = z.infer<typeof DescribeTagsOutputSchema>

export const DescribeTagsInputSchema = z.object({
  ResourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the ML object. For example, <code>exampleModelId</code>. ' }),
  ),
  ResourceType: z.intersection(
    TaggableResourceTypeSchema,
    z.any().meta({ description: 'The type of the ML object.' }),
  ),
})

export type DescribeTagsInput = z.infer<typeof DescribeTagsInputSchema>

export const PresignedS3UrlSchema = z.string()

export type PresignedS3Url = z.infer<typeof PresignedS3UrlSchema>

export const GetBatchPredictionOutputSchema = z
  .object({
    BatchPredictionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'An ID assigned to the <code>BatchPrediction</code> at creation. This value should be identical to the value of the <code>BatchPredictionID</code> in the request.',
          }),
      )
      .exactOptional(),
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>MLModel</code> that generated predictions for the <code>BatchPrediction</code> request.',
          }),
      )
      .exactOptional(),
    BatchPredictionDataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>DataSource</code> that was used to create the <code>BatchPrediction</code>. ',
          }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account that invoked the <code>BatchPrediction</code>. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time when the <code>BatchPrediction</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to <code>BatchPrediction</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>BatchPrediction</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the <code>BatchPrediction</code>, which can be one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to generate batch predictions.</p> </li> <li> <p> <code>INPROGRESS</code> - The batch predictions are in progress.</p> </li> <li> <p> <code>FAILED</code> - The request to perform a batch prediction did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The batch prediction process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>BatchPrediction</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OutputUri: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of an Amazon S3 bucket or directory to receive the operation results.',
          }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        PresignedS3UrlSchema,
        z
          .any()
          .meta({
            description:
              'A link to the file that contains logs of the <code>CreateBatchPrediction</code> operation.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about processing the batch prediction request.',
          }),
      )
      .exactOptional(),
    ComputeTime: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>BatchPrediction</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>BatchPrediction</code> is in the <code>COMPLETED</code> state.',
          }),
      )
      .exactOptional(),
    FinishedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>BatchPrediction</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              "The epoch time when Amazon Machine Learning marked the <code>BatchPrediction</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>BatchPrediction</code> is in the <code>PENDING</code> state.",
          }),
      )
      .exactOptional(),
    TotalRecordCount: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of total records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
          }),
      )
      .exactOptional(),
    InvalidRecordCount: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of invalid records that Amazon Machine Learning saw while processing the <code>BatchPrediction</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>GetBatchPrediction</code> operation and describes a <code>BatchPrediction</code>.',
  })

export type GetBatchPredictionOutput = z.infer<typeof GetBatchPredictionOutputSchema>

export const GetBatchPredictionInputSchema = z.object({
  BatchPredictionId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'An ID assigned to the <code>BatchPrediction</code> at creation.' }),
  ),
})

export type GetBatchPredictionInput = z.infer<typeof GetBatchPredictionInputSchema>

export const GetDataSourceOutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>DataSource</code> at creation. This value should be identical to the value of the <code>DataSourceId</code> in the request.',
          }),
      )
      .exactOptional(),
    DataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    DataRearrangement: z
      .intersection(
        DataRearrangementSchema,
        z
          .any()
          .meta({
            description:
              'A JSON string that represents the splitting and rearrangement requirement used when this <code>DataSource</code> was created.',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account from which the <code>DataSource</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>DataSource</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>DataSource</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    DataSizeInBytes: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: 'The total size of observations in the data files.' }),
      )
      .exactOptional(),
    NumberOfFiles: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description: 'The number of data files referenced by the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the <code>DataSource</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon ML submitted a request to create a <code>DataSource</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The creation process is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to create a <code>DataSource</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The creation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>DataSource</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        PresignedS3UrlSchema,
        z
          .any()
          .meta({
            description:
              'A link to the file containing logs of <code>CreateDataSourceFrom*</code> operations.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied description of the most recent details about creating the <code>DataSource</code>.',
          }),
      )
      .exactOptional(),
    RedshiftMetadata: RedshiftMetadataSchema.exactOptional(),
    RDSMetadata: RDSMetadataSchema.exactOptional(),
    RoleARN: RoleARNSchema.exactOptional(),
    ComputeStatistics: z
      .intersection(
        ComputeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              ' The parameter is <code>true</code> if statistics need to be generated from the observation data. ',
          }),
      )
      .exactOptional(),
    ComputeTime: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>DataSource</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>DataSource</code> is in the <code>COMPLETED</code> state and the <code>ComputeStatistics</code> is set to true.',
          }),
      )
      .exactOptional(),
    FinishedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>DataSource</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              "The epoch time when Amazon Machine Learning marked the <code>DataSource</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>DataSource</code> is in the <code>PENDING</code> state.",
          }),
      )
      .exactOptional(),
    DataSourceSchema: z
      .intersection(
        DataSchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schema used by all of the data files of this <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>GetDataSource</code> operation and describes a <code>DataSource</code>.',
  })

export type GetDataSourceOutput = z.infer<typeof GetDataSourceOutputSchema>

export const VerboseSchema = z
  .boolean()
  .meta({
    description:
      'Specifies whether a describe operation should return exhaustive or abbreviated information.',
  })

export type Verbose = z.infer<typeof VerboseSchema>

export const GetDataSourceInputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID assigned to the <code>DataSource</code> at creation.' }),
  ),
  Verbose: z
    .intersection(
      VerboseSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the <code>GetDataSource</code> operation should return <code>DataSourceSchema</code>.</p> <p>If true, <code>DataSourceSchema</code> is returned.</p> <p>If false, <code>DataSourceSchema</code> is not returned.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDataSourceInput = z.infer<typeof GetDataSourceInputSchema>

export const GetEvaluationOutputSchema = z
  .object({
    EvaluationId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The evaluation ID which is same as the <code>EvaluationId</code> in the request.',
          }),
      )
      .exactOptional(),
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the <code>MLModel</code> that was the focus of the evaluation.',
          }),
      )
      .exactOptional(),
    EvaluationDataSourceId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The <code>DataSource</code> used for this evaluation.' }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account that invoked the evaluation. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>Evaluation</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>Evaluation</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>Evaluation</code>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the evaluation. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Language (Amazon ML) submitted a request to evaluate an <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The evaluation is underway.</p> </li> <li> <p> <code>FAILED</code> - The request to evaluate an <code>MLModel</code> did not run to completion. It is not usable.</p> </li> <li> <p> <code>COMPLETED</code> - The evaluation process completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>Evaluation</code> is marked as deleted. It is not usable.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PerformanceMetrics: z
      .intersection(
        PerformanceMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Measurements of how well the <code>MLModel</code> performed using observations referenced by the <code>DataSource</code>. One of the following metric is returned based on the type of the <code>MLModel</code>: </p> <ul> <li> <p>BinaryAUC: A binary <code>MLModel</code> uses the Area Under the Curve (AUC) technique to measure performance. </p> </li> <li> <p>RegressionRMSE: A regression <code>MLModel</code> uses the Root Mean Square Error (RMSE) technique to measure performance. RMSE measures the difference between predicted and actual values for a single variable.</p> </li> <li> <p>MulticlassAvgFScore: A multiclass <code>MLModel</code> uses the F1 score technique to measure performance. </p> </li> </ul> <p> For more information about performance metrics, please see the <a href="https://docs.aws.amazon.com/machine-learning/latest/dg">Amazon Machine Learning Developer Guide</a>. </p>',
          }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        PresignedS3UrlSchema,
        z
          .any()
          .meta({
            description:
              'A link to the file that contains logs of the <code>CreateEvaluation</code> operation.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about evaluating the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    ComputeTime: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>Evaluation</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>Evaluation</code> is in the <code>COMPLETED</code> state.',
          }),
      )
      .exactOptional(),
    FinishedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>Evaluation</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              "The epoch time when Amazon Machine Learning marked the <code>Evaluation</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>Evaluation</code> is in the <code>PENDING</code> state.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>GetEvaluation</code> operation and describes an <code>Evaluation</code>.',
  })

export type GetEvaluationOutput = z.infer<typeof GetEvaluationOutputSchema>

export const GetEvaluationInputSchema = z.object({
  EvaluationId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the <code>Evaluation</code> to retrieve. The evaluation of each <code>MLModel</code> is recorded and cataloged. The ID provides the means to access the information. ',
      }),
  ),
})

export type GetEvaluationInput = z.infer<typeof GetEvaluationInputSchema>

export const GetMLModelOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The MLModel ID, which is same as the <code>MLModelId</code> in the request.',
          }),
      )
      .exactOptional(),
    TrainingDataSourceId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID of the training <code>DataSource</code>.' }),
      )
      .exactOptional(),
    CreatedByIamUser: z
      .intersection(
        AwsUserArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS user account from which the <code>MLModel</code> was created. The account type can be either an AWS root account or an AWS Identity and Access Management (IAM) user account.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>MLModel</code> was created. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>MLModel</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MLModelNameSchema,
        z
          .any()
          .meta({
            description: 'A user-supplied name or description of the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EntityStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the <code>MLModel</code>. This element can have one of the following values:</p> <ul> <li> <p> <code>PENDING</code> - Amazon Machine Learning (Amazon ML) submitted a request to describe a <code>MLModel</code>.</p> </li> <li> <p> <code>INPROGRESS</code> - The request is processing.</p> </li> <li> <p> <code>FAILED</code> - The request did not run to completion. The ML model isn't usable.</p> </li> <li> <p> <code>COMPLETED</code> - The request completed successfully.</p> </li> <li> <p> <code>DELETED</code> - The <code>MLModel</code> is marked as deleted. It isn't usable.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SizeInBytes: LongTypeSchema.exactOptional(),
    EndpointInfo: z
      .intersection(
        RealtimeEndpointInfoSchema,
        z.any().meta({ description: 'The current endpoint of the <code>MLModel</code> ' }),
      )
      .exactOptional(),
    TrainingParameters: z
      .intersection(
        TrainingParametersSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of the training parameters in the <code>MLModel</code>. The list is implemented as a map of key-value pairs.</p> <p>The following is the current set of training parameters:</p> <ul> <li> <p> <code>sgd.maxMLModelSizeInBytes</code> - The maximum allowed size of the model. Depending on the input data, the size of the model might affect its performance.</p> <p> The value is an integer that ranges from <code>100000</code> to <code>2147483648</code>. The default value is <code>33554432</code>.</p> </li> <li> <p> <code>sgd.maxPasses</code> - The number of times that the training process traverses the observations to build the <code>MLModel</code>. The value is an integer that ranges from <code>1</code> to <code>10000</code>. The default value is <code>10</code>.</p> </li> <li> <p> <code>sgd.shuffleType</code> - Whether Amazon ML shuffles the training data. Shuffling data improves a model's ability to find the optimal solution for a variety of data types. The valid values are <code>auto</code> and <code>none</code>. The default value is <code>none</code>. We strongly recommend that you shuffle your data.</p> </li> <li> <p> <code>sgd.l1RegularizationAmount</code> - The coefficient regularization L1 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to zero, resulting in a sparse feature set. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L1 normalization. This parameter can't be used when <code>L2</code> is specified. Use this parameter sparingly.</p> </li> <li> <p> <code>sgd.l2RegularizationAmount</code> - The coefficient regularization L2 norm. It controls overfitting the data by penalizing large coefficients. This tends to drive coefficients to small, nonzero values. If you use this parameter, start by specifying a small value, such as <code>1.0E-08</code>.</p> <p>The value is a double that ranges from <code>0</code> to <code>MAX_DOUBLE</code>. The default is to not use L2 normalization. This parameter can't be used when <code>L1</code> is specified. Use this parameter sparingly.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    InputDataLocationS3: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data file or directory in Amazon Simple Storage Service (Amazon S3).',
          }),
      )
      .exactOptional(),
    MLModelType: z
      .intersection(
        MLModelTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies the <code>MLModel</code> category. The following are the available types: </p> <ul> <li> <p>REGRESSION -- Produces a numeric result. For example, "What price should a house be listed at?"</p> </li> <li> <p>BINARY -- Produces one of two possible results. For example, "Is this an e-commerce website?"</p> </li> <li> <p>MULTICLASS -- Produces one of several possible results. For example, "Is this a HIGH, LOW or MEDIUM risk trade?"</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ScoreThreshold: z
      .intersection(
        ScoreThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scoring threshold is used in binary classification <code>MLModel</code> models. It marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the threshold receive a positive result from the MLModel, such as <code>true</code>. Output values less than the threshold receive a negative response from the MLModel, such as <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    ScoreThresholdLastUpdatedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent edit to the <code>ScoreThreshold</code>. The time is expressed in epoch time.',
          }),
      )
      .exactOptional(),
    LogUri: z
      .intersection(
        PresignedS3UrlSchema,
        z
          .any()
          .meta({
            description:
              'A link to the file that contains logs of the <code>CreateMLModel</code> operation.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A description of the most recent details about accessing the <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    ComputeTime: z
      .intersection(
        LongTypeSchema,
        z
          .any()
          .meta({
            description:
              'The approximate CPU time in milliseconds that Amazon Machine Learning spent processing the <code>MLModel</code>, normalized and scaled on computation resources. <code>ComputeTime</code> is only available if the <code>MLModel</code> is in the <code>COMPLETED</code> state.',
          }),
      )
      .exactOptional(),
    FinishedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              'The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>COMPLETED</code> or <code>FAILED</code>. <code>FinishedAt</code> is only available when the <code>MLModel</code> is in the <code>COMPLETED</code> or <code>FAILED</code> state.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        EpochTimeSchema,
        z
          .any()
          .meta({
            description:
              "The epoch time when Amazon Machine Learning marked the <code>MLModel</code> as <code>INPROGRESS</code>. <code>StartedAt</code> isn't available if the <code>MLModel</code> is in the <code>PENDING</code> state.",
          }),
      )
      .exactOptional(),
    Recipe: z
      .intersection(
        RecipeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The recipe to use when training the <code>MLModel</code>. The <code>Recipe</code> provides detailed information about the observation data to use during training, and manipulations to perform on the observation data during training.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        DataSchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schema used by all of the data files referenced by the <code>DataSource</code>.</p> <p> <b>Note:</b> This parameter is provided as part of the verbose format.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>GetMLModel</code> operation, and provides detailed information about a <code>MLModel</code>.',
  })

export type GetMLModelOutput = z.infer<typeof GetMLModelOutputSchema>

export const GetMLModelInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID assigned to the <code>MLModel</code> at creation.' }),
  ),
  Verbose: z
    .intersection(
      VerboseSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the <code>GetMLModel</code> operation should return <code>Recipe</code>.</p> <p>If true, <code>Recipe</code> is returned.</p> <p>If false, <code>Recipe</code> is not returned.</p>',
        }),
    )
    .exactOptional(),
})

export type GetMLModelInput = z.infer<typeof GetMLModelInputSchema>

export const LabelSchema = z.string().min(1)

export type Label = z.infer<typeof LabelSchema>

export const FloatLabelSchema = z.float32()

export type FloatLabel = z.infer<typeof FloatLabelSchema>

export const ScoreValueSchema = z.float32()

export type ScoreValue = z.infer<typeof ScoreValueSchema>

export const ScoreValuePerLabelMapSchema = z
  .record(z.string(), ScoreValueSchema)
  .meta({ description: 'Provides the raw classification score corresponding to each label.' })

export type ScoreValuePerLabelMap = z.infer<typeof ScoreValuePerLabelMapSchema>

export const DetailsValueSchema = z.string().min(1)

export type DetailsValue = z.infer<typeof DetailsValueSchema>

export const DetailsMapSchema = z
  .record(z.string(), DetailsValueSchema)
  .meta({ description: 'Provides any additional details regarding the prediction.' })

export type DetailsMap = z.infer<typeof DetailsMapSchema>

export const PredictionSchema = z
  .object({
    predictedLabel: z
      .intersection(
        LabelSchema,
        z
          .any()
          .meta({
            description:
              'The prediction label for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    predictedValue: z
      .intersection(
        FloatLabelSchema,
        z
          .any()
          .meta({
            description: 'The prediction value for <code>REGRESSION</code> <code>MLModel</code>.',
          }),
      )
      .exactOptional(),
    predictedScores: ScoreValuePerLabelMapSchema.exactOptional(),
    details: DetailsMapSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The output from a <code>Predict</code> operation: </p> <ul> <li> <p> <code>Details</code> - Contains the following attributes: <code>DetailsAttributes.PREDICTIVE_MODEL_TYPE - REGRESSION | BINARY | MULTICLASS</code> <code>DetailsAttributes.ALGORITHM - SGD</code> </p> </li> <li> <p> <code>PredictedLabel</code> - Present for either a <code>BINARY</code> or <code>MULTICLASS</code> <code>MLModel</code> request. </p> </li> <li> <p> <code>PredictedScores</code> - Contains the raw classification score corresponding to each label. </p> </li> <li> <p> <code>PredictedValue</code> - Present for a <code>REGRESSION</code> <code>MLModel</code> request. </p> </li> </ul>',
  })

export type Prediction = z.infer<typeof PredictionSchema>

export const PredictOutputSchema = z.object({ Prediction: PredictionSchema.exactOptional() })

export type PredictOutput = z.infer<typeof PredictOutputSchema>

export const VariableValueSchema = z
  .string()
  .meta({
    description:
      "The value of a variable. Currently it's used to specify values of the target value, weights, and tag variables and for filtering variable values.",
  })

export type VariableValue = z.infer<typeof VariableValueSchema>

export const RecordSchema = z
  .record(z.string(), VariableValueSchema)
  .meta({ description: 'A map of variable name-value pairs that represent an observation.' })

export type Record = z.infer<typeof RecordSchema>

export const PredictInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'A unique identifier of the <code>MLModel</code>.' }),
  ),
  Record: RecordSchema,
  PredictEndpoint: VipURLSchema,
})

export type PredictInput = z.infer<typeof PredictInputSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const PredictorNotMountedExceptionSchema = z.any()

export type PredictorNotMountedException = z.infer<typeof PredictorNotMountedExceptionSchema>

export const UpdateBatchPredictionOutputSchema = z
  .object({
    BatchPredictionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>BatchPrediction</code> during creation. This value should be identical to the value of the <code>BatchPredictionId</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>UpdateBatchPrediction</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  })

export type UpdateBatchPredictionOutput = z.infer<typeof UpdateBatchPredictionOutputSchema>

export const UpdateBatchPredictionInputSchema = z.object({
  BatchPredictionId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID assigned to the <code>BatchPrediction</code> during creation.',
      }),
  ),
  BatchPredictionName: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description: 'A new user-supplied name or description of the <code>BatchPrediction</code>.',
      }),
  ),
})

export type UpdateBatchPredictionInput = z.infer<typeof UpdateBatchPredictionInputSchema>

export const UpdateDataSourceOutputSchema = z
  .object({
    DataSourceId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>DataSource</code> during creation. This value should be identical to the value of the <code>DataSourceID</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>UpdateDataSource</code> operation.</p> <p>You can see the updated content by using the <code>GetBatchPrediction</code> operation.</p>',
  })

export type UpdateDataSourceOutput = z.infer<typeof UpdateDataSourceOutputSchema>

export const UpdateDataSourceInputSchema = z.object({
  DataSourceId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'The ID assigned to the <code>DataSource</code> during creation.' }),
  ),
  DataSourceName: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'A new user-supplied name or description of the <code>DataSource</code> that will replace the current description. ',
      }),
  ),
})

export type UpdateDataSourceInput = z.infer<typeof UpdateDataSourceInputSchema>

export const UpdateEvaluationOutputSchema = z
  .object({
    EvaluationId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>Evaluation</code> during creation. This value should be identical to the value of the <code>Evaluation</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>UpdateEvaluation</code> operation.</p> <p>You can see the updated content by using the <code>GetEvaluation</code> operation.</p>',
  })

export type UpdateEvaluationOutput = z.infer<typeof UpdateEvaluationOutputSchema>

export const UpdateEvaluationInputSchema = z.object({
  EvaluationId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'The ID assigned to the <code>Evaluation</code> during creation.' }),
  ),
  EvaluationName: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'A new user-supplied name or description of the <code>Evaluation</code> that will replace the current content. ',
      }),
  ),
})

export type UpdateEvaluationInput = z.infer<typeof UpdateEvaluationInputSchema>

export const UpdateMLModelOutputSchema = z
  .object({
    MLModelId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID assigned to the <code>MLModel</code> during creation. This value should be identical to the value of the <code>MLModelID</code> in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of an <code>UpdateMLModel</code> operation.</p> <p>You can see the updated content by using the <code>GetMLModel</code> operation.</p>',
  })

export type UpdateMLModelOutput = z.infer<typeof UpdateMLModelOutputSchema>

export const UpdateMLModelInputSchema = z.object({
  MLModelId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID assigned to the <code>MLModel</code> during creation.' }),
  ),
  MLModelName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({ description: 'A user-supplied name or description of the <code>MLModel</code>.' }),
    )
    .exactOptional(),
  ScoreThreshold: z
    .intersection(
      ScoreThresholdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>ScoreThreshold</code> used in binary classification <code>MLModel</code> that marks the boundary between a positive prediction and a negative prediction.</p> <p>Output values greater than or equal to the <code>ScoreThreshold</code> receive a positive result from the <code>MLModel</code>, such as <code>true</code>. Output values less than the <code>ScoreThreshold</code> receive a negative response from the <code>MLModel</code>, such as <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateMLModelInput = z.infer<typeof UpdateMLModelInputSchema>

export const DetailsAttributesSchema = z
  .enum(['PredictiveModelType', 'Algorithm'])
  .meta({
    description:
      '<p>Contains the key values of <code>DetailsMap</code>:</p> <ul> <li> <p> <code>PredictiveModelType</code> - Indicates the type of the <code>MLModel</code>.</p> </li> <li> <p> <code>Algorithm</code> - Indicates the algorithm that was used for the <code>MLModel</code>.</p> </li> </ul>',
  })

export type DetailsAttributes = z.infer<typeof DetailsAttributesSchema>

export const PerformanceMetricsPropertyKeySchema = z.string()

export type PerformanceMetricsPropertyKey = z.infer<typeof PerformanceMetricsPropertyKeySchema>

export const VariableNameSchema = z
  .string()
  .meta({
    description:
      "The name of a variable. Currently it's used to specify the name of the target value, label, weight, and tags.",
  })

export type VariableName = z.infer<typeof VariableNameSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonML20141212AddTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateBatchPredictionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateBatchPrediction'),
  }),
  json: CreateBatchPredictionInputSchema,
  response: CreateBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRDSHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateDataSourceFromRDS'),
  }),
  json: CreateDataSourceFromRDSInputSchema,
  response: CreateDataSourceFromRDSOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateDataSourceFromRedshift'),
  }),
  json: CreateDataSourceFromRedshiftInputSchema,
  response: CreateDataSourceFromRedshiftOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateDataSourceFromS3Handler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateDataSourceFromS3'),
  }),
  json: CreateDataSourceFromS3InputSchema,
  response: CreateDataSourceFromS3OutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateEvaluation'),
  }),
  json: CreateEvaluationInputSchema,
  response: CreateEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateMLModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateMLModel'),
  }),
  json: CreateMLModelInputSchema,
  response: CreateMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212CreateRealtimeEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.CreateRealtimeEndpoint'),
  }),
  json: CreateRealtimeEndpointInputSchema,
  response: CreateRealtimeEndpointOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteBatchPredictionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteBatchPrediction'),
  }),
  json: DeleteBatchPredictionInputSchema,
  response: DeleteBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteDataSource'),
  }),
  json: DeleteDataSourceInputSchema,
  response: DeleteDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteEvaluation'),
  }),
  json: DeleteEvaluationInputSchema,
  response: DeleteEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteMLModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteMLModel'),
  }),
  json: DeleteMLModelInputSchema,
  response: DeleteMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteRealtimeEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteRealtimeEndpoint'),
  }),
  json: DeleteRealtimeEndpointInputSchema,
  response: DeleteRealtimeEndpointOutputSchema,
})

export const postXAmzTargetAmazonML20141212DeleteTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DeleteTags'),
  }),
  json: DeleteTagsInputSchema,
  response: DeleteTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeBatchPredictionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DescribeBatchPredictions'),
  }),
  json: DescribeBatchPredictionsInputSchema,
  response: DescribeBatchPredictionsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeDataSourcesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DescribeDataSources'),
  }),
  json: DescribeDataSourcesInputSchema,
  response: DescribeDataSourcesOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeEvaluationsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DescribeEvaluations'),
  }),
  json: DescribeEvaluationsInputSchema,
  response: DescribeEvaluationsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeMLModelsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DescribeMLModels'),
  }),
  json: DescribeMLModelsInputSchema,
  response: DescribeMLModelsOutputSchema,
})

export const postXAmzTargetAmazonML20141212DescribeTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.DescribeTags'),
  }),
  json: DescribeTagsInputSchema,
  response: DescribeTagsOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetBatchPredictionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.GetBatchPrediction'),
  }),
  json: GetBatchPredictionInputSchema,
  response: GetBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.GetDataSource'),
  }),
  json: GetDataSourceInputSchema,
  response: GetDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.GetEvaluation'),
  }),
  json: GetEvaluationInputSchema,
  response: GetEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212GetMLModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.GetMLModel'),
  }),
  json: GetMLModelInputSchema,
  response: GetMLModelOutputSchema,
})

export const postXAmzTargetAmazonML20141212PredictHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.Predict'),
  }),
  json: PredictInputSchema,
  response: PredictOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateBatchPredictionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.UpdateBatchPrediction'),
  }),
  json: UpdateBatchPredictionInputSchema,
  response: UpdateBatchPredictionOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.UpdateDataSource'),
  }),
  json: UpdateDataSourceInputSchema,
  response: UpdateDataSourceOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.UpdateEvaluation'),
  }),
  json: UpdateEvaluationInputSchema,
  response: UpdateEvaluationOutputSchema,
})

export const postXAmzTargetAmazonML20141212UpdateMLModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonML_20141212.UpdateMLModel'),
  }),
  json: UpdateMLModelInputSchema,
  response: UpdateMLModelOutputSchema,
})
