import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AboutSchema } from '../components'

export const aboutHandler = new Hono().get(
  '/about',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(AboutSchema) },
          'application/x-yaml': { schema: resolver(AboutSchema) },
          'application/xml': { schema: resolver(AboutSchema) },
        },
        description:
          '**The metadata about this API&#58; version number, release date and available languages.**\n',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**                \n' },
    },
    summary:
      'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
  }),
  validator('query', z.object({ outputFormat: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
