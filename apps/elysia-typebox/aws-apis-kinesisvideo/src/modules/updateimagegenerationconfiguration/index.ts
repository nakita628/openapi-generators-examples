import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ConfigurationStatusSchema,
  DestinationRegionSchema,
  DestinationUriSchema,
  FormatSchema,
  FormatConfigSchema,
  FormatConfigValueSchema,
  HeightPixelsSchema,
  ImageGenerationDestinationConfigSchema,
  ImageSelectorTypeSchema,
  InvalidArgumentExceptionSchema,
  NoDataRetentionExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SamplingIntervalSchema,
  UpdateImageGenerationConfigurationOutputSchema,
  WidthPixelsSchema,
} from '../../components/schemas'
import { UpdateimagegenerationconfigurationModel } from './model'

export const updateimagegenerationconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    DestinationRegion: DestinationRegionSchema,
    DestinationUri: DestinationUriSchema,
    Format: FormatSchema,
    FormatConfig: FormatConfigSchema,
    FormatConfigValue: FormatConfigValueSchema,
    HeightPixels: HeightPixelsSchema,
    ImageGenerationDestinationConfig: ImageGenerationDestinationConfigSchema,
    ImageSelectorType: ImageSelectorTypeSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NoDataRetentionException: NoDataRetentionExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SamplingInterval: SamplingIntervalSchema,
    UpdateImageGenerationConfigurationOutput: UpdateImageGenerationConfigurationOutputSchema,
    WidthPixels: WidthPixelsSchema,
  })
  .post('/updateImageGenerationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateimagegenerationconfigurationModel.UpdateImageGenerationConfigurationHeaders,
    body: UpdateimagegenerationconfigurationModel.UpdateImageGenerationConfigurationBody,
    response: {
      200: 'UpdateImageGenerationConfigurationOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
      484: 'ResourceInUseException',
      485: 'NoDataRetentionException',
    },
    detail: {
      tags: [],
      description:
        'Updates the <code>StreamInfo</code> and <code>ImageProcessingConfiguration</code> fields.',
      operationId: 'UpdateImageGenerationConfiguration',
    },
  })
