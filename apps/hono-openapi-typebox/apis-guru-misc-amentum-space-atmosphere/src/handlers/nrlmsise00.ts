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

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api.endpoints.NRLMSISE00.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              Ar_density: { units: '/m3', value: 345221344 },
              H_density: { units: '/m3', value: 846266302464 },
              He_density: { units: '/m3', value: 14137357762560 },
              N2_density: { units: '/m3', value: 7370196910080 },
              N_density: { units: '/m3', value: 424038367232 },
              O2_density: { units: '/m3', value: 285386670080 },
              O_density: { units: '/m3', value: 160525593870336 },
              anomalous_O_density: { units: '/m3', value: 2940371.25 },
              ap: { value: 3 },
              at_alt_temp: { units: 'K', value: 590.3972778320312 },
              exospheric_temp: { units: 'K', value: 590.4319458007812 },
              f107: { units: 'sfu', value: 70 },
              f107a: { units: 'sfu', value: 69.35802469135803 },
              total_mass_density: { units: 'kg/m3', value: 4.7264410267533474e-12 },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Ar_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  H_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  He_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  N2_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  N_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  O2_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  O_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  anomalous_O_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  ap: Type.Optional(Type.Object({ value: Type.Optional(Type.Number()) })),
                  at_alt_temp: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  exospheric_temp: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  f107: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  f107a: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                  total_mass_density: Type.Optional(
                    Type.Object({
                      units: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successful atmospheric density calculation',
      },
    },
    summary: 'Compute atmospheric composition, density, and temperatures\n',
    tags: ['nrlmsise00'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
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
        altitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        geodetic_latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        geodetic_longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        utc: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        f107a: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        f107: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ap: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
