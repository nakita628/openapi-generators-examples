import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAttendeeRequestItemSchema,
  TagSchema,
  ArnSchema,
  EngineTranscribeSettingsSchema,
  EngineTranscribeMedicalSettingsSchema,
  TagKeySchema,
} from '../components'

export const meetingsHandler = new Hono()
  .post(
    '/meetings/:meetingId/attendees#operation=batch-create',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('batch-create') })),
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
        Attendees: v.pipe(
          v.array(CreateAttendeeRequestItemSchema),
          v.description('The request containing the attendees to create.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/attendees',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
  .post(
    '/meetings/:meetingId/attendees',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
    sValidator(
      'json',
      v.object({
        ExternalUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
            v.description('The tag key-value pairs.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings',
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
  .post(
    '/meetings',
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
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The unique identifier for the client request. Use a different token for different meetings.',
          ),
        ),
        ExternalMeetingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('The external meeting ID.'),
          ),
        ),
        MeetingHostId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description('Reserved.'),
          ),
        ),
        MediaRegion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('The tag key-value pairs.'),
          ),
        ),
        NotificationsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SnsTopicArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SNS topic ARN.')),
                ]),
                SqsQueueArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The SQS queue ARN.')),
                ]),
              }),
            ),
            v.description(
              ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/dial-outs',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
    sValidator(
      'json',
      v.object({
        FromPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description(
            'Phone number used as the caller ID when the remote party receives a call.',
          ),
        ),
        ToPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('Phone number called when inviting someone to a meeting.'),
        ),
        JoinToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/]+$/),
            v.minCodePoints(2),
            v.maxCodePoints(2048),
          ),
          v.description(
            'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/attendees/:attendeeId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .delete(
    '/meetings/:meetingId/attendees/:attendeeId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .get(
    '/meetings/:meetingId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .delete(
    '/meetings/:meetingId',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .get(
    '/meetings/:meetingId/attendees/:attendeeId/tags',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .get(
    '/meetings/:meetingId/tags',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .post(
    '/meetings/:meetingId/transcription#operation=start',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('start') })),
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
        TranscriptionConfiguration: v.pipe(
          v.partial(
            v.object({
              EngineTranscribeSettings: v.intersect([
                EngineTranscribeSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe.',
                  ),
                ),
              ]),
              EngineTranscribeMedicalSettings: v.intersect([
                EngineTranscribeMedicalSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe Medical.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/transcription#operation=stop',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('stop') })),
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
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=add',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('add') })),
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
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/tags#operation=add',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('add') })),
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
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=delete',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('delete') })),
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
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag keys.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/tags#operation=delete',
    sValidator(
      'param',
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator('query', v.object({ operation: v.literal('delete') })),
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
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag keys.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
