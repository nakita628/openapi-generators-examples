import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const getSuggestedFollowsAllHandler = new Hono().get(
  '/get_suggested_follows_all',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              usersFromOnboard: {
                value: {
                  count: 59,
                  next: 2,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'Example bio',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      twitter: 'johnsmith',
                      user_id: 1234,
                      username: 'rohan',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'a list of users to follow. bios truncated to 80 chars.',
      },
    },
    summary: 'gets suggested follows during signup',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        in_onboarding: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        page_size: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        page: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
