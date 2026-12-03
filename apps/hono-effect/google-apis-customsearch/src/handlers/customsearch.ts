import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const customsearchHandler = new Hono()
  .get(
    '/customsearch/v1',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          c2coff: Schema.optionalKey(Schema.String),
          cr: Schema.optionalKey(Schema.String),
          cx: Schema.optionalKey(Schema.String),
          dateRestrict: Schema.optionalKey(Schema.String),
          exactTerms: Schema.optionalKey(Schema.String),
          excludeTerms: Schema.optionalKey(Schema.String),
          fileType: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          gl: Schema.optionalKey(Schema.String),
          googlehost: Schema.optionalKey(Schema.String),
          highRange: Schema.optionalKey(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          hq: Schema.optionalKey(Schema.String),
          imgColorType: Schema.optionalKey(
            Schema.Literals(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
          ),
          imgDominantColor: Schema.optionalKey(
            Schema.Literals([
              'imgDominantColorUndefined',
              'black',
              'blue',
              'brown',
              'gray',
              'green',
              'orange',
              'pink',
              'purple',
              'red',
              'teal',
              'white',
              'yellow',
            ]),
          ),
          imgSize: Schema.optionalKey(
            Schema.Literals([
              'imgSizeUndefined',
              'HUGE',
              'ICON',
              'LARGE',
              'MEDIUM',
              'SMALL',
              'XLARGE',
              'XXLARGE',
            ]),
          ),
          imgType: Schema.optionalKey(
            Schema.Literals([
              'imgTypeUndefined',
              'clipart',
              'face',
              'lineart',
              'stock',
              'photo',
              'animated',
            ]),
          ),
          linkSite: Schema.optionalKey(Schema.String),
          lowRange: Schema.optionalKey(Schema.String),
          lr: Schema.optionalKey(Schema.String),
          num: Schema.optionalKey(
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
          orTerms: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          relatedSite: Schema.optionalKey(Schema.String),
          rights: Schema.optionalKey(Schema.String),
          safe: Schema.optionalKey(
            Schema.Literals(['safeUndefined', 'active', 'high', 'medium', 'off']),
          ),
          searchType: Schema.optionalKey(Schema.Literals(['searchTypeUndefined', 'image'])),
          siteSearch: Schema.optionalKey(Schema.String),
          siteSearchFilter: Schema.optionalKey(
            Schema.Literals(['siteSearchFilterUndefined', 'e', 'i']),
          ),
          sort: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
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
  .get(
    '/customsearch/v1/siterestrict',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          c2coff: Schema.optionalKey(Schema.String),
          cr: Schema.optionalKey(Schema.String),
          cx: Schema.optionalKey(Schema.String),
          dateRestrict: Schema.optionalKey(Schema.String),
          exactTerms: Schema.optionalKey(Schema.String),
          excludeTerms: Schema.optionalKey(Schema.String),
          fileType: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          gl: Schema.optionalKey(Schema.String),
          googlehost: Schema.optionalKey(Schema.String),
          highRange: Schema.optionalKey(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          hq: Schema.optionalKey(Schema.String),
          imgColorType: Schema.optionalKey(
            Schema.Literals(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
          ),
          imgDominantColor: Schema.optionalKey(
            Schema.Literals([
              'imgDominantColorUndefined',
              'black',
              'blue',
              'brown',
              'gray',
              'green',
              'orange',
              'pink',
              'purple',
              'red',
              'teal',
              'white',
              'yellow',
            ]),
          ),
          imgSize: Schema.optionalKey(
            Schema.Literals([
              'imgSizeUndefined',
              'HUGE',
              'ICON',
              'LARGE',
              'MEDIUM',
              'SMALL',
              'XLARGE',
              'XXLARGE',
            ]),
          ),
          imgType: Schema.optionalKey(
            Schema.Literals([
              'imgTypeUndefined',
              'clipart',
              'face',
              'lineart',
              'stock',
              'photo',
              'animated',
            ]),
          ),
          linkSite: Schema.optionalKey(Schema.String),
          lowRange: Schema.optionalKey(Schema.String),
          lr: Schema.optionalKey(Schema.String),
          num: Schema.optionalKey(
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
          orTerms: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          relatedSite: Schema.optionalKey(Schema.String),
          rights: Schema.optionalKey(Schema.String),
          safe: Schema.optionalKey(
            Schema.Literals(['safeUndefined', 'active', 'high', 'medium', 'off']),
          ),
          searchType: Schema.optionalKey(Schema.Literals(['searchTypeUndefined', 'image'])),
          siteSearch: Schema.optionalKey(Schema.String),
          siteSearchFilter: Schema.optionalKey(
            Schema.Literals(['siteSearchFilterUndefined', 'e', 'i']),
          ),
          sort: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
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
