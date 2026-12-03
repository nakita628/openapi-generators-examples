import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  DescribeFeatureMetadataRequestSchema,
  DescribeFeatureMetadataResponseSchema,
  FeatureDescriptionSchema,
  FeatureGroupArnSchema,
  FeatureGroupNameSchema,
  FeatureNameSchema,
  FeatureParameterSchema,
  FeatureParameterKeySchema,
  FeatureParameterValueSchema,
  FeatureParametersSchema,
  FeatureTypeSchema,
  LastModifiedTimeSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribefeaturemetadataModel } from './model'

export const xAmzTargetSagemakerDescribefeaturemetadata = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    DescribeFeatureMetadataRequest: DescribeFeatureMetadataRequestSchema,
    DescribeFeatureMetadataResponse: DescribeFeatureMetadataResponseSchema,
    FeatureDescription: FeatureDescriptionSchema,
    FeatureGroupArn: FeatureGroupArnSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    FeatureName: FeatureNameSchema,
    FeatureParameter: FeatureParameterSchema,
    FeatureParameterKey: FeatureParameterKeySchema,
    FeatureParameterValue: FeatureParameterValueSchema,
    FeatureParameters: FeatureParametersSchema,
    FeatureType: FeatureTypeSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeFeatureMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribefeaturemetadataModel.DescribeFeatureMetadataHeaders,
    body: 'DescribeFeatureMetadataRequest',
    response: { 200: 'DescribeFeatureMetadataResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Shows the metadata for a feature within a feature group.',
      operationId: 'DescribeFeatureMetadata',
    },
  })
