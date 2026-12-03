import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { BetHistoryResponseSchema, ErrorsSchema } from '../components'

export const historyHandler = new Hono().get(
  '/history',
  describeRoute({
    description:
      'Retrieves the customer’s bet history. Options are available to organise the history in terms of date, bet type and settled and unsettled bets. The maximum number of bets and bet history pages retrieved can also be set.',
    operationId: 'getBetHistory',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n bets:\n [\n {\n id:"797",\n typeCode:"SGL",\n typeName:"Single",\n transDateTime:"2016-01-05 14:27:58",\n settled:false,\n stake:0.12,\n status:"N",\n winnings:0.26,\n estimatedReturns:0.26\n },\n {\n id:"798",\n typeCode:"SGL",\n typeName:"Single",\n transDateTime:"2016-01-05 15:27:58",\n numLines:5,\n numSelections:5,\n receipt:"O/0001370/0000132/F",\n settled:false,\n stake:0.13,\n cashinValue:0.12,\n stakePerLine:0.13,\n status:"A",\n winnings:0.26,\n estimatedReturns:0.26,\n freeBetValue:0.00,\n legs: \n [\n {\n type:"W",\n number:1,\n parts:\n [\n {\n number:1,\n description:"Swansea",\n eventId:"OB_EV3966",\n eventDescription:"Swansea Vs Sunderland",\n priceDen:1,\n priceNum:1,\n priceType:"L",\n result:"-",\n startDateTime:"2016-01-07 20:00:00"\n },\n {\n number:1,\n description:"Swansea",\n eachWayNum:1,\n eachWayDen:1,\n eachWayPlaces:1\n eventId:"OB_EV3966",\n eventDescription:"Swansea Vs Sunderland",\n eventMarketDescription:"90 Minutes",\n eventTypeDescription:"Manchester Senior Cup",\n handicap:0.1,\n selectionId:"OB_OU00001",\n priceDen:1,\n priceNum:1,\n priceType:"L",\n result:"-",\n startDateTime:"2016-01-07 20:00:00",\n rule4Deductions:0.1,\n priceFormatted:\n {\n fractional:"EVS",\n decimal:2,\n american:"+100"\n } \n }\n ]\n }\n ]\n }\n ]\n}\n',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(BetHistoryResponseSchema)),
          },
        },
        description: 'Success',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Retrieves the customer’s bet history.',
    tags: ['Bets'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        dateFrom: Schema.String.check(
          Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        dateTo: Schema.String.check(
          Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        ),
        fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        include: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        exclude: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        pageSize: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        sort: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('transDateTime,asc')),
        ),
        settled: Schema.optionalKey(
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
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
