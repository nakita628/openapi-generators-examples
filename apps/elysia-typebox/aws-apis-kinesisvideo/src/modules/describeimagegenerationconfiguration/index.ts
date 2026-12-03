import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ConfigurationStatusSchema,
  DescribeImageGenerationConfigurationOutputSchema,
  DestinationRegionSchema,
  DestinationUriSchema,
  FormatSchema,
  FormatConfigSchema,
  FormatConfigValueSchema,
  HeightPixelsSchema,
  ImageGenerationConfigurationSchema,
  ImageGenerationDestinationConfigSchema,
  ImageSelectorTypeSchema,
  InvalidArgumentExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SamplingIntervalSchema,
  WidthPixelsSchema,
} from '../../components/schemas'
import { DescribeimagegenerationconfigurationModel } from './model'

export const describeimagegenerationconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    DescribeImageGenerationConfigurationOutput: DescribeImageGenerationConfigurationOutputSchema,
    DestinationRegion: DestinationRegionSchema,
    DestinationUri: DestinationUriSchema,
    Format: FormatSchema,
    FormatConfig: FormatConfigSchema,
    FormatConfigValue: FormatConfigValueSchema,
    HeightPixels: HeightPixelsSchema,
    ImageGenerationConfiguration: ImageGenerationConfigurationSchema,
    ImageGenerationDestinationConfig: ImageGenerationDestinationConfigSchema,
    ImageSelectorType: ImageSelectorTypeSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SamplingInterval: SamplingIntervalSchema,
    WidthPixels: WidthPixelsSchema,
  })
  .post('/describeImageGenerationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeimagegenerationconfigurationModel.DescribeImageGenerationConfigurationHeaders,
    body: DescribeimagegenerationconfigurationModel.DescribeImageGenerationConfigurationBody,
    response: {
      200: 'DescribeImageGenerationConfigurationOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets the <code>ImageGenerationConfiguration</code> for a given Kinesis video stream.',
      operationId: 'DescribeImageGenerationConfiguration',
    },
  })
