import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getFeatureCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getFeatureClassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getFeatureTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getFeaturesFeatureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      featureId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getNameAuthoritiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getNamesChangesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      fromDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      toDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesDecisionsRecentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesDecisionsYearHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesInsideHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      bbox: Schema.String,
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesNearHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      featurePoint: Schema.String,
      distance: Schema.String,
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesNotOfficialSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      name: Schema.String,
      exactSpelling: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevance')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesOfficialSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      name: Schema.String,
      exactSpelling: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevance')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      name: Schema.String,
      exactSpelling: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      featureClass: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureCategory: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      featureType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      sortBy: Schema.Literals(['relevance', 'name', 'featureType', 'decisionDate']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevance')),
      ),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      embed: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      outputStyle: Schema.Literals(['summary', 'detail']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('summary')),
      ),
      itemsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getNamesNameIdOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nameId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      outputFormat: Schema.Literals(['json', 'xml', 'kml', 'csv', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})
