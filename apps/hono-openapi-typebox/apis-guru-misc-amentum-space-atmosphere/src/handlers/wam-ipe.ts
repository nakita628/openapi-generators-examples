import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const wamIpeHandler = new Hono().get(
  '/wam-ipe',
  describeRoute({
    description:
      'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
    operationId: 'app.api_wfs.endpoints.WFS.get_values',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    N2_density: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Molecular nitrogen density in (/m3).\n' },
                      ),
                    ),
                    O2_density: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Moleculary oxygen density in (/m3).\n' },
                      ),
                    ),
                    O_density: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Oxygen atomic density in (/m3).\n' },
                      ),
                    ),
                    eastward_wind_neutral: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Easterly component of neutral wind velocity in (m/s).\n' },
                      ),
                    ),
                    northward_wind_neutral: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Northerly component of neutral wind velocity in (m/s).\n' },
                      ),
                    ),
                    point: Type.Optional(
                      Type.Object(
                        {
                          altitude: Type.Optional(Type.Number()),
                          latitude: Type.Optional(Type.Number()),
                          longitude: Type.Optional(Type.Number()),
                        },
                        { description: 'The given point in the request.' },
                      ),
                    ),
                    temp_neutral: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Temperature of the atmosphere in (K).\n' },
                      ),
                    ),
                    total_mass_density: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Total mass density (kg/m3).\n' },
                      ),
                    ),
                    upward_wind_neutral: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Upward component of neutral wind velocity in (m/s).\n' },
                      ),
                    ),
                  },
                  {
                    examples: [
                      {
                        N2_density: { units: '/m3', value: 1.8508440362185578e25 },
                        O2_density: { units: '/m3', value: 5.005040353829904e24 },
                        O_density: { units: '/m3', value: 4279507561218048 },
                        eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
                        northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
                        point: { altitude: 327.6, latitude: 30, longitude: 348 },
                        temp_neutral: { units: 'K', value: 296.2078 },
                        total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
                        upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
                      },
                    ],
                  },
                ),
              ),
            ),
          },
        },
        description: 'Successful wam-ipe calculation',
      },
    },
    summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
    tags: ['wam-ipe'],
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
        altitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        year: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        month: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        day: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        hour: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        minute: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
