import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      text: Type.Optional(Type.String()),
      'and[category][]': Type.Optional(
        Type.Union([
          Type.Literal('Newspapers'),
          Type.Literal('Images'),
          Type.Literal('Books'),
          Type.Literal('Articles'),
          Type.Literal('Journals'),
          Type.Literal('Archives'),
          Type.Literal('Audio'),
          Type.Literal('Other'),
          Type.Literal('Manuscripts'),
          Type.Literal('Reference sources'),
          Type.Literal('Research papers'),
          Type.Literal('Videos'),
          Type.Literal('Music Score'),
          Type.Literal('Groups'),
          Type.Literal('Data'),
          Type.Literal('Websites'),
          Type.Literal('Sets'),
        ]),
      ),
      'and[content_partner][]': Type.Optional(Type.String()),
      'and[primary_collection][]': Type.Optional(Type.String()),
      'and[collection][]': Type.Optional(Type.String()),
      'and[usage][]': Type.Optional(
        Type.Union([
          Type.Literal('Share'),
          Type.Literal('Modify'),
          Type.Literal('Use commercially'),
          Type.Literal('All rights reserved'),
          Type.Literal('Unknown'),
        ]),
      ),
      'and[subject][]': Type.Optional(Type.String()),
      'and[dc_type][]': Type.Optional(Type.String()),
      'and[format][]': Type.Optional(Type.String()),
      'and[placename][]': Type.Optional(Type.String()),
      'and[creator][]': Type.Optional(Type.String()),
      'and[title][]': Type.Optional(Type.String()),
      'and[date]': Type.Optional(Type.String()),
      'and[year]': Type.Optional(Type.String()),
      'and[decade]': Type.Optional(Type.String()),
      'and[century]': Type.Optional(Type.String()),
      'without[{filter_field}]': Type.Optional(Type.String()),
      'and[or][{filter_field}][]': Type.Optional(Type.String()),
      'and[is_commercial_use]': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'and[has_large_thumbnail_url]': Type.Optional(Type.Literal('Y')),
      'and[has_lat_lng]': Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
      geo_bbox: Type.Optional(Type.String()),
      fields: Type.Optional(Type.String()),
      sort: Type.Optional(Type.Union([Type.Literal('syndication_date'), Type.Literal('date')])),
      direction: Type.Optional(
        Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
      ),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      per_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      facets: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('category'),
            Type.Literal('content_partner'),
            Type.Literal('display_collection'),
            Type.Literal('collection'),
            Type.Literal('creator'),
            Type.Literal('placename'),
            Type.Literal('date'),
            Type.Literal('year'),
            Type.Literal('decade'),
            Type.Literal('century'),
            Type.Literal('language'),
            Type.Literal('rights'),
            Type.Literal('usage'),
            Type.Literal('copyright'),
            Type.Literal('subject'),
            Type.Literal('format'),
            Type.Literal('dc_type'),
          ]),
        ),
      ),
      facets_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      facets_per_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 350,
            () => 'must be <= 350',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      exclude_filters_from_facets: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
