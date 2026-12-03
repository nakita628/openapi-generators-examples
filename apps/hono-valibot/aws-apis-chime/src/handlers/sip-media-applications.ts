import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SipMediaApplicationEndpointSchema,
  SensitiveStringSchema,
  BooleanSchema,
} from '../components'

export const sipMediaApplicationsHandler = new Hono()
  .get(
    '/sip-media-applications',
    sValidator(
      'query',
      v.partial(
        v.object({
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
          'next-token': v.pipe(v.string(), v.maxCodePoints(65535)),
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
    '/sip-media-applications',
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
        AwsRegion: v.pipe(
          v.string(),
          v.description('The AWS Region assigned to the SIP media application.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The SIP media application name.'),
        ),
        Endpoints: v.pipe(
          v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
          v.description(
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
          ),
        ),
        ToPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('The phone number that the service should call.'),
        ),
        SipHeaders: v.optional(
          v.pipe(
            v.record(v.string(), SensitiveStringSchema),
            v.description('The SIP headers added to an outbound call leg.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
  .put(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The new name for the specified SIP media application.'),
          ),
          Endpoints: v.pipe(
            v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
            v.description('The new set of endpoints for the specified SIP media application.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
  .put(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    sValidator('param', v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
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
      v.partial(
        v.object({
          SipMediaApplicationLoggingConfiguration: v.pipe(
            v.partial(
              v.object({
                EnableSipMediaApplicationMessageLogs: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enables application message logs for the SIP media application.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Logging configuration of the SIP media application.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls/:transactionId',
    sValidator(
      'param',
      v.object({
        sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        transactionId: v.pipe(v.string(), v.regex(/.*\S.*/)),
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
        Arguments: v.pipe(
          v.record(v.string(), SensitiveStringSchema),
          v.description(
            'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
