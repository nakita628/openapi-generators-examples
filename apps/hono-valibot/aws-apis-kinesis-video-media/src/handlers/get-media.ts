import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StartSelectorTypeSchema,
  FragmentNumberStringSchema,
  TimestampSchema,
  ContinuationTokenSchema,
} from '../components'

export const getMediaHandler = new Hono().post(
  '/getMedia',
  sValidator(
    'header',
    v.partial(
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
  ),
  sValidator(
    'json',
    v.object({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
