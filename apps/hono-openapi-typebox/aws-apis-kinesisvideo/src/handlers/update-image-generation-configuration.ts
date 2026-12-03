import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateImageGenerationConfigurationOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '484': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'NoDataRetentionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoDataRetentionExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        StreamName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description:
              'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          }),
        ),
        StreamARN: Type.Optional(
          Type.String({
            pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description:
              'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          }),
        ),
        ImageGenerationConfiguration: Type.Optional(
          Type.Object(
            {
              Status: Type.Optional(
                Type.Intersect([
                  ConfigurationStatusSchema,
                  Type.Any({
                    description:
                      'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
                  }),
                ]),
              ),
              ImageSelectorType: Type.Optional(
                Type.Intersect([
                  ImageSelectorTypeSchema,
                  Type.Any({
                    description:
                      'The origin of the Server or Producer timestamps to use to generate the images.',
                  }),
                ]),
              ),
              DestinationConfig: Type.Optional(
                Type.Intersect([
                  ImageGenerationDestinationConfigSchema,
                  Type.Any({
                    description:
                      'The structure that contains the information required to deliver images to a customer.',
                  }),
                ]),
              ),
              SamplingInterval: Type.Optional(
                Type.Intersect([
                  SamplingIntervalSchema,
                  Type.Any({
                    description:
                      'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
                  }),
                ]),
              ),
              Format: Type.Optional(
                Type.Intersect([
                  FormatSchema,
                  Type.Any({ description: 'The accepted image format.' }),
                ]),
              ),
              FormatConfig: Type.Optional(
                Type.Intersect([
                  FormatConfigSchema,
                  Type.Any({
                    description:
                      'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
                  }),
                ]),
              ),
              WidthPixels: Type.Optional(
                Type.Intersect([
                  WidthPixelsSchema,
                  Type.Any({
                    description:
                      'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                  }),
                ]),
              ),
              HeightPixels: Type.Optional(
                Type.Intersect([
                  HeightPixelsSchema,
                  Type.Any({
                    description:
                      'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
