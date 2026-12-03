import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnomalySchema, HeightSchema } from '../components'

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

export const egm2008Handler = new Hono()
  .get(
    '/egm2008/geoid_height',
    describeRoute({
      description: 'for a given latitude / longitude. \n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_height',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { height: { units: 'm', value: 45.88107058892659 } },
              schema: resolver(toStandardSchemaV1(HeightSchema)),
            },
          },
          description: 'Successful geoid height calculation',
        },
      },
      summary: 'Calculate the geoid height\n',
      tags: ['egm2008'],
    }),
    validator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/egm2008/gravity_anomaly',
    describeRoute({
      description: 'for a given latitude / longitude.\n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_anomaly',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                eta: { units: 'arcsec', value: -0.9413662219916251 },
                gravity_anomaly: { units: 'mGal', value: 27.954737031742376 },
                xi: { units: 'arcsec', value: 1.371151956763653 },
              },
              schema: resolver(toStandardSchemaV1(AnomalySchema)),
            },
          },
          description: 'Successful anomaly calculation',
        },
      },
      summary: 'Calculate gravity anomaly values\n',
      tags: ['egm2008'],
    }),
    validator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
