import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  DuplicateResolveDtoSchema,
  DuplicateResponseDtoSchema,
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

export const duplicatesHandler = new Hono()
  .get(
    '/duplicates',
    describeRoute({
      description: 'Retrieve a list of duplicate assets available to the authenticated user.',
      operationId: 'getAssetDuplicates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DuplicateResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve duplicates',
      tags: ['Duplicates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/duplicates',
    describeRoute({
      description: 'Delete multiple duplicate assets specified by their IDs.',
      operationId: 'deleteDuplicates',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete duplicates',
      tags: ['Duplicates'],
    }),
    validator('json', toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/duplicates/resolve',
    describeRoute({
      description:
        'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
      operationId: 'resolveDuplicates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BulkIdResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Resolve duplicate groups',
      tags: ['Duplicates'],
    }),
    validator('json', toStandardSchemaV1(DuplicateResolveDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/duplicates/:id',
    describeRoute({
      description:
        'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
      operationId: 'deleteDuplicate',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Dismiss a duplicate group',
      tags: ['Duplicates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
