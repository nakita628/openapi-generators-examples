import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  LocateSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error405Response,
  Error413Response,
  Error414Response,
  Error415Response,
  Error500Response,
  Error503Response,
  SuccessLocateResponse,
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

export const locateHandler = new Hono().post(
  '/locate',
  describeRoute({
    description:
      'Request WGS-84 compliant geocoordinates for a location based on 2G/3G/4G cell and/or WLAN measurements.',
    operationId: 'postLocate',
    responses: {
      '200': SuccessLocateResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': {
        content: {
          'application/json': {
            example: {
              action: 'Try with new measurements',
              cause: 'Position cannot be found for given measurements',
              code: 'E606404',
              correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
              status: 404,
              title: 'Position not found',
            },
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
          },
        },
        description:
          'The values provided in the request cannot produce any content for the response. The location of the WLANs and cells in the request is unknown or the locations of the radio measurements are so widely scattered that the location cannot be determined. Make sure that the network measurements are correct and consistent. Try allowing fallbacks `area` or `any` for cell positioning and `singleWifi` for WLAN positioning.\n',
        headers: {
          'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
          'X-Request-ID': { $ref: '#/components/headers/RequestID' },
        },
      },
      '405': Error405Response,
      '413': Error413Response,
      '414': Error414Response,
      '415': Error415Response,
      '500': Error500Response,
      '503': Error503Response,
    },
    summary: 'Location query',
    tags: ['Location'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        confidence: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '68' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 50,
                () => 'must be >= 50',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fallback: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('any'), Type.Literal('area'), Type.Literal('singleWifi')]),
          ),
        ),
        desired: Type.Optional(Type.Array(Type.Literal('altitude'))),
        required: Type.Optional(Type.Array(Type.Literal('altitude'))),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-encoding': Type.Optional(Type.Literal('gzip')),
        'x-request-id': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(LocateSchema)),
  (c) => { throw new Error('Not implemented') },
)
