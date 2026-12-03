import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    describeRoute({
      description:
        'Search for information about geographical names which have changed most recently within a specified time window.  Changes may include status cupdates and metadata corrections.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names with metadata changes in a given period',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/recent',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by recent naming decision',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/year',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by naming decisions in a given year',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/inside',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic bounding box.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search in a geographic area',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/near',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic area defined by a centre point and a radius.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search near to a geographic point',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/notOfficial/search',
    describeRoute({
      description:
        'Search for information about unofficial geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to unofficial names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/official/search',
    describeRoute({
      description:
        'Search for information about official geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to official names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/search',
    describeRoute({
      description:
        'Search for information about geographical names by the text of the name itself.  The response will include both official and unofficial names.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/:nameId.:outputFormat',
    describeRoute({
      description: 'Get information about the geographical name with the specified nameId.',
      responses: {
        '200': { description: 'Information about the name with the specified nameId' },
        '404': {
          description:
            "The name with the given nameId doesn't exist, or the output format is invalid.",
        },
      },
      summary: 'Get a name by its nameId',
      tags: ['name'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
