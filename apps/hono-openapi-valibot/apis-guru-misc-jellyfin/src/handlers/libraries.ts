import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        libraryContentType: v.pipe(v.nullable(v.string()), v.description('Library content type.')),
        isNewLibrary: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether this is a new library.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
