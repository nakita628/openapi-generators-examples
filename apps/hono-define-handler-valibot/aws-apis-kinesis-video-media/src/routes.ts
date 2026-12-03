import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PayloadSchema = v.string()

export type Payload = v.InferOutput<typeof PayloadSchema>

export const GetMediaOutputSchema = v.partial(
  v.object({
    Payload: v.intersect([
      PayloadSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The payload Kinesis Video Streams returns is a sequence of chunks from the specified stream. For information about the chunks, see . The chunks that Kinesis Video Streams returns in the <code>GetMedia</code> call also include the following additional Matroska (MKV) tags: </p> <ul> <li> <p>AWS_KINESISVIDEO_CONTINUATION_TOKEN (UTF-8 string) - In the event your <code>GetMedia</code> call terminates, you can use this continuation token in your next request to get the next chunk where the last request terminated.</p> </li> <li> <p>AWS_KINESISVIDEO_MILLIS_BEHIND_NOW (UTF-8 string) - Client applications can use this tag value to determine how far behind the chunk returned in the response is from the latest chunk on the stream. </p> </li> <li> <p>AWS_KINESISVIDEO_FRAGMENT_NUMBER - Fragment number returned in the chunk.</p> </li> <li> <p>AWS_KINESISVIDEO_SERVER_TIMESTAMP - Server timestamp of the fragment.</p> </li> <li> <p>AWS_KINESISVIDEO_PRODUCER_TIMESTAMP - Producer timestamp of the fragment.</p> </li> </ul> <p>The following tags will be present if an error occurs:</p> <ul> <li> <p>AWS_KINESISVIDEO_ERROR_CODE - String description of an error that caused GetMedia to stop.</p> </li> <li> <p>AWS_KINESISVIDEO_ERROR_ID: Integer code of the error.</p> </li> </ul> <p>The error codes are as follows:</p> <ul> <li> <p>3002 - Error writing to the stream</p> </li> <li> <p>4000 - Requested fragment is not found</p> </li> <li> <p>4500 - Access denied for the stream's KMS key</p> </li> <li> <p>4501 - Stream's KMS key is disabled</p> </li> <li> <p>4502 - Validation error on the stream's KMS key</p> </li> <li> <p>4503 - KMS key specified in the stream is unavailable</p> </li> <li> <p>4504 - Invalid usage of the KMS key specified in the stream</p> </li> <li> <p>4505 - Invalid state of the KMS key specified in the stream</p> </li> <li> <p>4506 - Unable to find the KMS key specified in the stream</p> </li> <li> <p>5000 - Internal error</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type GetMediaOutput = v.InferOutput<typeof GetMediaOutputSchema>

export const StartSelectorTypeSchema = v.picklist([
  'FRAGMENT_NUMBER',
  'SERVER_TIMESTAMP',
  'PRODUCER_TIMESTAMP',
  'NOW',
  'EARLIEST',
  'CONTINUATION_TOKEN',
])

export type StartSelectorType = v.InferOutput<typeof StartSelectorTypeSchema>

export const FragmentNumberStringSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type FragmentNumberString = v.InferOutput<typeof FragmentNumberStringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ContinuationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\.\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ContinuationToken = v.InferOutput<typeof ContinuationTokenSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const InvalidEndpointExceptionSchema = v.any()

export type InvalidEndpointException = v.InferOutput<typeof InvalidEndpointExceptionSchema>

export const ClientLimitExceededExceptionSchema = v.any()

export type ClientLimitExceededException = v.InferOutput<typeof ClientLimitExceededExceptionSchema>

export const ConnectionLimitExceededExceptionSchema = v.any()

export type ConnectionLimitExceededException = v.InferOutput<
  typeof ConnectionLimitExceededExceptionSchema
>

export const InvalidArgumentExceptionSchema = v.any()

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const ContentTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\.\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const StreamNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const ResourceARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const StartSelectorSchema = v.pipe(
  v.object({
    StartSelectorType: v.intersect([
      StartSelectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Identifies the fragment on the Kinesis video stream where you want to start getting the data from.</p> <ul> <li> <p>NOW - Start with the latest chunk on the stream.</p> </li> <li> <p>EARLIEST - Start with earliest available chunk on the stream.</p> </li> <li> <p>FRAGMENT_NUMBER - Start with the chunk after a specific fragment. You must also specify the <code>AfterFragmentNumber</code> parameter.</p> </li> <li> <p>PRODUCER_TIMESTAMP or SERVER_TIMESTAMP - Start with the chunk containing a fragment with the specified producer or server timestamp. You specify the timestamp by adding <code>StartTimestamp</code>.</p> </li> <li> <p> CONTINUATION_TOKEN - Read using the specified continuation token. </p> </li> </ul> <note> <p>If you choose the NOW, EARLIEST, or CONTINUATION_TOKEN as the <code>startSelectorType</code>, you don't provide any additional information in the <code>startSelector</code>.</p> </note>",
        ),
      ),
    ]),
    AfterFragmentNumber: v.optional(
      v.intersect([
        FragmentNumberStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the fragment number from where you want the <code>GetMedia</code> API to start returning the fragments. ',
          ),
        ),
      ]),
    ),
    StartTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp value. This value is required if you choose the PRODUCER_TIMESTAMP or the SERVER_TIMESTAMP as the <code>startSelectorType</code>. The <code>GetMedia</code> API then starts with the chunk containing the fragment that has the specified timestamp.',
          ),
        ),
      ]),
    ),
    ContinuationToken: v.optional(
      v.intersect([
        ContinuationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Continuation token that Kinesis Video Streams returned in the previous <code>GetMedia</code> response. The <code>GetMedia</code> API then starts with the chunk identified by the continuation token.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
  ),
)

export type StartSelector = v.InferOutput<typeof StartSelectorSchema>

export const GetMediaInputSchema = v.object({
  StreamName: v.optional(
    v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Kinesis video stream name from where you want to get the media content. If you don't specify the <code>streamName</code>, you must specify the <code>streamARN</code>.",
        ),
      ),
    ]),
  ),
  StreamARN: v.optional(
    v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN of the stream from where you want to get the media content. If you don't specify the <code>streamARN</code>, you must specify the <code>streamName</code>.",
        ),
      ),
    ]),
  ),
  StartSelector: v.intersect([
    StartSelectorSchema,
    v.pipe(
      v.any(),
      v.description('Identifies the starting chunk to get from the specified stream. '),
    ),
  ]),
})

