import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventReferenceSchema } from '../components'

export const createTimelineEventHandler = new Hono().post(
  '/createTimelineEvent',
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that a client calls the action only once with the specified details.',
          ),
        ),
      ),
      eventData: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(12000)),
        v.description('A short description of the event.'),
      ),
      eventReferences: v.optional(
        v.pipe(
          v.pipe(v.array(EventReferenceSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
          ),
        ),
      ),
      eventTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time that the event occurred.'),
      ),
      eventType: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
        ),
      ),
      incidentRecordArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
