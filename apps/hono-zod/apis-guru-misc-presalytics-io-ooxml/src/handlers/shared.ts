import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharedHandler = new Hono()
  .get(
    '/Shared/ColorTransformationAttributes/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTransformations/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/ColorTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/ColorTypes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/DashTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/DashTypes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/DashTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/EffectAttributes/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/EffectTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/EffectTypes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/Effects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/FillMap/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/FillTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/FillTypes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/GradientFills/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/GradientStops/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/ImageFills/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/LineEndSizes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/LineEndSizes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndSizes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/LineEndTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Shared/LineEndTypes/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndTypes/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Shared/Lines/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/Paragraph/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/SolidFills/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/Text/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/Shared/TextContainer/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
