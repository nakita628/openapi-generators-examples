import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, FolderFullSchema } from '../components'

export const sharedItemsFoldersHandler = new Hono().get(
  '/shared_items#folders',
  describeRoute({
    operationId: 'get_shared_items#folders',
    summary: 'Find folder for shared link',
    description:
      'Return the folder represented by a shared link.\n\nA shared folder can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared folder when only given a shared link.',
    responses: {
      '200': {
        description:
          'Returns a full folder resource if the shared link is valid and\nthe user has access to it.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(FolderFullSchema)) },
        },
      },
      '304': {
        description:
          'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the folder. This indicates that the folder\nhas not changed since it was last requested.',
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shared links (Folders)'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String), boxapi: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
