import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LibraryOptionsResultDtoSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  describeRoute({
    operationId: 'GetLibraryOptionsInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(LibraryOptionsResultDtoSchema) },
          'application/json; profile="CamelCase"': {
            schema: resolver(LibraryOptionsResultDtoSchema),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(LibraryOptionsResultDtoSchema),
          },
        },
        description: 'Library options info returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the library options info.',
    tags: ['Library'],
  }),
  validator(
    'query',
    type({
      'libraryContentType?': type('string | null').describe('Library content type.'),
      'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this is a new library.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
