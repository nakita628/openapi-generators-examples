import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        text: Schema.optionalKey(Schema.String),
        'and[category][]': Schema.optionalKey(
          Schema.Literals([
            'Newspapers',
            'Images',
            'Books',
            'Articles',
            'Journals',
            'Archives',
            'Audio',
            'Other',
            'Manuscripts',
            'Reference sources',
            'Research papers',
            'Videos',
            'Music Score',
            'Groups',
            'Data',
            'Websites',
            'Sets',
          ]),
        ),
        'and[content_partner][]': Schema.optionalKey(Schema.String),
        'and[primary_collection][]': Schema.optionalKey(Schema.String),
        'and[collection][]': Schema.optionalKey(Schema.String),
        'and[usage][]': Schema.optionalKey(
          Schema.Literals([
            'Share',
            'Modify',
            'Use commercially',
            'All rights reserved',
            'Unknown',
          ]),
        ),
        'and[subject][]': Schema.optionalKey(Schema.String),
        'and[dc_type][]': Schema.optionalKey(Schema.String),
        'and[format][]': Schema.optionalKey(Schema.String),
        'and[placename][]': Schema.optionalKey(Schema.String),
        'and[creator][]': Schema.optionalKey(Schema.String),
        'and[title][]': Schema.optionalKey(Schema.String),
        'and[date]': Schema.optionalKey(Schema.String),
        'and[year]': Schema.optionalKey(Schema.String),
        'and[decade]': Schema.optionalKey(Schema.String),
        'and[century]': Schema.optionalKey(Schema.String),
        'without[{filter_field}]': Schema.optionalKey(Schema.String),
        'and[or][{filter_field}][]': Schema.optionalKey(Schema.String),
        'and[is_commercial_use]': Schema.optionalKey(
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
        'and[has_large_thumbnail_url]': Schema.optionalKey(Schema.Literal('Y')),
        'and[has_lat_lng]': Schema.optionalKey(
          Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
        ),
        geo_bbox: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        sort: Schema.optionalKey(Schema.Literals(['syndication_date', 'date'])),
        direction: Schema.Literals(['asc', 'desc']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('asc')),
        ),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        facets: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'category',
                  'content_partner',
                  'display_collection',
                  'collection',
                  'creator',
                  'placename',
                  'date',
                  'year',
                  'decade',
                  'century',
                  'language',
                  'rights',
                  'usage',
                  'copyright',
                  'subject',
                  'format',
                  'dc_type',
                ]),
              ),
            ),
          ),
        ),
        facets_page: Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
        facets_per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(350))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        exclude_filters_from_facets: Schema.String.check(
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
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
