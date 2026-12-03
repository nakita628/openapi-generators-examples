import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssetResponseDtoSchema } from '../components'

export const viewHandler = new Hono()
  .get(
    '/view/folder',
    describeRoute({
      description: 'Retrieve assets that are children of a specific folder.',
      operationId: 'getAssetsByOriginalPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssetResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve assets by original path',
      tags: ['Views'],
    }),
    validator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view/folder/unique-paths',
    describeRoute({
      description: 'Retrieve a list of unique folder paths from asset original paths.',
      operationId: 'getUniqueOriginalPaths',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve unique paths',
      tags: ['Views'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
