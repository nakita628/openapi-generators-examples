import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetAnalystRatingsLight200ResponseSchema,
  GetAnalystRatingsUsEquities200ResponseSchema,
  RatingChangeEnumSchema,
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

export const analystRatingsHandler = new Hono()
  .get(
    '/analyst_ratings/light',
    describeRoute({
      description:
        'The analyst ratings snapshot endpoint provides a streamlined summary of ratings from analyst firms for both US and international markets. It delivers essential data on analyst recommendations, including buy, hold, and sell ratings, allowing users to quickly assess the general sentiment of analysts towards a particular stock.',
      operationId: 'GetAnalystRatingsLight',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAnalystRatingsLight200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Analyst ratings snapshot',
      tags: ['analysis'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String()),
          figi: Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          exchange: Type.Optional(Type.String()),
          mic_code: Type.Optional(Type.String()),
          rating_change: Type.Optional(RatingChangeEnumSchema),
          outputsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          country: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyst_ratings/us_equities',
    describeRoute({
      description:
        'The analyst ratings US equities endpoint provides detailed information on analyst ratings for U.S. stocks. It returns data on the latest ratings issued by various analyst firms, including the rating itself, the firm issuing the rating, and any changes in the rating. This endpoint is useful for users tracking analyst opinions on U.S. equities, allowing them to see how professional analysts view the potential performance of specific stocks.',
      operationId: 'GetAnalystRatingsUsEquities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAnalystRatingsUsEquities200ResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '414': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Analyst ratings US equities',
      tags: ['analysis'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String()),
          figi: Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          exchange: Type.Optional(Type.String()),
          mic_code: Type.Optional(Type.String()),
          rating_change: Type.Optional(RatingChangeEnumSchema),
          outputsize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
