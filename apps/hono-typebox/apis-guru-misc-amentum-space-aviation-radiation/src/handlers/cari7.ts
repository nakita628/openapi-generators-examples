import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const cari7Handler = new Hono()
  .get(
    '/cari7/ambient_dose',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cari7/effective_dose',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
