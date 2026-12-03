import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CatalogItemClassSchema, SupportedStorageEnumSchema, FamilySchema } from '../components'

export const catalogHandler = new Hono()
  .get(
    '/catalog/item/:CatalogItemId',
    tbValidator(
      'param',
      Type.Object({
        CatalogItemId: Type.String({ pattern: 'OR-[A-Z0-9]{7}', minLength: 1, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/items',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({
            pattern: '^(\\d+)##(\\S+)$',
            minLength: 1,
            maxLength: 2048,
            description: 'The pagination token.',
          }),
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ItemClassFilter: Type.Optional(Type.Array(CatalogItemClassSchema)),
        SupportedStorageFilter: Type.Optional(Type.Array(SupportedStorageEnumSchema)),
        EC2FamilyFilter: Type.Optional(Type.Array(FamilySchema)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
