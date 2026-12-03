import { t, type UnwrapSchema } from 'elysia'

export const TopicsModel = {
  PublishParams: t.Object({ topic: t.String() }),
  PublishQuery: t.Object({
    qos: t.Optional(t.Integer({ minimum: 0, maximum: 1 })),
    retain: t.Optional(t.Boolean()),
    contentType: t.Optional(t.String()),
    responseTopic: t.Optional(t.String()),
    messageExpiry: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  PublishHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-mqtt5-user-properties': t.Optional(t.String()),
    'x-amz-mqtt5-payload-format-indicator': t.Optional(
      t.UnionEnum(['UNSPECIFIED_BYTES', 'UTF8_DATA'], { default: undefined }),
    ),
    'x-amz-mqtt5-correlation-data': t.Optional(t.String()),
  }),
  PublishBody: t.Object({
    payload: t.Optional(
      t.String({
        description:
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
      }),
    ),
  }),
} as const

export type TopicsModel = { [k in keyof typeof TopicsModel]: UnwrapSchema<(typeof TopicsModel)[k]> }
