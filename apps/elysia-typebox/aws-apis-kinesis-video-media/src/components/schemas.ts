import { t } from 'elysia'

export const PayloadSchema = t.String()

export const GetMediaOutputSchema = t.Object({
  Payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
})

export const StartSelectorTypeSchema = t.UnionEnum(
  [
    'FRAGMENT_NUMBER',
    'SERVER_TIMESTAMP',
    'PRODUCER_TIMESTAMP',
    'NOW',
    'EARLIEST',
    'CONTINUATION_TOKEN',
  ],
  { default: undefined },
)

export const FragmentNumberStringSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const TimestampSchema = t.Date()

export const ContinuationTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\.\\-]+$',
  minLength: 1,
  maxLength: 128,
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const InvalidEndpointExceptionSchema = t.Unknown()

export const ClientLimitExceededExceptionSchema = t.Unknown()

export const ConnectionLimitExceededExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const ContentTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\.\\-]+$',
  minLength: 1,
  maxLength: 128,
})

export const StreamNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceARNSchema = t.String({
  pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export const StartSelectorSchema = t.Object(
  {
    StartSelectorType: t.Intersect([StartSelectorTypeSchema, t.Unknown()]),
    AfterFragmentNumber: t.Optional(t.Intersect([FragmentNumberStringSchema, t.Unknown()])),
    StartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ContinuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Identifies the chunk on the Kinesis video stream where you want the <code>GetMedia</code> API to start returning media data. You have the following options to identify the starting chunk: </p> <ul> <li> <p>Choose the latest (or oldest) chunk.</p> </li> <li> <p>Identify a specific chunk. You can identify a specific chunk either by providing a fragment number or timestamp (server or producer). </p> </li> <li> <p>Each chunk's metadata includes a continuation token as a Matroska (MKV) tag (<code>AWS_KINESISVIDEO_CONTINUATION_TOKEN</code>). If your previous <code>GetMedia</code> request terminated, you can use this tag value in your next <code>GetMedia</code> request. The API then starts returning chunks starting where the last API ended.</p> </li> </ul>",
  },
)

export const GetMediaInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    StartSelector: t.Intersect([StartSelectorSchema, t.Unknown()]),
  },
  { title: 'GetMediaInput' },
)
