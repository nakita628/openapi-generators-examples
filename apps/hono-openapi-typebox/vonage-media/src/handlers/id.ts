import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MediaSchema } from '../components'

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

export const idHandler = new Hono()
  .delete(
    '/:id',
    describeRoute({
      description: 'Delete a previously created media item by ID.',
      operationId: 'delete-a-media-item',
      responses: { '204': { description: 'Successfully deleted' } },
      summary: 'Delete a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/info',
    describeRoute({
      description: 'Retrieve information about a single media item',
      operationId: 'retrieve-a-media-item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MediaSchema)) } },
          description: 'Successfully retrieved',
        },
      },
      summary: 'Retrieve a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/info',
    describeRoute({
      description: 'Update a previously created media item by ID.',
      operationId: 'update-a-media-item',
      responses: { '204': { description: 'Successfully updated' } },
      summary: 'Update a media item',
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'A description of the media file.',
              examples: ['This is a very important recording. Do not delete.'],
            }),
          ),
          max_downloads_allowed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_primary: Type.Optional(
            Type.String({
              description: 'A string containing metadata about the media file.',
              examples: ['foo,bar'],
            }),
          ),
          metadata_secondary: Type.Optional(
            Type.String({
              description: 'A string containing further metadata about the media file.',
              examples: ['123'],
            }),
          ),
          mime_type: Type.Optional(
            Type.String({
              description: 'The MIME type of the media file.',
              examples: ['audio/vnd.wave'],
            }),
          ),
          public: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              description: 'A string containing a title for the media file.',
              examples: ['Very important recording'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
