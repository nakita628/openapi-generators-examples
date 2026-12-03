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

export const magneticFieldHandler = new Hono().get(
  '/magnetic_field',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api_wmm.endpoints.WMM.magnetic_field',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    declination: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        {
                          description:
                            'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
                        },
                      ),
                    ),
                    grid_variation: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        {
                          description:
                            'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
                        },
                      ),
                    ),
                    inclination: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        {
                          description:
                            "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
                        },
                      ),
                    ),
                    total_intensity: Type.Optional(
                      Type.Object(
                        {
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        },
                        { description: 'Total magnetic field intensity in nano Teslas.\n' },
                      ),
                    ),
                  },
                  {
                    examples: [
                      {
                        declination: { units: 'Deg', value: 34.144142150878906 },
                        grid_variation: { units: -65.8558578491211, value: 'Deg' },
                        inclination: { units: 'Deg', value: 87.98262786865234 },
                        total_intensity: { units: 'nT', value: 58421.87109375 },
                      },
                    ],
                  },
                ),
              ),
            ),
          },
        },
        description: 'Successful magnetic field intensity calculation',
      },
    },
    summary:
      'Calculate magnetic declination, inclination, total field intensity, and grid variation\n',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        altitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
        year: Codec(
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
