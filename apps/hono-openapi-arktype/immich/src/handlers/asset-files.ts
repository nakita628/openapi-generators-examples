import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssetFileResponseDtoSchema, AssetFileTypeSchema } from '../components'

export const assetFilesHandler = new Hono()
  .get(
    '/asset-files',
    describeRoute({
      description: 'Returns all matching asset files.',
      operationId: 'searchAssetFiles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssetFileResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search asset files',
      tags: ['Asset files'],
    }),
    validator(
      'query',
      type({
        assetId: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'isEdited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isProgressive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isTransparent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': AssetFileTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asset-files/:id',
    describeRoute({
      description: 'Returns metadata about a specific asset file.',
      operationId: 'getAssetFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetFileResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve an asset file',
      tags: ['Asset files'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asset-files/:id',
    describeRoute({
      description: 'Delete a file and remove it from the database.',
      operationId: 'deleteAssetFile',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete an asset file',
      tags: ['Asset files'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asset-files/:id/download',
    describeRoute({
      description: 'Serve the contents of a specific asset file.',
      operationId: 'downloadAssetFile',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download an asset file',
      tags: ['Asset files'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
