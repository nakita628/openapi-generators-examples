import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getVisualCrossingWebServicesRestServicesTimelineLocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contentType: Schema.optionalKey(Schema.String),
      unitGroup: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
      key: Schema.String,
    }),
  ),
})

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ location: Schema.String, startdate: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        contentType: Schema.optionalKey(Schema.String),
        unitGroup: Schema.optionalKey(Schema.String),
        include: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        key: Schema.String,
      }),
    ),
  })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ location: Schema.String, startdate: Schema.String, enddate: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        contentType: Schema.optionalKey(Schema.String),
        unitGroup: Schema.optionalKey(Schema.String),
        include: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        key: Schema.String,
      }),
    ),
  })

export const getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sendAsDatasource: Schema.optionalKey(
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
      allowAsynch: Schema.optionalKey(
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
      shortColumnNames: Schema.optionalKey(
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
      locations: Schema.optionalKey(Schema.String),
      aggregateHours: Schema.optionalKey(Schema.String),
      contentType: Schema.optionalKey(Schema.String),
      unitGroup: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxDistance: Schema.optionalKey(Schema.String),
      shortColumnNames: Schema.optionalKey(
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
      endDateTime: Schema.optionalKey(Schema.String),
      aggregateHours: Schema.optionalKey(Schema.String),
      collectStationContributions: Schema.optionalKey(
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
      startDateTime: Schema.optionalKey(Schema.String),
      maxStations: Schema.optionalKey(Schema.String),
      allowAsynch: Schema.optionalKey(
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
      locations: Schema.optionalKey(Schema.String),
      includeNormals: Schema.optionalKey(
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
      contentType: Schema.optionalKey(Schema.String),
      unitGroup: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
})
