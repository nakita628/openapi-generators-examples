import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FollowUserCreateSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsSortBySchema,
  TopVideoPinsSortBySchema,
  UserWebsiteCreateSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .get(
    '/user_account',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QuerymetrictypesItemsSchema)),
            ),
          ),
          split_field: Schema.Literals([
            'NO_SPLIT',
            'APP_TYPE',
            'OWNED_CONTENT',
            'SOURCE',
            'PIN_FORMAT',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('NO_SPLIT'))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_pins',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QuerymetrictypesItemsSchema)),
            ),
          ),
          num_of_pins: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literal(30))),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_video_pins',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sort_by: TopVideoPinsSortBySchema,
          from_claimed_content: Schema.Literals(['OTHER', 'CLAIMED', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BOTH')),
          ),
          pin_format: Schema.Literals([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          content_type: Schema.Literals(['ALL', 'PAID', 'ORGANIC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          source: Schema.Literals(['ALL', 'YOUR_PINS', 'OTHER_PINS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
          metric_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QueryvideopinmetrictypesItemsSchema)),
            ),
          ),
          num_of_pins: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          created_in_last_n_days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literal(30))),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user_account/businesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/user_account/followers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          feed_type: Schema.Literals(['ALL', 'RANKED', 'CREATOR_ONLY', 'RANKED_CREATOR_ONLY'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL')))
            .annotate({
              description: 'Specifies the type of followees to be kept when filtering them.',
              jsonSchemaExamples: ['CREATOR_ONLY'],
            }),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following/boards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          explicit_following: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/following/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FollowUserCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/websites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserWebsiteCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_account/websites',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ website: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites/verification',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
