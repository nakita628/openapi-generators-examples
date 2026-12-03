import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PointGeoJsonSchema, PointJsonLdSchema, ErrorResponse } from '../components'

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

export const pointsHandler = new Hono()
  .get(
    '/points/:latitude,:longitude',
    describeRoute({
      description: 'Returns metadata about a given latitude/longitude point',
      operationId: 'point',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(toStandardSchemaV1(PointGeoJsonSchema)) },
            'application/ld+json': { schema: resolver(toStandardSchemaV1(PointJsonLdSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -90,
                  () => 'must be >= -90',
                ),
                (value) => Number(value) <= 90,
                () => 'must be <= 90',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -180,
                  () => 'must be >= -180',
                ),
                (value) => Number(value) <= 180,
                () => 'must be <= 180',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/radio',
    describeRoute({
      description: 'Returns NOAA Weather Radio broadcast script for a latitude/longitude point',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'point_radio',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ssml+xml': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -90,
                  () => 'must be >= -90',
                ),
                (value) => Number(value) <= 90,
                () => 'must be <= 90',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -180,
                  () => 'must be >= -180',
                ),
                (value) => Number(value) <= 180,
                () => 'must be <= 180',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/stations',
    describeRoute({
      description: 'Returns a list of observation stations for a given point',
      operationId: 'point_stations',
      responses: {
        '301': { description: 'redirect to gridpoint stations' },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -90,
                  () => 'must be >= -90',
                ),
                (value) => Number(value) <= 90,
                () => 'must be <= 90',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -180,
                  () => 'must be >= -180',
                ),
                (value) => Number(value) <= 180,
                () => 'must be <= 180',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.0001) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.0001),
                      Math.abs(remainder + 0.0001),
                    ) < 1e-10)(number % 0.0001))(Number(value)),
              () => 'must be multiple of 0.0001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
