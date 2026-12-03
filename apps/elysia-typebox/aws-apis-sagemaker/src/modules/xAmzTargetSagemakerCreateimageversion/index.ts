import { Elysia } from 'elysia'
import {
  ClientTokenSchema,
  CreateImageVersionRequestSchema,
  CreateImageVersionResponseSchema,
  HorovodSchema,
  ImageBaseImageSchema,
  ImageNameSchema,
  ImageVersionArnSchema,
  JobTypeSchema,
  MLFrameworkSchema,
  ProcessorSchema,
  ProgrammingLangSchema,
  ReleaseNotesSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  SageMakerImageVersionAliasSchema,
  SageMakerImageVersionAliasesSchema,
  VendorGuidanceSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateimageversionModel } from './model'

export const xAmzTargetSagemakerCreateimageversion = new Elysia()
  .model({
    ClientToken: ClientTokenSchema,
    CreateImageVersionRequest: CreateImageVersionRequestSchema,
    CreateImageVersionResponse: CreateImageVersionResponseSchema,
    Horovod: HorovodSchema,
    ImageBaseImage: ImageBaseImageSchema,
    ImageName: ImageNameSchema,
    ImageVersionArn: ImageVersionArnSchema,
    JobType: JobTypeSchema,
    MLFramework: MLFrameworkSchema,
    Processor: ProcessorSchema,
    ProgrammingLang: ProgrammingLangSchema,
    ReleaseNotes: ReleaseNotesSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SageMakerImageVersionAlias: SageMakerImageVersionAliasSchema,
    SageMakerImageVersionAliases: SageMakerImageVersionAliasesSchema,
    VendorGuidance: VendorGuidanceSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateImageVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateimageversionModel.CreateImageVersionHeaders,
    body: 'CreateImageVersionRequest',
    response: {
      200: 'CreateImageVersionResponse',
      480: 'ResourceInUse',
      481: 'ResourceLimitExceeded',
      482: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        'Creates a version of the SageMaker image specified by <code>ImageName</code>. The version represents the Amazon Elastic Container Registry (ECR) container image specified by <code>BaseImage</code>.',
      operationId: 'CreateImageVersion',
    },
  })
