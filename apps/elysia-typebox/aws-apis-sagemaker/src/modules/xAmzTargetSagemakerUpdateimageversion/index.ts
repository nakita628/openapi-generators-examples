import { Elysia } from 'elysia'
import {
  HorovodSchema,
  ImageNameSchema,
  ImageVersionArnSchema,
  ImageVersionNumberSchema,
  JobTypeSchema,
  MLFrameworkSchema,
  ProcessorSchema,
  ProgrammingLangSchema,
  ReleaseNotesSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  SageMakerImageVersionAliasSchema,
  SageMakerImageVersionAliasesSchema,
  UpdateImageVersionRequestSchema,
  UpdateImageVersionResponseSchema,
  VendorGuidanceSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateimageversionModel } from './model'

export const xAmzTargetSagemakerUpdateimageversion = new Elysia()
  .model({
    Horovod: HorovodSchema,
    ImageName: ImageNameSchema,
    ImageVersionArn: ImageVersionArnSchema,
    ImageVersionNumber: ImageVersionNumberSchema,
    JobType: JobTypeSchema,
    MLFramework: MLFrameworkSchema,
    Processor: ProcessorSchema,
    ProgrammingLang: ProgrammingLangSchema,
    ReleaseNotes: ReleaseNotesSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SageMakerImageVersionAlias: SageMakerImageVersionAliasSchema,
    SageMakerImageVersionAliases: SageMakerImageVersionAliasesSchema,
    UpdateImageVersionRequest: UpdateImageVersionRequestSchema,
    UpdateImageVersionResponse: UpdateImageVersionResponseSchema,
    VendorGuidance: VendorGuidanceSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateImageVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateimageversionModel.UpdateImageVersionHeaders,
    body: 'UpdateImageVersionRequest',
    response: { 200: 'UpdateImageVersionResponse', 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates the properties of a SageMaker image version.',
      operationId: 'UpdateImageVersion',
    },
  })
