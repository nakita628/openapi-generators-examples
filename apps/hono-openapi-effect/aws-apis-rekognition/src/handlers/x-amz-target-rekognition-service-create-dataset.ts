import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateDatasetResponseSchema,
  CreateDatasetRequestSchema,
} from '../components'

export const xAmzTargetRekognitionServiceCreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateDataset',
  describeRoute({
    operationId: 'CreateDataset',
    description:
      "<p>Creates a new Amazon Rekognition Custom Labels dataset. You can create a dataset by using an Amazon Sagemaker format manifest file or by copying an existing Amazon Rekognition Custom Labels dataset.</p> <p>To create a training dataset for a project, specify <code>TRAIN</code> for the value of <code>DatasetType</code>. To create the test dataset for a project, specify <code>TEST</code> for the value of <code>DatasetType</code>. </p> <p>The response from <code>CreateDataset</code> is the Amazon Resource Name (ARN) for the dataset. Creating a dataset takes a while to complete. Use <a>DescribeDataset</a> to check the current status. The dataset created successfully if the value of <code>Status</code> is <code>CREATE_COMPLETE</code>. </p> <p>To check if any non-terminal errors occurred, call <a>ListDatasetEntries</a> and check for the presence of <code>errors</code> lists in the JSON Lines.</p> <p>Dataset creation fails if a terminal error occurs (<code>Status</code> = <code>CREATE_FAILED</code>). Currently, you can't access the terminal error information. </p> <p>For more information, see Creating dataset in the <i>Amazon Rekognition Custom Labels Developer Guide</i>.</p> <p>This operation requires permissions to perform the <code>rekognition:CreateDataset</code> action. If you want to copy an existing dataset, you also require permission to perform the <code>rekognition:ListDatasetEntries</code> action.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateDatasetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidS3ObjectException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidS3ObjectExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('RekognitionService.CreateDataset'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateDatasetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
