import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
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

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    describeRoute({
      deprecated: false,
      description: 'Fetch location GeoJSON',
      operationId: 'FetchGeometries',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(Describetheregionwithin5minutedriveTimeofageographicpointSchema),
              ),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            'Content-Length': { schema: { default: '16704', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:37:31 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
          },
        },
      },
      security: [],
      summary: 'Fetch Geometries',
      tags: ['Geometries API'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ 'location[]': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    describeRoute({
      deprecated: false,
      description:
        'For given latitude and longitude, find intersecting administrative regions. Region polygons are simplified for web mapping.',
      operationId: 'FetchAdministrativeRegionsusingLat/Lng',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(FetchAdministrativeRegionsusingLatLngSchema)),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:40:28 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
            'transfer-encoding': { schema: { default: 'chunked', type: 'string' } },
          },
        },
      },
      security: [],
      summary: 'Fetch Administrative Regions using Lat/Lng',
      tags: ['Geometries API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
