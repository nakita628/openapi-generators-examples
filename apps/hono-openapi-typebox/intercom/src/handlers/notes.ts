import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeletedNoteObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  NoteSchema,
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

export const notesHandler = new Hono()
  .get(
    '/notes/:note_id',
    describeRoute({
      summary: 'Retrieve a note',
      tags: ['Notes'],
      operationId: 'retrieveNote',
      description: 'You can fetch the details of a single note.',
      responses: {
        '200': {
          description: 'Note found',
          content: {
            'application/json': {
              examples: {
                'Note found': {
                  value: {
                    type: 'note',
                    id: '34',
                    created_at: 1733846617,
                    contact: { type: 'contact', id: '6762f2591bb69f9f2193bc1f' },
                    author: {
                      type: 'admin',
                      id: '991267864',
                      name: 'Ciaran346 Lee',
                      email: 'admin346@email.com',
                      away_mode_enabled: false,
                      away_mode_reassign: false,
                    },
                    body: '<p>This is a note.</p>',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NoteSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '81384687-5818-4df9-b421-fba77edd6c17',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Note not found',
          content: {
            'application/json': {
              examples: {
                'Note not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'bc300b1a-492a-405f-924e-a5881cb72e3a',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ note_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notes/:note_id',
    describeRoute({
      summary: 'Delete a note',
      tags: ['Notes'],
      operationId: 'deleteNote',
      description:
        'You can delete a single contact or company note. Notes of other kinds cannot be deleted through the API.\n\nRequires the `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '34', type: 'note', deleted: true } } },
              schema: resolver(toStandardSchemaV1(DeletedNoteObjectSchema)),
            },
          },
        },
        '400': {
          description: 'Resource not available',
          content: {
            'application/json': {
              examples: {
                'Resource not available': {
                  value: {
                    type: 'error.list',
                    request_id: '9a2d6e4b-7c1f-4a83-b6d0-2f8e5c1a9b37',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e3f0a9c1-2b4d-4e6a-8c7f-1d5b9a3e6f02',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'b24e8f37-0a91-4d5c-9e76-38c1b0da5f62',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Note not found',
          content: {
            'application/json': {
              examples: {
                'Note not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5c1ca6c7-6f5e-4d4b-9f52-3a2e1c9d7b64',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ note_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
