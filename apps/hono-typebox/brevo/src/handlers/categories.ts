import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        ids: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        modifiedSince: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        isDeleted: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    tbValidator(
      'json',
      Type.Object({
        deletedAt: Type.Optional(
          Type.String({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          }),
        ),
        id: Type.String({
          description: 'Unique Category ID as saved in the shop\n',
          examples: ['CAT123'],
        }),
        isDeleted: Type.Optional(
          Type.Boolean({
            description: "category deleted from the shop's database",
            examples: [true],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            examples: ['Electronics'],
          }),
        ),
        updateEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            examples: [false],
            default: false,
          }),
        ),
        url: Type.Optional(
          Type.String({
            description: 'URL to the category',
            examples: ['http://mydomain.com/category/electronics'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    tbValidator(
      'json',
      Type.Object({
        categories: Type.Array(
          Type.Object({
            deletedAt: Type.Optional(
              Type.String({
                description:
                  "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                examples: ['2017-05-12T12:30:00Z'],
              }),
            ),
            id: Type.String({
              description: 'Unique Category ID as saved in the shop\n',
              examples: ['CAT123'],
            }),
            isDeleted: Type.Optional(
              Type.Boolean({
                description: "category deleted from the shop's database",
                examples: [true],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description:
                  '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                examples: ['Electronics'],
              }),
            ),
            url: Type.Optional(
              Type.String({
                description: 'URL to the category',
                examples: ['http://mydomain.com/category/electronics'],
              }),
            ),
          }),
          { description: 'array of categories objects' },
        ),
        updateEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
