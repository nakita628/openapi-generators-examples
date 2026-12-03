import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeTypeSchema,
  CreateDatasetRequestSchema,
  CreateDatasetResponseSchema,
  DatasetTypeSchema,
  DomainSchema,
  EncryptionConfigSchema,
  FrequencySchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  SchemaSchema,
  SchemaAttributeSchema,
  SchemaAttributesSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastCreatedatasetModel } from './model'

export const xAmzTargetAmazonforecastCreatedataset = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeType: AttributeTypeSchema,
    CreateDatasetRequest: CreateDatasetRequestSchema,
    CreateDatasetResponse: CreateDatasetResponseSchema,
    DatasetType: DatasetTypeSchema,
    Domain: DomainSchema,
    EncryptionConfig: EncryptionConfigSchema,
    Frequency: FrequencySchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    Schema: SchemaSchema,
    SchemaAttribute: SchemaAttributeSchema,
    SchemaAttributes: SchemaAttributesSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.CreateDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastCreatedatasetModel.CreateDatasetHeaders,
    body: 'CreateDatasetRequest',
    response: {
      200: 'CreateDatasetResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon Forecast dataset. The information about the dataset that you provide helps Forecast understand how to consume the data for model training. This includes the following:</p> <ul> <li> <p> <i> <code>DataFrequency</code> </i> - How frequently your historical time-series data is collected.</p> </li> <li> <p> <i> <code>Domain</code> </i> and <i> <code>DatasetType</code> </i> - Each dataset has an associated dataset domain and a type within the domain. Amazon Forecast provides a list of predefined domains and types within each domain. For each unique dataset domain and type within the domain, Amazon Forecast requires your data to include a minimum set of predefined fields.</p> </li> <li> <p> <i> <code>Schema</code> </i> - A schema specifies the fields in the dataset, including the field name and data type.</p> </li> </ul> <p>After creating a dataset, you import your training data into it and add the dataset to a dataset group. You use the dataset group to create a predictor. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Importing datasets</a>.</p> <p>To get a list of all your datasets, use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation.</p> <p>For example Forecast datasets, see the <a href="https://github.com/aws-samples/amazon-forecast-samples">Amazon Forecast Sample GitHub repository</a>.</p> <note> <p>The <code>Status</code> of a dataset must be <code>ACTIVE</code> before you can import training data. Use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation to get the status.</p> </note>',
      operationId: 'CreateDataset',
    },
  })
