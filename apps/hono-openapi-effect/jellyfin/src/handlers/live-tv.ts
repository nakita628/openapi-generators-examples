import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  ProblemDetailsSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoSchema,
  TimerInfoDtoQueryResultSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
} from '../components'

export const liveTvHandler = new Hono()
  .get(
    '/LiveTv/ChannelMappingOptions',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      operationId: 'GetChannelMappingOptions',
      responses: {
        '200': {
          description: 'Channel mapping options returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelMappingOptionsDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelMappingOptionsDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelMappingOptionsDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ChannelMappings',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      operationId: 'SetChannelMapping',
      responses: {
        '200': {
          description: 'Created channel mapping returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TunerChannelMappingSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TunerChannelMappingSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TunerChannelMappingSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        SetChannelMappingDtoSchema.annotate({ description: 'Set channel mapping dto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv channels.',
      operationId: 'GetLiveTvChannels',
      responses: {
        '200': {
          description: 'Available live tv channels returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(ChannelTypeSchema),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(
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
          isMovie: Schema.optionalKey(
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
          isSeries: Schema.optionalKey(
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
          isNews: Schema.optionalKey(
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
          isKids: Schema.optionalKey(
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
          isSports: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
          isFavorite: Schema.optionalKey(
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
          isLiked: Schema.optionalKey(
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
          isDisliked: Schema.optionalKey(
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
          enableImages: Schema.optionalKey(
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
          imageTypeLimit: Schema.optionalKey(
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
          enableImageTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ImageTypeSchema)),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemFieldsSchema)),
            ),
          ),
          enableUserData: Schema.optionalKey(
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
          sortBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemSortBySchema)),
            ),
          ),
          sortOrder: Schema.optionalKey(SortOrderSchema),
          enableFavoriteSorting: Schema.String.check(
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
          addCurrentProgram: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels/:channelId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel.',
      operationId: 'GetChannel',
      responses: {
        '200': {
          description: 'Live tv channel returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/GuideInfo',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get guide info.',
      operationId: 'GetGuideInfo',
      responses: {
        '200': {
          description: 'Guide info returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GuideInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(GuideInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(GuideInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Info',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv services.',
      operationId: 'GetLiveTvInfo',
      responses: {
        '200': {
          description: 'Available live tv services returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LiveTvInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(LiveTvInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(LiveTvInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ListingProviders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Adds a listings provider.',
      operationId: 'AddListingProvider',
      responses: {
        '200': {
          description: 'Created listings provider returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pw: Schema.optionalKey(Schema.String),
          validateListings: Schema.String.check(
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
          validateLogin: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/ListingProviders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Delete listing provider.',
      operationId: 'DeleteListingProvider',
      responses: {
        '204': { description: 'Listing provider deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Default',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets default listings provider info.',
      operationId: 'GetDefaultListingProvider',
      responses: {
        '200': {
          description: 'Default listings provider info returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ListingsProviderInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Lineups',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available lineups.',
      operationId: 'GetLineups',
      responses: {
        '200': {
          description: 'Available lineups returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      operationId: 'GetSchedulesDirectCountries',
      responses: {
        '200': {
          description: 'Available countries returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      operationId: 'GetLiveRecordingFile',
      responses: {
        '200': {
          description: 'Recording stream returned.',
          content: {
            'video/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description: 'Recording not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recordingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      operationId: 'GetLiveStreamFile',
      responses: {
        '200': {
          description: 'Stream returned.',
          content: {
            'video/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description: 'Stream not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamId: Schema.String,
          container: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetLiveTvPrograms',
      responses: {
        '200': {
          description: 'Live tv epgs returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          minStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          hasAired: Schema.optionalKey(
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
          isAiring: Schema.optionalKey(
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
          maxStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          isMovie: Schema.optionalKey(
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
          isSeries: Schema.optionalKey(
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
          isNews: Schema.optionalKey(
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
          isKids: Schema.optionalKey(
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
          isSports: Schema.optionalKey(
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
          startIndex: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
          sortBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemSortBySchema)),
            ),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SortOrderSchema)),
            ),
          ),
          genres: Schema.optionalKey(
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
          genreIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          enableImages: Schema.optionalKey(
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
          imageTypeLimit: Schema.optionalKey(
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
          enableImageTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ImageTypeSchema)),
            ),
          ),
          enableUserData: Schema.optionalKey(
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
          seriesTimerId: Schema.optionalKey(Schema.String),
          librarySeriesId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemFieldsSchema)),
            ),
          ),
          enableTotalRecordCount: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Programs',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetPrograms',
      responses: {
        '200': {
          description: 'Live tv epgs returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        GetProgramsDtoSchema.annotate({ description: 'Get programs dto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/:programId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      operationId: 'GetProgram',
      responses: {
        '200': {
          description: 'Program returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Program not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ programId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/Recommended',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets recommended live tv epgs.',
      operationId: 'GetRecommendedPrograms',
      responses: {
        '200': {
          description: 'Recommended epgs returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
          isAiring: Schema.optionalKey(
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
          hasAired: Schema.optionalKey(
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
          isSeries: Schema.optionalKey(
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
          isMovie: Schema.optionalKey(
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
          isNews: Schema.optionalKey(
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
          isKids: Schema.optionalKey(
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
          isSports: Schema.optionalKey(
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
          enableImages: Schema.optionalKey(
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
          imageTypeLimit: Schema.optionalKey(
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
          enableImageTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ImageTypeSchema)),
            ),
          ),
          genreIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemFieldsSchema)),
            ),
          ),
          enableUserData: Schema.optionalKey(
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
          enableTotalRecordCount: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets live tv recordings.',
      operationId: 'GetRecordings',
      responses: {
        '200': {
          description: 'Live tv recordings returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
          status: Schema.optionalKey(RecordingStatusSchema),
          isInProgress: Schema.optionalKey(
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
          seriesTimerId: Schema.optionalKey(Schema.String),
          enableImages: Schema.optionalKey(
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
          imageTypeLimit: Schema.optionalKey(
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
          enableImageTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ImageTypeSchema)),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ItemFieldsSchema)),
            ),
          ),
          enableUserData: Schema.optionalKey(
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
          isMovie: Schema.optionalKey(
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
          isSeries: Schema.optionalKey(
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
          isKids: Schema.optionalKey(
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
          isSports: Schema.optionalKey(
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
          isNews: Schema.optionalKey(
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
          isLibraryItem: Schema.optionalKey(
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
          enableTotalRecordCount: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording.',
      operationId: 'GetRecording',
      responses: {
        '200': {
          description: 'Recording returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recordingId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Deletes a live tv recording.',
      operationId: 'DeleteRecording',
      responses: {
        '204': { description: 'Recording deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recordingId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Folders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      operationId: 'GetRecordingFolders',
      responses: {
        '200': {
          description: 'Recording folders returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      operationId: 'GetSeriesTimers',
      responses: {
        '200': {
          description: 'Timers returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(SortOrderSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Creates a live tv series timer.',
      operationId: 'CreateSeriesTimer',
      responses: {
        '204': { description: 'Series timer info created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        SeriesTimerInfoDtoSchema.annotate({ description: 'Class SeriesTimerInfoDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      operationId: 'GetSeriesTimer',
      responses: {
        '200': {
          description: 'Series timer returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Series timer not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Updates a live tv series timer.',
      operationId: 'UpdateSeriesTimer',
      responses: {
        '204': { description: 'Series timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        SeriesTimerInfoDtoSchema.annotate({ description: 'Class SeriesTimerInfoDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      operationId: 'CancelSeriesTimer',
      responses: {
        '204': { description: 'Timer cancelled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      operationId: 'GetTimers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.optionalKey(Schema.String),
          seriesTimerId: Schema.optionalKey(Schema.String),
          isActive: Schema.optionalKey(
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
          isScheduled: Schema.optionalKey(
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
  .post(
    '/LiveTv/Timers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Creates a live tv timer.',
      operationId: 'CreateTimer',
      responses: {
        '204': { description: 'Timer created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TimerInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      operationId: 'GetTimer',
      responses: {
        '200': {
          description: 'Timer returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TimerInfoDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Updates a live tv timer.',
      operationId: 'UpdateTimer',
      responses: {
        '204': { description: 'Timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TimerInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      operationId: 'CancelTimer',
      responses: {
        '204': { description: 'Timer deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ timerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/Defaults',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      operationId: 'GetDefaultTimer',
      responses: {
        '200': {
          description: 'Default values returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesTimerInfoDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ programId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/TunerHosts',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Adds a tuner host.',
      operationId: 'AddTunerHost',
      responses: {
        '200': {
          description: 'Created tuner host returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TunerHostInfoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(TunerHostInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TunerHostInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/TunerHosts',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Deletes a tuner host.',
      operationId: 'DeleteTunerHost',
      responses: {
        '204': { description: 'Tuner host deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/TunerHosts/Types',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      operationId: 'GetTunerHostTypes',
      responses: {
        '200': {
          description: 'Tuner host types returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      operationId: 'ResetTuner',
      responses: {
        '204': { description: 'Tuner reset.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tunerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discover',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscoverTuners',
      responses: {
        '200': {
          description: 'Tuners returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newDevicesOnly: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscvoverTuners',
      responses: {
        '200': {
          description: 'Tuners returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TunerHostInfoSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newDevicesOnly: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
