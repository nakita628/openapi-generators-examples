import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NoDataRetentionExceptionSchema,
  UpdateImageGenerationConfigurationOutputSchema,
  ConfigurationStatusSchema,
  ImageSelectorTypeSchema,
  ImageGenerationDestinationConfigSchema,
  SamplingIntervalSchema,
  FormatSchema,
  FormatConfigSchema,
  WidthPixelsSchema,
  HeightPixelsSchema,
} from '../components'

export const updateImageGenerationConfigurationHandler = new Hono().post(
  '/updateImageGenerationConfiguration',
  describeRoute({
    operationId: 'UpdateImageGenerationConfiguration',
    description:
      'Updates the <code>StreamInfo</code> and <code>ImageProcessingConfiguration</code> fields.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateImageGenerationConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '485': {
        description: 'NoDataRetentionException',
        content: { 'application/json': { schema: resolver(NoDataRetentionExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      ImageGenerationConfiguration: z
        .object({
          Status: z
            .intersection(
              ConfigurationStatusSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
                }),
            )
            .exactOptional(),
          ImageSelectorType: z
            .intersection(
              ImageSelectorTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The origin of the Server or Producer timestamps to use to generate the images.',
                }),
            )
            .exactOptional(),
          DestinationConfig: z
            .intersection(
              ImageGenerationDestinationConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The structure that contains the information required to deliver images to a customer.',
                }),
            )
            .exactOptional(),
          SamplingInterval: z
            .intersection(
              SamplingIntervalSchema,
              z
                .any()
                .meta({
                  description:
                    'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
                }),
            )
            .exactOptional(),
          Format: z
            .intersection(FormatSchema, z.any().meta({ description: 'The accepted image format.' }))
            .exactOptional(),
          FormatConfig: z
            .intersection(
              FormatConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
                }),
            )
            .exactOptional(),
          WidthPixels: z
            .intersection(
              WidthPixelsSchema,
              z
                .any()
                .meta({
                  description:
                    'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                }),
            )
            .exactOptional(),
          HeightPixels: z
            .intersection(
              HeightPixelsSchema,
              z
                .any()
                .meta({
                  description:
                    'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
