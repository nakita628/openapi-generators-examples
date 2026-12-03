import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sharedHandler = new Hono()
  .get(
    '/Shared/ColorTransformationAttributes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTransformations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/ColorTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/ColorTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/DashTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/DashTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/DashTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectAttributes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/EffectTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/EffectTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Effects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillMap/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/FillTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/FillTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/GradientFills/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/GradientStops/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ImageFills/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/LineEndSizes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/LineEndSizes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndSizes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/LineEndTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/LineEndTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Lines/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Paragraph/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/SolidFills/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Text/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/TextContainer/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
