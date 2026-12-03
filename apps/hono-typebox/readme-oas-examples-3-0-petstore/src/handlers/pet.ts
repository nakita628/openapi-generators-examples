import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PetSchema } from '../components'

export const petHandler = new Hono()
  .put('/pet', tbValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .post('/pet', tbValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pet/findByStatus',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Array(
          Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              default: 'available',
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByTags',
    tbValidator('query', Type.Object({ tags: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/:petId',
    tbValidator(
      'param',
      Type.Object({
        petId: Codec(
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
  .post(
    '/pet/:petId',
    tbValidator(
      'param',
      Type.Object({
        petId: Codec(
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
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Updated name of the pet' })),
        status: Type.Optional(Type.String({ description: 'Updated status of the pet' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pet/:petId',
    tbValidator(
      'param',
      Type.Object({
        petId: Codec(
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
    tbValidator('header', Type.Object({ api_key: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId/uploadImage',
    tbValidator(
      'param',
      Type.Object({
        petId: Codec(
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
    tbValidator(
      'form',
      Type.Object({
        additionalMetadata: Type.Optional(
          Type.String({ description: 'Additional data to pass to server' }),
        ),
        file: Type.Optional(Type.String({ description: 'file to upload' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
