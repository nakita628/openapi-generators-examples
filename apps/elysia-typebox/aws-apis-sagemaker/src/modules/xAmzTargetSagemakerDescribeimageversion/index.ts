import { Elysia } from 'elysia'
import {
  DescribeImageVersionRequestSchema,
  DescribeImageVersionResponseSchema,
  FailureReasonSchema,
  HorovodSchema,
  ImageArnSchema,
  ImageBaseImageSchema,
  ImageContainerImageSchema,
  ImageNameSchema,
  ImageVersionArnSchema,
  ImageVersionNumberSchema,
  ImageVersionStatusSchema,
  JobTypeSchema,
  MLFrameworkSchema,
  ProcessorSchema,
  ProgrammingLangSchema,
  ReleaseNotesSchema,
  ResourceNotFoundSchema,
  SageMakerImageVersionAliasSchema,
  TimestampSchema,
  VendorGuidanceSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeimageversionModel } from './model'

export const xAmzTargetSagemakerDescribeimageversion = new Elysia()
  .model({
    DescribeImageVersionRequest: DescribeImageVersionRequestSchema,
    DescribeImageVersionResponse: DescribeImageVersionResponseSchema,
    FailureReason: FailureReasonSchema,
    Horovod: HorovodSchema,
    ImageArn: ImageArnSchema,
    ImageBaseImage: ImageBaseImageSchema,
    ImageContainerImage: ImageContainerImageSchema,
    ImageName: ImageNameSchema,
    ImageVersionArn: ImageVersionArnSchema,
    ImageVersionNumber: ImageVersionNumberSchema,
    ImageVersionStatus: ImageVersionStatusSchema,
    JobType: JobTypeSchema,
    MLFramework: MLFrameworkSchema,
    Processor: ProcessorSchema,
    ProgrammingLang: ProgrammingLangSchema,
    ReleaseNotes: ReleaseNotesSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SageMakerImageVersionAlias: SageMakerImageVersionAliasSchema,
    Timestamp: TimestampSchema,
    VendorGuidance: VendorGuidanceSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeImageVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeimageversionModel.DescribeImageVersionHeaders,
    body: 'DescribeImageVersionRequest',
    response: { 200: 'DescribeImageVersionResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes a version of a SageMaker image.',
      operationId: 'DescribeImageVersion',
    },
  })
