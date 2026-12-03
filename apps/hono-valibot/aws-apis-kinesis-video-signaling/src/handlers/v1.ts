import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .post(
    '/v1/get-ice-server-config',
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
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          ),
        ),
        ClientId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'Unique identifier for the viewer. Must be unique within the signaling channel.',
            ),
          ),
        ),
        Service: v.optional(
          v.pipe(
            v.literal('TURN'),
            v.description(
              'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
            ),
          ),
        ),
        Username: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('An optional user ID to be associated with the credentials.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/send-alexa-offer-to-master',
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
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          ),
        ),
        SenderClientId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The unique identifier for the sender client.'),
        ),
        MessagePayload: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(10000),
          ),
          v.description('The base64-encoded SDP offer content.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
