import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401Response } from '../components'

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

export const menuHandler = new Hono().get(
  '/menu/',
  describeRoute({
    description:
      'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Array(
                      Type.Object({
                        childs: Type.Optional(Type.Array(Type.Object({}))),
                        icon: Type.Optional(
                          Type.String({ description: 'Icon name to show for this menu item' }),
                        ),
                        label: Type.Optional(
                          Type.String({ description: 'Pretty name for the menu item' }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'The internal menu item name, maps to permission_name',
                          }),
                        ),
                        url: Type.Optional(
                          Type.String({ description: 'The URL for the menu item' }),
                        ),
                      }),
                      { description: 'Menu items in a forest like data structure' },
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Get menu data',
      },
      '401': _401Response,
    },
    security: [{ jwt: [] }],
    tags: ['Menu'],
  }),
  (c) => { throw new Error('Not implemented') },
)
