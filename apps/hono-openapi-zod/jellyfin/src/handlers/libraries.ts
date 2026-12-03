import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  describeRoute({
    tags: ['Library'],
    summary: 'Gets the library options info.',
    operationId: 'GetLibraryOptionsInfo',
    responses: {
      '200': {
        description: 'Library options info returned.',
        content: {
          'application/json': { schema: resolver(LibraryOptionsResultDtoSchema) },
          'application/json; profile="CamelCase"': {
            schema: resolver(LibraryOptionsResultDtoSchema),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(LibraryOptionsResultDtoSchema),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
  }),
  validator(
    'query',
    z.object({
      libraryContentType: CollectionTypeSchema.exactOptional(),
      isNewLibrary: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
