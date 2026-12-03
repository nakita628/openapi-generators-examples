import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SipMediaApplicationEndpointSchema,
  SensitiveStringSchema,
  BooleanSchema,
} from '../components'

export const sipMediaApplicationsHandler = new Hono()
  .get(
    '/sip-media-applications',
    tbValidator(
      'query',
      Type.Object({
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String({ maxLength: 65535 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AwsRegion: Type.String({
          description: 'The AWS Region assigned to the SIP media application.',
        }),
        Name: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The SIP media application name.',
        }),
        Endpoints: Type.Array(SipMediaApplicationEndpointSchema, {
          minItems: 1,
          maxItems: 1,
          description:
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FromPhoneNumber: Type.String({
          pattern: '^\\+?[1-9]\\d{1,14}$',
          description:
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
        }),
        ToPhoneNumber: Type.String({
          pattern: '^\\+?[1-9]\\d{1,14}$',
          description: 'The phone number that the service should call.',
        }),
        SipHeaders: Type.Optional(
          Type.Record(Type.String(), SensitiveStringSchema, {
            minProperties: 0,
            maxProperties: 20,
            description: 'The SIP headers added to an outbound call leg.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The new name for the specified SIP media application.',
          }),
        ),
        Endpoints: Type.Optional(
          Type.Array(SipMediaApplicationEndpointSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The new set of endpoints for the specified SIP media application.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip-media-applications/:sipMediaApplicationId',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    tbValidator(
      'param',
      Type.Object({ sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SipMediaApplicationLoggingConfiguration: Type.Optional(
          Type.Object(
            {
              EnableSipMediaApplicationMessageLogs: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description: 'Enables application message logs for the SIP media application.',
                  }),
                ]),
              ),
            },
            { description: 'Logging configuration of the SIP media application.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls/:transactionId',
    tbValidator(
      'param',
      Type.Object({
        sipMediaApplicationId: Type.String({ pattern: '.*\\S.*' }),
        transactionId: Type.String({ pattern: '.*\\S.*' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Arguments: Type.Record(Type.String(), SensitiveStringSchema, {
          minProperties: 0,
          maxProperties: 20,
          description:
            'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
