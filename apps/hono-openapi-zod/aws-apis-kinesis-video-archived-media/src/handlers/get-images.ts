import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  GetImagesOutputSchema,
  FormatConfigValueSchema,
} from '../components'

export const getImagesHandler = new Hono().post(
  '/getImages',
  describeRoute({
    operationId: 'GetImages',
    description:
      'Retrieves a list of Images corresponding to each timestamp for a given time range, sampling interval, and image format configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetImagesOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
            'The name of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      ImageSelectorType: z
        .enum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'])
        .meta({
          description:
            'The origin of the Server or Producer timestamps to use to generate the images.',
        }),
      StartTimestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The starting point from which the images should be generated. This <code>StartTimestamp</code> must be within an inclusive range of timestamps for an image to be returned.',
        }),
      EndTimestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end timestamp for the range of images to be generated.' }),
      SamplingInterval: z
        .int()
        .min(3000)
        .max(20000)
        .meta({
          description:
            '<p>The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 3000 ms. If the timestamp range is less than the sampling interval, the Image from the <code>startTimestamp</code> will be returned if available. </p> <note> <p>The minimum value of 3000 ms is a soft limit. If needed, a lower sampling frequency can be requested.</p> </note>',
        }),
      Format: z
        .enum(['JPEG', 'PNG'])
        .meta({ description: 'The format that will be used to encode the image.' }),
      FormatConfig: z
        .record(z.string(), FormatConfigValueSchema)
        .meta({
          description:
            'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
        })
        .exactOptional(),
      WidthPixels: z
        .int()
        .min(1)
        .max(3840)
        .meta({
          description:
            'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided or if only the <code>HeightPixels</code> is provided, a <code>ValidationException</code> will be thrown. If neither parameter is provided, the original image size from the stream will be returned.',
        })
        .exactOptional(),
      HeightPixels: z
        .int()
        .min(1)
        .max(2160)
        .meta({
          description:
            'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            '<p>The maximum number of images to be returned by the API. </p> <note> <p>The default limit is 100 images per API response. The additional results will be paginated. </p> </note>',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/[a-zA-Z0-9+\/]+={0,2}/)
        .min(1)
        .max(4096)
        .meta({
          description:
            'A token that specifies where to start paginating the next set of Images. This is the <code>GetImages:NextToken</code> from a previously truncated response.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
