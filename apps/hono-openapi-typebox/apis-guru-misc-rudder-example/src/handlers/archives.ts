import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    describeRoute({
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      operationId: 'export',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A zip archive with the queried content.',
        },
      },
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      tags: ['Archives'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rules: Type.Optional(Type.Array(Type.Any())),
          directives: Type.Optional(Type.Array(Type.Any())),
          techniques: Type.Optional(Type.Array(Type.Any())),
          groups: Type.Optional(Type.Array(Type.Any())),
          include: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all (default)'),
                Type.Literal('none'),
                Type.Literal('directives'),
                Type.Literal('techniques'),
                Type.Literal('groups'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/import',
    describeRoute({
      description:
        'Import a ZIP archive of techniques, directives, groups and rules in a saved in a normalized format into Rudder',
      operationId: 'import',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('import', { description: 'The id of the action' }),
                    data: Type.Object(
                      { archiveImported: Type.Optional(Type.Boolean()) },
                      { description: 'Details about archive import process' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Archive imported',
        },
      },
      summary: 'Import a ZIP archive of policies into Rudder',
      tags: ['Archives'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          archive: Type.Optional(
            Type.String({
              description:
                'The ZIP archive file containing policies in a conventional layout and serialization format',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
