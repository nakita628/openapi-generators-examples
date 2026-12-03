import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UsAutocompletionsWritableSchema,
  UsAutocompletionsErrorResponse,
  UsAutocompletionsResponse,
} from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  describeRoute({
    operationId: 'autocompletion',
    summary: 'Autocomplete',
    description:
      "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
    tags: ['US Autocompletions'],
    responses: { '200': UsAutocompletionsResponse, default: UsAutocompletionsErrorResponse },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        case: Schema.Literals(['upper', 'proper']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('upper')),
        ),
        valid_addresses: Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literals([true, false])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UsAutocompletionsWritableSchema)),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        address_prefix: Schema.String.annotate({
          description: 'Only accepts numbers and street names in an alphanumeric format.\n',
        }),
        city: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          }),
        ),
        zip_code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
          }),
        ),
        geo_ip_sort: Schema.optionalKey(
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
            .annotate({
              description:
                'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