export type GetMediaInput = v.InferOutput<typeof GetMediaInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postGetMediaHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    StreamName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "The Kinesis video stream name from where you want to get the media content. If you don't specify the <code>streamName</code>, you must specify the <code>streamARN</code>.",
        ),
      ),
    ),
    StreamARN: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          "The ARN of the stream from where you want to get the media content. If you don't specify the <code>streamARN</code>, you must specify the <code>streamName</code>.",
        ),
      ),
    ),
    StartSelector: v.pipe(
      v.partial(
        v.object({
          StartSelectorType: v.intersect([
            StartSelectorTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>Identifies the fragment on the Kinesis video stream where you want to start getting the data from.</p> <ul> <li> <p>NOW - Start with the latest chunk on the stream.</p> </li> <li> <p>EARLIEST - Start with earliest available chunk on the stream.</p> </li> <li> <p>FRAGMENT_NUMBER - Start with the chunk after a specific fragment. You must also specify the <code>AfterFragmentNumber</code> parameter.</p> </li> <li> <p>PRODUCER_TIMESTAMP or SERVER_TIMESTAMP - Start with the chunk containing a fragment with the specified producer or server timestamp. You specify the timestamp by adding <code>StartTimestamp</code>.</p> </li> <li> <p> CONTINUATION_TOKEN - Read using the specified continuation token. </p> </li> </ul> <note> <p>If you choose the NOW, EARLIEST, or CONTINUATION_TOKEN as the <code>startSelectorType</code>, you don't provide any additional information in the <code>startSelector</code>.</p> </note>",
              ),
            ),
          ]),
          AfterFragmentNumber: v.intersect([
            FragmentNumberStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies the fragment number from where you want the <code>GetMedia</code> API to start returning the fragments. ',
              ),
            ),
          ]),
          StartTimestamp: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A timestamp value. This value is required if you choose the PRODUCER_TIMESTAMP or the SERVER_TIMESTAMP as the <code>startSelectorType</code>. The <code>GetMedia</code> API then starts with the chunk containing the fragment that has the specified timestamp.',
              ),
            ),
          ]),
          ContinuationToken: v.intersect([
            ContinuationTokenSchema,
            v.pipe(
              v.any(),
              v.description(
                'Continuation token that Kinesis Video Streams returned in the previous <code>GetMedia</code> response. The <code>GetMedia</code> API then starts with the chunk identified by the continuation token.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
      ),
    ),
  }),
  response: GetMediaOutputSchema,
})
