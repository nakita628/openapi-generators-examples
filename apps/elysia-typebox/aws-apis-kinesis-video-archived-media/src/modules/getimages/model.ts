import { t, type UnwrapSchema } from 'elysia'
import { FormatConfigValueSchema } from '../../components/schemas'

export const GetimagesModel = {
  GetImagesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetImagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetImagesBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the stream from which to retrieve the images. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    ImageSelectorType: t.UnionEnum(['PRODUCER_TIMESTAMP', 'SERVER_TIMESTAMP'], {
      description: 'The origin of the Server or Producer timestamps to use to generate the images.',
      default: undefined,
    }),
    StartTimestamp: t.Date({
      description:
        'The starting point from which the images should be generated. This <code>StartTimestamp</code> must be within an inclusive range of timestamps for an image to be returned.',
    }),
    EndTimestamp: t.Date({
      description: 'The end timestamp for the range of images to be generated.',
    }),
    SamplingInterval: t.Integer({
      minimum: 3000,
      maximum: 20000,
      description:
        '<p>The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 3000 ms. If the timestamp range is less than the sampling interval, the Image from the <code>startTimestamp</code> will be returned if available. </p> <note> <p>The minimum value of 3000 ms is a soft limit. If needed, a lower sampling frequency can be requested.</p> </note>',
    }),
    Format: t.UnionEnum(['JPEG', 'PNG'], {
      description: 'The format that will be used to encode the image.',
      default: undefined,
    }),
    FormatConfig: t.Optional(
      t.Record(t.String(), FormatConfigValueSchema, {
        minProperties: 1,
        maxProperties: 1,
        description:
          'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
      }),
    ),
    WidthPixels: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 3840,
        description:
          'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided or if only the <code>HeightPixels</code> is provided, a <code>ValidationException</code> will be thrown. If neither parameter is provided, the original image size from the stream will be returned.',
      }),
    ),
    HeightPixels: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2160,
        description:
          'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The maximum number of images to be returned by the API. </p> <note> <p>The default limit is 100 images per API response. The additional results will be paginated. </p> </note>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9+/]+={0,2}',
        minLength: 1,
        maxLength: 4096,
        description:
          'A token that specifies where to start paginating the next set of Images. This is the <code>GetImages:NextToken</code> from a previously truncated response.',
      }),
    ),
  }),
} as const

export type GetimagesModel = {
  [k in keyof typeof GetimagesModel]: UnwrapSchema<(typeof GetimagesModel)[k]>
}
