import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EventSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  critic_name: Schema.optionalKey(Schema.String),
  event_detail_url: Schema.optionalKey(Schema.String),
  event_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  event_name: Schema.optionalKey(Schema.String),
  event_schedule_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  festival: Schema.optionalKey(Schema.Boolean),
  film_rating: Schema.optionalKey(Schema.Boolean),
  free: Schema.optionalKey(Schema.Boolean),
  kid_friendly: Schema.optionalKey(Schema.Boolean),
  last_chance: Schema.optionalKey(Schema.Boolean),
  last_modified: Schema.optionalKey(Schema.String),
  long_running_show: Schema.optionalKey(Schema.Boolean),
  previews_and_openings: Schema.optionalKey(Schema.Boolean),
  recur_days: Schema.optionalKey(Schema.Array(Schema.String)),
  recurring_start_date: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  times_pick: Schema.optionalKey(Schema.Boolean),
  web_description: Schema.optionalKey(Schema.String),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getQueryJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(Schema.String),
      longitude: Schema.optionalKey(Schema.String),
      elevation: Schema.optionalKey(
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
      sw: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      date_range: Schema.optionalKey(Schema.String),
      facets: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sort: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ results: Schema.optionalKey(Schema.Array(EventSchema)) }),
  ),
})
