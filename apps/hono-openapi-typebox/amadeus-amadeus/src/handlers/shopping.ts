import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetFlightOffersQuerySchema,
  _500Response,
  _400SearchResponse,
  GETAirOffersReplyResponse,
  ReturnAirOffersResponse,
} from '../components'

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

export const shoppingHandler = new Hono()
  .get(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'getFlightOffers',
      responses: {
        '200': GETAirOffersReplyResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on searching criteria.',
      tags: ['Shopping'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          originLocationCode: Type.String({ pattern: '[A-Z]{3}' }),
          destinationLocationCode: Type.String({ pattern: '[A-Z]{3}' }),
          departureDate: Type.String({ format: 'date' }),
          returnDate: Type.Optional(Type.String({ format: 'date' })),
          adults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 9,
                () => 'must be <= 9',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          children: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9,
                () => 'must be <= 9',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          infants: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9,
                () => 'must be <= 9',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          travelClass: Type.Optional(
            Type.Union([
              Type.Literal('ECONOMY'),
              Type.Literal('PREMIUM_ECONOMY'),
              Type.Literal('BUSINESS'),
              Type.Literal('FIRST'),
            ]),
          ),
          includedAirlineCodes: Type.Optional(Type.String({ pattern: '[0-9A-Z]{2}' })),
          excludedAirlineCodes: Type.Optional(Type.String({ pattern: '[0-9A-Z]{2}' })),
          nonStop: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          currencyCode: Type.Optional(Type.String({ pattern: '[A-Z]{3}' })),
          maxPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'searchFlightOffers',
      responses: {
        '200': ReturnAirOffersResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on posted searching criteria.',
      tags: ['Shopping'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-http-method-override': Type.Optional(Type.String({ default: 'GET' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(GetFlightOffersQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
