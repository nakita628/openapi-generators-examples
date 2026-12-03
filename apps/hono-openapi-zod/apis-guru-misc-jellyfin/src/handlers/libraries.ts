import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      libraryContentType: z
        .string()
        .nullable()
        .meta({ description: 'Library content type.' })
        .exactOptional(),
      isNewLibrary: z
        .stringbool()
        .meta({ description: 'Whether this is a new library.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
