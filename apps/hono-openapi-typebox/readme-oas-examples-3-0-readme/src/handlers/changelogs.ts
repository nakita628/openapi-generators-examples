import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ChangelogSchema } from '../components'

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

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    describeRoute({
      operationId: 'getChangelogs',
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs.',
      tags: ['Changelog'],
      responses: {
        '200': {
          description: 'The list of changelogs.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changelogs',
    describeRoute({
      operationId: 'createChangelog',
      summary: 'Create changelog',
      description: 'Create a new changelog entry.',
      tags: ['Changelog'],
      responses: {
        '201': { description: 'The changelog was successfully created.' },
        '400': { description: 'There was a validation error during creation.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', toStandardSchemaV1(ChangelogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'getChangelog',
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog exists and has been returned.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'updateChangelog',
      summary: 'Update changelog',
      description: 'Update a changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog was successfully updated.' },
        '400': { description: 'There was a validation error during update.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator('json', toStandardSchemaV1(ChangelogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'deleteChangelog',
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '204': { description: 'The changelog was successfully updated.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
