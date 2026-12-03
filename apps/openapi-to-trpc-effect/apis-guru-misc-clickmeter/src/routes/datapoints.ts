import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
} from '../components'

const t = initTRPC.create()

export const datapointsRouter = t.router({
  getDatapoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tags: Schema.optionalKey(Schema.String),
          textSearch: Schema.optionalKey(Schema.String),
          onlyFavorites: Schema.optionalKey(Schema.Boolean),
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapoints: t.procedure
    .input(Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema))
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsAggregated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          hourly: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tag: Schema.optionalKey(Schema.String),
          favourite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsAggregatedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tp', 'tl']),
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tag: Schema.optionalKey(Schema.String),
          favourite: Schema.optionalKey(Schema.Boolean),
          groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(ApiCoreRequestsDatapointsBatchSchema))
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapointsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(ApiCoreRequestsDatapointsBatchSchema))
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatapointsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(ApiCoreRequestsDeleteBatchSchema))
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['tp', 'tl'])),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tags: Schema.optionalKey(Schema.String),
          textSearch: Schema.optionalKey(Schema.String),
          onlyFavorites: Schema.optionalKey(Schema.Boolean),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoDatapointsDatapointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatapointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          creationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          encodeIp: Schema.optionalKey(Schema.Boolean),
          fifthConversionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fifthConversionName: Schema.optionalKey(Schema.String),
          firstConversionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          firstConversionName: Schema.optionalKey(Schema.String),
          fourthConversionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fourthConversionName: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          groupName: Schema.optionalKey(Schema.String),
          isPublic: Schema.optionalKey(Schema.Boolean),
          isSecured: Schema.optionalKey(Schema.Boolean),
          lightTracking: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          preferred: Schema.optionalKey(Schema.Boolean),
          redirectOnly: Schema.optionalKey(Schema.Boolean),
          secondConversionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          secondConversionName: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['Active', 'Paused', 'Abuse', 'Deleted'])),
          tags: Schema.optionalKey(Schema.Array(ApiCoreDtoTagsTagSchema)),
          thirdConversionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          thirdConversionName: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          trackingCode: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['TrackingLink', 'TrackingPixel'])),
          typeTL: Schema.optionalKey(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
          typeTP: Schema.optionalKey(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
          writePermited: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatapointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdAggregated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          hourly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdAggregatedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsIdFavourite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatapointsIdHits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          timeframe: Schema.Literals([
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'custom',
          ]),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.String),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(
            Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatapointsIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          Text: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
