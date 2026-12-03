import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The name of the archive.', examples: ['Some Archive'] }),
        description: Type.Optional(
          Type.String({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          }),
        ),
        storage_policy_id: Type.Optional(
          Type.String({
            description: 'The ID of the storage policy that the archive is assigned to.',
            examples: ['100001'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    tbValidator('param', Type.Object({ archive_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'The name of the archive.', examples: ['Some Archive'] }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    tbValidator('param', Type.Object({ archive_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
