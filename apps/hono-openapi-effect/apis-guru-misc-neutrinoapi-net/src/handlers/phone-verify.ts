import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIErrorSchema, PhoneVerifyResponseSchema } from '../components'

export const phoneVerifyHandler = new Hono().post(
  '/phone-verify',
  describeRoute({
    deprecated: false,
    description:
      'Make an automated call to any valid phone number and playback a unique security code',
    operationId: 'PhoneVerify',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PhoneVerifyResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Phone Verify',
    tags: ['Telephony'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'code-length': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(6)))
          .annotate({
            description: 'The number of digits to use in the security code (between 4 and 12)',
          }),
        'country-code': Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
          }),
        ),
        'language-code': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ).annotate({
          description:
            'The language to playback the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
        }),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(3)))
          .annotate({
            description:
              'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
          }),
        'limit-ttl': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({
            description:
              "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
          }),
        number: Schema.String.annotate({
          description: 'The phone number to send the verification code to',
        }),
        'playback-delay': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(800)))
          .annotate({
            description: 'The delay in milliseconds between the playback of each security code',
          }),
        'security-code': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
