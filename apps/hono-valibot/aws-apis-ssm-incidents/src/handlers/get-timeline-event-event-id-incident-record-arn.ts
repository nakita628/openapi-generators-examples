import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getTimelineEventEventIdIncidentRecordArnHandler = new Hono().get(
  '/getTimelineEvent#eventId&incidentRecordArn',
  sValidator(
    'query',
    v.object({
      eventId: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
      incidentRecordArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
