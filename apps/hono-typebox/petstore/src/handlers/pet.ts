import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PetSchema } from '../components'

export const petHandler = new Hono()
  .put(
    '/pet',
    tbValidator('json', PetSchema),
    tbValidator(
      'form',
      Type.Object({
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['10'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        name: Type.String({ examples: ['doggie'] }),
        category: Type.Optional(
          Type.Object({
            id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) >= -9223372036854775808n,
                    () => 'must be >= -9223372036854775808',
                  ),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
              )
                .Decode((value) => BigInt(value))
                .Encode((value) => String(value)),
            ),
            name: Type.Optional(Type.String({ examples: ['Dogs'] })),
          }),
        ),
        photoUrls: Type.Array(Type.String()),
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?\\d+$' }),
                      (value) => BigInt(value) >= -9223372036854775808n,
                      () => 'must be >= -9223372036854775808',
                    ),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                )
                  .Decode((value) => BigInt(value))
                  .Encode((value) => String(value)),
              ),
              name: Type.Optional(Type.String()),
            }),
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description: 'pet status in the store',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet',
    tbValidator('json', PetSchema),
    tbValidator(
      'form',
      Type.Object({
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['10'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        name: Type.String({ examples: ['doggie'] }),
        category: Type.Optional(
          Type.Object({
            id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) >= -9223372036854775808n,
                    () => 'must be >= -9223372036854775808',
                  ),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
              )
                .Decode((value) => BigInt(value))
                .Encode((value) => String(value)),
            ),
            name: Type.Optional(Type.String({ examples: ['Dogs'] })),
          }),
        ),
        photoUrls: Type.Array(Type.String()),
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?\\d+$' }),
                      (value) => BigInt(value) >= -9223372036854775808n,
                      () => 'must be >= -9223372036854775808',
                    ),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                )
                  .Decode((value) => BigInt(value))
                  .Encode((value) => String(value)),
              ),
              name: Type.Optional(Type.String()),
            }),
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description: 'pet status in the store',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByStatus',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            default: 'available',
          }),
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
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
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
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String()), status: Type.Optional(Type.String()) }),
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
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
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
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ additionalMetadata: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
