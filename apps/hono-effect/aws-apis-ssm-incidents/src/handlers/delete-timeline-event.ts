import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deleteTimelineEventHandler = new Hono().post(
  '/deleteTimelineEvent',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        eventId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({
          description:
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        }),
        incidentRecordArn: Schema.String.check(
          Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({
          description:
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
