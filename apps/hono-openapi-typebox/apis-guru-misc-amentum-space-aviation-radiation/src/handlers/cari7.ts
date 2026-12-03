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

export const cari7Handler = new Hono()
  .get(
    '/cari7/ambient_dose',
    describeRoute({
      description:
        'The ambient dose equivalent, H*(10), is an operational quantity that simulates the  human body by measuring the dose equivalent at a depth of 10 mm within a tissue  equivalent sphere of 300 mm diameter. It is a measurable quantity that is  used to calibrate area monitors (radiation detectors) for mixed radiation fields. \nUse this endpoint if you are comparing model predictions to measurements.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.ambient_dose',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'dose rate': Type.Optional(
                        Type.Object({
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        }),
                      ),
                    },
                    { examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.322303291477743 } }] },
                  ),
                ),
              ),
            },
          },
          description: 'Successful dose calculation',
        },
      },
      summary:
        'The ambient dose equivalent rate calculated for a single particle type, or accumulated over all particle types.\n',
      tags: ['cari7'],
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
          utc: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          particle: Type.Union(
            [
              Type.Literal('total'),
              Type.Literal('neutron'),
              Type.Literal('photon'),
              Type.Literal('e-'),
              Type.Literal('e+'),
              Type.Literal('mu-'),
              Type.Literal('mu+'),
              Type.Literal('proton'),
              Type.Literal('pi-'),
              Type.Literal('pi+'),
              Type.Literal('deuteron'),
              Type.Literal('triton'),
              Type.Literal('helion'),
              Type.Literal('alpha'),
              Type.Literal('Li'),
              Type.Literal('Be'),
              Type.Literal('B'),
              Type.Literal('C'),
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('F'),
              Type.Literal('Ne'),
              Type.Literal('Na'),
              Type.Literal('Mg'),
              Type.Literal('Al'),
              Type.Literal('Si'),
              Type.Literal('P'),
              Type.Literal('S'),
              Type.Literal('Cl'),
              Type.Literal('Ar'),
              Type.Literal('K'),
              Type.Literal('Ca'),
              Type.Literal('Sc'),
              Type.Literal('Ti'),
              Type.Literal('V'),
              Type.Literal('Cr'),
              Type.Literal('Mn'),
              Type.Literal('Fe'),
            ],
            { examples: ['total'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cari7/effective_dose',
    describeRoute({
      description:
        'Effective Dose is a radiation protection quantity defined by the International Commission on\n Radiological Protection (ICRP) and represents the stochastic health\n risk to the human body at low levels of radiation.\nIt accounts for the different sensitivities of organs to ionising radiation, as well as the different effectiveness of various types of radiation.\nUse this endpoint if you need to estimate radiation exposures of personnel.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.effective_dose',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'dose rate': Type.Optional(
                        Type.Object({
                          units: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        }),
                      ),
                    },
                    { examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.1532952875056712 } }] },
                  ),
                ),
              ),
            },
          },
          description: 'Successful dose calculation',
        },
      },
      summary:
        'The effective dose rate calculated for a single particle type, or accumulated over all particle types.\n',
      tags: ['cari7'],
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
          utc: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          particle: Type.Union(
            [
              Type.Literal('total'),
              Type.Literal('neutron'),
              Type.Literal('photon'),
              Type.Literal('e-'),
              Type.Literal('e+'),
              Type.Literal('mu-'),
              Type.Literal('mu+'),
              Type.Literal('proton'),
              Type.Literal('pi-'),
              Type.Literal('pi+'),
              Type.Literal('deuteron'),
              Type.Literal('triton'),
              Type.Literal('helion'),
              Type.Literal('alpha'),
              Type.Literal('Li'),
              Type.Literal('Be'),
              Type.Literal('B'),
              Type.Literal('C'),
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('F'),
              Type.Literal('Ne'),
              Type.Literal('Na'),
              Type.Literal('Mg'),
              Type.Literal('Al'),
              Type.Literal('Si'),
              Type.Literal('P'),
              Type.Literal('S'),
              Type.Literal('Cl'),
              Type.Literal('Ar'),
              Type.Literal('K'),
              Type.Literal('Ca'),
              Type.Literal('Sc'),
              Type.Literal('Ti'),
              Type.Literal('V'),
              Type.Literal('Cr'),
              Type.Literal('Mn'),
              Type.Literal('Fe'),
            ],
            { examples: ['total'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
