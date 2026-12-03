import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
} from '../components'

export const stopPointHandler = new Hono()
  .get(
    '/StopPoint',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByGeoPoint',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stopTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          radius: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          useStopPointHierarchy: Schema.optionalKey(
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
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          returnLines: Schema.optionalKey(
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
          'location.lat': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          'location.lon': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the list of available StopPoint additional information categories',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/Modes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaModes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the list of available StopPoint modes',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/StopTypes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaStopTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the list of available StopPoint types',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Mode/:modes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Mode/:modes/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_DisruptionByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a distinct list of disrupted stop points for the given modes',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRouteBlockedStops: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Search',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          faresOnly: Schema.optionalKey(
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
          maxResults: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          lines: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeHubs: Schema.optionalKey(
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
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Search/:query',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          faresOnly: Schema.optionalKey(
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
          maxResults: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          lines: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeHubs: Schema.optionalKey(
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
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/ServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the service types for a given stoppoint',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          lineIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Sms/:id',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetBySms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a StopPoint for a given sms code.',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ output: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Type/:types',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all stop points of a given type',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Type/:types/page/:page',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByTypeWithPagination',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all the stop points of given type(s) with a page number',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeCrowdingData: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:ids/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Disruption',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getFamily: Schema.optionalKey(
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
          includeRouteBlockedStops: Schema.optionalKey(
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
          flattenResponse: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/ArrivalDepartures',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_ArrivalDepartures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lineIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Arrivals',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Arrivals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the list of arrival predictions for the given stop point id',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/CanReachOnLine/:lineId',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_ReachableFrom',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, lineId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Crowding/:line',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Crowding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ direction: Schema.Literals(['inbound', 'outbound', 'all']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/DirectionTo/:toStopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Direction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, toStopPointId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lineId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Route',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Route',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/placeTypes',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of places corresponding to a given id and place types.',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placeTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:stopPointId/CarParks',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetCarParksById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get car parks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:stopPointId/TaxiRanks',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetTaxiRanksByIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
