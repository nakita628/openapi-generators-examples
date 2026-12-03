import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const relationsHandler = new Hono()
  .get('/relations', (c) => { throw new Error('Not implemented') })
  .post(
    '/relations',
    tbValidator(
      'json',
      Type.Object({
        collection_many: Type.Optional(
          Type.String({
            description: 'Collection that has the field that holds the foreign key.',
            examples: ['articles'],
          }),
        ),
        collection_one: Type.Optional(
          Type.String({
            description: 'Collection on the _one_ side of the relationship.',
            examples: ['authors'],
          }),
        ),
        field_many: Type.Optional(
          Type.String({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
            examples: ['author'],
          }),
        ),
        field_one: Type.Optional(
          Type.String({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          }),
        ),
        junction_field: Type.Optional(
          Type.String({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .delete(
    '/relations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .patch(
    '/relations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
      'json',
      Type.Object({
        collection_many: Type.Optional(
          Type.String({ description: 'Collection that has the field that holds the foreign key.' }),
        ),
        collection_one: Type.Optional(
          Type.String({ description: 'Collection on the _one_ side of the relationship.' }),
        ),
        field_many: Type.Optional(
          Type.String({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
          }),
        ),
        field_one: Type.Optional(
          Type.String({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          }),
        ),
        junction_field: Type.Optional(
          Type.String({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
