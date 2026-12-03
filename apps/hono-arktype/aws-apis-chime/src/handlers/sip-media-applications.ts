import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'next-token?': type('string').narrow(
          (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        AwsRegion: type('string').describe('The AWS Region assigned to the SIP media application.'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The SIP media application name.'),
        Endpoints: type(type(SipMediaApplicationEndpointSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        FromPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe(
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
          ),
        ToPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('The phone number that the service should call.'),
        'SipHeaders?': type({ '[string]': SensitiveStringSchema }).describe(
          'The SIP headers added to an outbound call leg.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name for the specified SIP media application.'),
        'Endpoints?': type(type(SipMediaApplicationEndpointSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The new set of endpoints for the specified SIP media application.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip-media-applications/:sipMediaApplicationId',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    sValidator('param', type({ sipMediaApplicationId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'SipMediaApplicationLoggingConfiguration?': type({
          'EnableSipMediaApplicationMessageLogs?': type(BooleanSchema).and(
            type('unknown').describe(
              'Enables application message logs for the SIP media application.',
            ),
          ),
        }).describe('Logging configuration of the SIP media application.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls/:transactionId',
    sValidator(
      'param',
      type({
        sipMediaApplicationId: type('string').and(/.*\S.*/),
        transactionId: type('string').and(/.*\S.*/),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Arguments: type({ '[string]': SensitiveStringSchema }).describe(
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
