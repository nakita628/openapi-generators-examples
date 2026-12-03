import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SpaceOneMenusResponse } from '../components'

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

export const menusHandler = new Hono()
  .get(
    '/menus',
    describeRoute({
      description: 'Returns predefined entries',
      responses: { '200': SpaceOneMenusResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/menus/:menuId/documents',
    describeRoute({
      description: 'add a document to the target menuId',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Report: Type.Optional(Type.Object({}, { examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Report of upload',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot', 'box', 'hub'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ menuId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
          }),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.String(),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
