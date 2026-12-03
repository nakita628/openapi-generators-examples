import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DistincResponseSchemaSchema,
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queryHandler = new Hono()
  .get(
    '/query/',
    describeRoute({
      description:
        'Get a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Number({ description: 'The total record count on the backend' }),
                    ),
                    description_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The description for the column name. Will be translated by babel',
                            examples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Type.Optional(
                      Type.Array(Type.String(), {
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The label for the column name. Will be translated by babel',
                            examples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Type.Optional(
                      Type.Array(Type.String(), { description: 'A list of columns' }),
                    ),
                    list_title: Type.Optional(
                      Type.String({
                        description: 'A title to render. Will be translated by babel',
                        examples: ['List Items'],
                      }),
                    ),
                    order_columns: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Type.Optional(
                      Type.Array(QueryRestApiGetListSchema, {
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/:pk',
    describeRoute({
      description: 'Get query detail information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The description for the column name. Will be translated by babel',
                            examples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Type.Optional(Type.String({ description: 'The item id' })),
                    label_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The label for the column name. Will be translated by babel',
                            examples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Type.Optional(QueryRestApiGetSchema),
                    show_columns: Type.Optional(
                      Type.Array(Type.String(), { description: 'A list of columns' }),
                    ),
                    show_title: Type.Optional(
                      Type.String({
                        description: 'A title to render. Will be translated by babel',
                        examples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
