import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PayloadSchema = z.string()

export type Payload = z.infer<typeof PayloadSchema>

export const GetMediaOutputSchema = z.object({
  Payload: z
    .intersection(
      PayloadSchema,
      z
        .any()
        .meta({
          description:
            "<p> The payload Kinesis Video Streams returns is a sequence of chunks from the specified stream. For information about the chunks, see . The chunks that Kinesis Video Streams returns in the <code>GetMedia</code> call also include the following additional Matroska (MKV) tags: </p> <ul> <li> <p>AWS_KINESISVIDEO_CONTINUATION_TOKEN (UTF-8 string) - In the event your <code>GetMedia</code> call terminates, you can use this continuation token in your next request to get the next chunk where the last request terminated.</p> </li> <li> <p>AWS_KINESISVIDEO_MILLIS_BEHIND_NOW (UTF-8 string) - Client applications can use this tag value to determine how far behind the chunk returned in the response is from the latest chunk on the stream. </p> </li> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - Fragment number returned in the chunk.</p> </li> <li> <p>AWS_KINESISVIDEO_SERVER_TIMESTAMP - Server timestamp of the fragment.</p> </li> <li> <p>AWS_KINESISVIDEO_PRODUCER_TIMESTAMP - Producer timestamp of the fragment.</p> </li> </ul> <p>The following tags will be present if an error occurs:</p> <ul> <li> <p>AWS_KINESISVIDEO_ERROR_CODE - String description of an error that caused GetMedia to stop.</p> </li> <li> <p>AWS_KINESISVIDEO_ERROR_ID: Integer code of the error.</p> </li> </ul> <p>The error codes are as follows:</p> <ul> <li> <p>3002 - Error writing to the stream</p> </li> <li> <p>4000 - Requested fragment is not found</p> </li> <li> <p>4500 - Access denied for the stream's KMS key</p> </li> <li> <p>4501 - Stream's KMS key is disabled</p> </li> <li> <p>4502 - Validation error on the stream's KMS key</p> </li> <li> <p>4503 - KMS key specified in the stream is unavailable</p> </li> <li> <p>4504 - Invalid usage of the KMS key specified in the stream</p> </li> <li> <p>4505 - Invalid state of the KMS key specified in the stream</p> </li> <li> <p>4506 - Unable to find the KMS key specified in the stream</p> </li> <li> <p>5000 - Internal error</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type GetMediaOutput = z.infer<typeof GetMediaOutputSchema>

export const StartSelectorTypeSchema = z.enum([
  'FRAGMENT_NUMBER',
  'SERVER_TIMESTAMP',
  'PRODUCER_TIMESTAMP',
  'NOW',
  'EARLIEST',
  'CONTINUATION_TOKEN',
])

export type StartSelectorType = z.infer<typeof StartSelectorTypeSchema>

export const FragmentNumberStringSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(128)

export type FragmentNumberString = z.infer<typeof FragmentNumberStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ContinuationTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\.\-]+$/)
  .min(1)
  .max(128)

export type ContinuationToken = z.infer<typeof ContinuationTokenSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const InvalidEndpointExceptionSchema = z.any()

export type InvalidEndpointException = z.infer<typeof InvalidEndpointExceptionSchema>

export const ClientLimitExceededExceptionSchema = z.any()

export type ClientLimitExceededException = z.infer<typeof ClientLimitExceededExceptionSchema>

export const ConnectionLimitExceededExceptionSchema = z.any()

export type ConnectionLimitExceededException = z.infer<
  typeof ConnectionLimitExceededExceptionSchema
>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const ContentTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\.\-]+$/)
  .min(1)
  .max(128)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const StreamNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type StreamName = z.infer<typeof StreamNameSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .min(1)
  .max(1024)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const StartSelectorSchema = z
  .object({
    StartSelectorType: z.intersection(
      StartSelectorTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies the fragment on the Kinesis video stream where you want to start getting the data from.</p> <ul> <li> <p>NOW - Start with the latest chunk on the stream.</p> </li> <li> <p>EARLIEST - Start with earliest available chunk on the stream.</p> </li> <li> <p>FRAGMENT_NUMBER - Start with the chunk after a specific fragment. You must also specify the <code>AfterFragmentNumber</code> parameter.</p> </li> <li> <p>PRODUCER_TIMESTAMP or SERVER_TIMESTAMP - Start with the chunk containing a fragment with the specified producer or server timestamp. You specify the timestamp by adding <code>StartTimestamp</code>.</p> </li> <li> <p> CONTINUATION_TOKEN - Read using the specified continuation token. </p> </li> </ul> <note> <p>If you choose the NOW, EARLIEST, or CONTINUATION_TOKEN as the <code>startSelectorType</code>, you don't provide any additional information in the <code>startSelector</code>.</p> </note>",
        }),
    ),
    AfterFragmentNumber: z
      .intersection(
        FragmentNumberStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the fragment number from where you want the <code>GetMedia</code> API to start returning the fragments. ',
          }),
      )
      .exactOptional(),
    StartTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp value. This value is required if you choose the PRODUCER_TIMESTAMP or the SERVER_TIMESTAMP as the <code>startSelectorType</code>. The <code>GetMedia</code> API then starts with the chunk containing the fragment that has the specified timestamp.',
          }),
      )
      .exactOptional(),
    ContinuationToken: z
      .intersection(
        ContinuationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Continuation token that Kinesis Video Streams returned in the previous <code>GetMedia</code> response. The <code>GetMedia</code> API then starts with the chunk identified by the continuation token.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
  })

