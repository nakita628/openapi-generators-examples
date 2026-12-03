import { Elysia, t } from 'elysia'
import { ObjectsModel } from './model'

export const objects = new Elysia()
  .get('/objects/:object_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ObjectsModel.GetObjectParams,
    response: {
      200: ObjectsModel.GetObjectResponse200,
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get info about a DrsObject.',
      description:
        'Returns object metadata, and a list of access methods that can be used to fetch object bytes.',
      operationId: 'GetObject',
    },
  })
  .post('/objects/:object_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: ObjectsModel.PostObjectBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: "Get info about a DrsObject through POST'ing a Passport.",
      description:
        'Returns object metadata, and a list of access methods that can be used to fetch object bytes.\nMethod is a POST to accommodate a JWT GA4GH Passport sent in the formData in order to authorize access.',
      operationId: 'PostObject',
      security: [{ PassportAuth: [] }],
    },
  })
  .options('/objects/:object_id', () => { throw new Error('Not implemented') }, {
    response: {
      200: ObjectsModel.OptionsObjectResponse200,
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get Authorization info about a DrsObject.',
      description:
        'Returns a list of `Authorizations` that can be used to determine how to authorize requests to `GetObject` or `PostObject`.',
      operationId: 'OptionsObject',
      security: [{}],
    },
  })
  .post('/objects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ObjectsModel.GetBulkObjectsQuery,
    body: ObjectsModel.GetBulkObjectsBody,
    response: {
      200: ObjectsModel.GetBulkObjectsResponse200,
      202: t.Void(),
      400: ObjectsModel.GetBulkObjectsResponse400,
      401: ObjectsModel.GetBulkObjectsResponse401,
      403: ObjectsModel.GetBulkObjectsResponse403,
      404: ObjectsModel.GetBulkObjectsResponse404,
      413: ObjectsModel.GetBulkObjectsResponse413,
      500: ObjectsModel.GetBulkObjectsResponse500,
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get info about multiple DrsObjects with an optional Passport(s).',
      description:
        "Returns an array of object metadata, and a list of access methods that can be used to fetch objects' bytes.  Currently this is limited to use passports (one or more) or a single bearer token, so make sure your bulk request is for objects that all use the same passports/token.",
      operationId: 'GetBulkObjects',
      security: [{ PassportAuth: [] }],
    },
  })
  .options('/objects', ({ body }) => { throw new Error('Not implemented') }, {
    body: ObjectsModel.OptionsBulkObjectBody,
    response: {
      200: ObjectsModel.OptionsBulkObjectResponse200,
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      413: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get Authorization info about multiple DrsObjects.',
      description:
        'Returns a structure that contains for each DrsObjects a list of `Authorizations` that can be used to determine how to authorize requests to `GetObject` or `PostObject` (or bulk equivalents).',
      operationId: 'OptionsBulkObject',
      security: [{}],
    },
  })
  .get('/objects/:object_id/access/:access_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ObjectsModel.GetAccessURLParams,
    response: {
      200: ObjectsModel.GetAccessURLResponse200,
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get a URL for fetching bytes',
      description:
        'Returns a URL that can be used to fetch the bytes of a `DrsObject`.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).',
      operationId: 'GetAccessURL',
    },
  })
  .post('/objects/:object_id/access/:access_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: ObjectsModel.PostAccessURLBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: "Get a URL for fetching bytes through POST'ing a Passport",
      description:
        'Returns a URL that can be used to fetch the bytes of a `DrsObject`.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).\nMethod is a POST to accommodate a JWT GA4GH Passport sent in the formData in order to authorize access.',
      operationId: 'PostAccessURL',
      security: [{ PassportAuth: [] }],
    },
  })
  .post('/objects/access', ({ body }) => { throw new Error('Not implemented') }, {
    body: ObjectsModel.GetBulkAccessURLBody,
    response: {
      200: ObjectsModel.GetBulkAccessURLResponse200,
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: ObjectsModel.GetBulkAccessURLResponse404,
      413: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Objects'],
      summary: 'Get URLs for fetching bytes from multiple objects with an optional Passport(s).',
      description:
        'Returns an array of URL objects that can be used to fetch the bytes of multiple `DrsObject`s.\nThis method only needs to be called when using an `AccessMethod` that contains an `access_id` (e.g., for servers that use signed URLs for fetching object bytes).\nCurrently this is limited to use passports (one or more) or a single bearer token, so make sure your bulk request is for objects that all use the same passports/token.',
      operationId: 'GetBulkAccessURL',
      security: [{ PassportAuth: [] }],
    },
  })
