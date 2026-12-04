import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/allergies',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/allergies',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/allergies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/allergies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/allergies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/amendments',
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/amendments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/amendments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/amendments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_profiles',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_templates',
    tbValidator(
      'query',
      Type.Object({
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        profile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointments',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        plan_type: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        plan_type: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/claim_billing_notes',
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_field: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/clinical_note_field_values',
    tbValidator(
      'query',
      Type.Object({
        clinical_note_field: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        clinical_note_field: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/clinical_note_field_values/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        clinical_note_field: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/clinical_note_field_values/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        clinical_note_field: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clinical_note_template: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        date_range: Type.Optional(Type.String({ description: '' })),
        date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comm_logs',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/comm_logs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comm_logs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent_forms/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent_forms/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/apply_to_appointment',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/unapply_from_appointment',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_appointment_fields',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_appointment_fields/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_appointment_fields/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_demographics',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_demographics/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_demographics/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment_date: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query_date_range: Type.Optional(Type.String({ description: '' })),
        appointment_date_range: Type.Optional(Type.String({ description: '' })),
        query_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        appointment_date: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query_date_range: Type.Optional(Type.String({ description: '' })),
        appointment_date_range: Type.Optional(Type.String({ description: '' })),
        query_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/eobs',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        code: Type.Optional(Type.String({ description: '' })),
        code_type: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        payer_id: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        code: Type.Optional(Type.String({ description: '' })),
        code_type: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        payer_id: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date_range: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        mu_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date_range: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        payer_type: Type.String({ description: '' }),
        term: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        payer_type: Type.String({ description: '' }),
        term: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String({ description: '' })),
        cvx_code: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inventory_vaccines',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        cvx_code: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ description: '' })),
        cvx_code: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_documents',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_orders',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_results',
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_tests',
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_tests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_tests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_tests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/line_items',
    tbValidator(
      'query',
      Type.Object({
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        posted_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/medications',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/medications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id/append_to_pharmacy_note',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messages',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responsible_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_since: Type.Optional(Type.String({ description: '' })),
        received_since: Type.Optional(Type.String({ description: '' })),
        owner: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/offices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/offices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/offices/:id/add_exam_room',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_communications',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_communications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_communications/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_flag_types',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_flag_types/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_flag_types/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_interventions',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_interventions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_interventions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_lab_results',
    tbValidator(
      'query',
      Type.Object({
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patient_lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_lab_results/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        ordering_doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_messages',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        office: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_payments',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_physical_exams',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_physical_exams/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_physical_exams/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_risk_assessments',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_risk_assessments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_risk_assessments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cvx_code: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_vaccine_records',
    tbValidator(
      'query',
      Type.Object({
        cvx_code: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        cvx_code: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_vaccine_records/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        cvx_code: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_vaccine_records/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        cvx_code: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients',
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/ccda',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/onpatient_access',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients/:id/onpatient_access',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id/onpatient_access',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/qrda1',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        preferred_language: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
        race: Type.Optional(Type.String({ description: '' })),
        chart_id: Type.Optional(Type.String({ description: '' })),
        email: Type.Optional(Type.String({ description: '' })),
        ethnicity: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients_summary',
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients_summary/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients_summary/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients_summary/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        first_name: Type.Optional(Type.String({ description: '' })),
        last_name: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gender: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        date_of_birth: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        parent_message: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        parent_message: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/problems',
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/problems/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/problems/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date_range: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        mu_date: Type.Optional(Type.String({ description: '' })),
        patient: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mu_date_range: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        service_date: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reminder_profiles',
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/reminder_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reminder_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/reminder_profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/sublabs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/sublabs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/sublabs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({
              description: 'A unique integer value identifying this lab vendor location.',
              pattern: '^-?(?:0|[1-9]\\d*)$',
            }),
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
  .put(
    '/api/sublabs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({
              description: 'A unique integer value identifying this lab vendor location.',
              pattern: '^-?(?:0|[1-9]\\d*)$',
            }),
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
  .delete(
    '/api/sublabs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({
              description: 'A unique integer value identifying this lab vendor location.',
              pattern: '^-?(?:0|[1-9]\\d*)$',
            }),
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
  .patch(
    '/api/sublabs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({
              description: 'A unique integer value identifying this lab vendor location.',
              pattern: '^-?(?:0|[1-9]\\d*)$',
            }),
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
    '/api/task_categories',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_categories',
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        task: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_notes',
    tbValidator(
      'query',
      Type.Object({
        task: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        task: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_notes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        task: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_notes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        task: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_statuses',
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_statuses/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String({ description: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_templates',
    tbValidator(
      'query',
      Type.Object({
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_date: Type.Optional(Type.String({ description: '' })),
        due_at_unknown: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        due_at_since: Type.Optional(Type.String({ description: '' })),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_range: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_date: Type.Optional(Type.String({ description: '' })),
        due_at_unknown: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        due_at_since: Type.Optional(Type.String({ description: '' })),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_range: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_date: Type.Optional(Type.String({ description: '' })),
        due_at_unknown: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        due_at_since: Type.Optional(Type.String({ description: '' })),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_range: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_date: Type.Optional(Type.String({ description: '' })),
        due_at_unknown: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        due_at_since: Type.Optional(Type.String({ description: '' })),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_range: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_date: Type.Optional(Type.String({ description: '' })),
        due_at_unknown: Type.Optional(Type.String({ description: '' })),
        since: Type.Optional(Type.String({ description: '' })),
        due_at_since: Type.Optional(Type.String({ description: '' })),
        assignee_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        assignee_group: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        due_at_range: Type.Optional(Type.String({ description: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        line_item: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted_date: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        line_item: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted_date: Type.Optional(Type.String({ description: '' })),
        appointment: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        since: Type.Optional(Type.String({ description: '' })),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'The pagination cursor value.' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: 'Number of results to return per page.',
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator(
      'query',
      Type.Object({
        doctor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ description: '', pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