export type StartSelector = z.infer<typeof StartSelectorSchema>

export const GetMediaInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            "The Kinesis video stream name from where you want to get the media content. If you don't specify the <code>streamName</code>, you must specify the <code>streamARN</code>.",
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the stream from where you want to get the media content. If you don't specify the <code>streamARN</code>, you must specify the <code>streamName</code>.",
        }),
    )
    .exactOptional(),
  StartSelector: z.intersection(
    StartSelectorSchema,
    z
      .any()
      .meta({ description: 'Identifies the starting chunk to get from the specified stream. ' }),
  ),
})

export type GetMediaInput = z.infer<typeof GetMediaInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postGetMediaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "The Kinesis video stream name from where you want to get the media content. If you don't specify the <code>streamName</code>, you must specify the <code>streamARN</code>.",
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          "The ARN of the stream from where you want to get the media content. If you don't specify the <code>streamARN</code>, you must specify the <code>streamName</code>.",
      })
      .exactOptional(),
    StartSelector: z
      .object({
        StartSelectorType: z
          .intersection(
            StartSelectorTypeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Identifies the fragment on the Kinesis video stream where you want to start getting the data from.</p> <ul> <li> <p>NOW - Start with the latest chunk on the stream.</p> </li> <li> <p>EARLIEST - Start with earliest available chunk on the stream.</p> </li> <li> <p>FRAGMENT_NUMBER - Start with the chunk after a specific fragment. You must also specify the <code>AfterFragmentNumber</code> parameter.</p> </li> <li> <p>PRODUCER_TIMESTAMP or SERVER_TIMESTAMP - Start with the chunk containing a fragment with the specified producer or server timestamp. You specify the timestamp by adding <code>StartTimestamp</code>.</p> </li> <li> <p> CONTINUATION_TOKEN - Read using the specified continuation token. </p> </li> </ul> <note> <p>If you choose the NOW, EARLIEST, or CONTINUATION_TOKEN as the <code>startSelectorType</code>, you don't provide any additional information in the <code>startSelector</code>.</p> </note>",
              }),
          )
          .exactOptional(),
        AfterFragmentNumber: z
          .intersection(
            FragmentNumberStringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the fragment number from where you want the <code>GetMedia</code> API to start returning the fragments. ',
              }),
          )
          .exactOptional(),
        StartTimestamp: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A timestamp value. This value is required if you choose the PRODUCER_TIMESTAMP or the SERVER_TIMESTAMP as the <code>startSelectorType</code>. The <code>GetMedia</code> API then starts with the chunk containing the fragment that has the specified timestamp.',
              }),
          )
          .exactOptional(),
        ContinuationToken: z
          .intersection(
            ContinuationTokenSchema,
            z
              .any()
              .meta({
                description:
                  'Continuation token that Kinesis Video Streams returned in the previous <code>GetMedia</code> response. The <code>GetMedia</code> API then starts with the chunk identified by the continuation token.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
      }),
  }),
  response: GetMediaOutputSchema,
})
