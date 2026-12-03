import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BetHistoryResponseSchema, ErrorsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(BetHistoryResponseSchema)),
          },
        },
        description: 'Success',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Retrieves the customer’s bet history.',
    tags: ['Bets'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        dateFrom: Type.String({
          pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
        }),
        dateTo: Type.String({
          pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
        }),
        fields: Type.Optional(Type.Array(Type.String())),
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'transDateTime,asc' })),
        settled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
        apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
        apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
