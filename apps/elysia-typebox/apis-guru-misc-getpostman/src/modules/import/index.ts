import { Elysia } from 'elysia'
import { ImportModel } from './model'

export const importModule = new Elysia()
  .post('/import/exported', () => { throw new Error('Not implemented') }, {
    response: {
      200: ImportModel.importExportedDataResponse200,
      400: ImportModel.importExportedDataResponse400,
    },
    detail: {
      tags: ['Import'],
      summary: 'Import exported data',
      description:
        'This endpoint allows you to import your exported Postman data.\nFor more information about how you can export your data, refer <a href="https://go.postman.co/me/export">Export your Postman data.</a>\n\nOn successful imports, the response will be an array with Each element contaning `id`, `name` and `uid` of entities created.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      operationId: 'importExportedData',
    },
  })
  .post('/import/openapi', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImportModel.importExternalApiSpecificationBody,
    response: {
      200: ImportModel.importExternalApiSpecificationResponse200,
      400: ImportModel.importExternalApiSpecificationResponse400,
    },
    detail: {
      tags: ['Import'],
      summary: 'Import external API specification',
      description:
        'This endpoint allows you to import external API specifications into Postman.\n\nCurrently, this endpoint only supports the <a href="https://github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.2.md">OpenAPI</a> specification, for which the `importType` will be `openapi`.\n\nOn a successful import, the response will be an array with each element contaning `id`, `name` and `uid` of entities created.\n\nSupported `type`s:\n\n- string\n- json\n- file\n\nThe `input` parameter should be defined based on the `type`.\n\n> To import a file, request body must be form-data with `type` param set to `file`.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
      operationId: 'importExternalApiSpecification',
    },
  })
