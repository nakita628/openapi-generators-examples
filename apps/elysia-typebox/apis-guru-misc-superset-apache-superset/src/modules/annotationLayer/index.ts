import { Elysia } from 'elysia'
import {
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  MetaSchema,
  Meta1Schema,
  Meta2Schema,
  Meta3Schema,
  Meta4Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'
import { AnnotationLayerModel } from './model'

export const annotationLayer = new Elysia()
  .model({
    AnnotationLayerRestApiGet: AnnotationLayerRestApiGetSchema,
    AnnotationLayerRestApiGetList: AnnotationLayerRestApiGetListSchema,
    AnnotationLayerRestApiPost: AnnotationLayerRestApiPostSchema,
    AnnotationLayerRestApiPut: AnnotationLayerRestApiPutSchema,
    AnnotationRestApiGet: AnnotationRestApiGetSchema,
    AnnotationRestApiGetList: AnnotationRestApiGetListSchema,
    AnnotationRestApiPost: AnnotationRestApiPostSchema,
    AnnotationRestApiPut: AnnotationRestApiPutSchema,
    Meta: MetaSchema,
    Meta1: Meta1Schema,
    Meta2: Meta2Schema,
    Meta3: Meta3Schema,
    Meta4: Meta4Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/annotation_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnnotationLayerModel.getAnnotation_layerQuery,
    response: {
      200: AnnotationLayerModel.getAnnotation_layerResponse200,
      400: AnnotationLayerModel.getAnnotation_layerResponse400,
      401: AnnotationLayerModel.getAnnotation_layerResponse401,
      422: AnnotationLayerModel.getAnnotation_layerResponse422,
      500: AnnotationLayerModel.getAnnotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getAnnotation_layer',
      security: [{ jwt: [] }],
    },
  })
  .post('/annotation_layer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationLayerRestApiPost',
    response: {
      201: AnnotationLayerModel.postAnnotation_layerResponse201,
      400: AnnotationLayerModel.postAnnotation_layerResponse400,
      401: AnnotationLayerModel.postAnnotation_layerResponse401,
      404: AnnotationLayerModel.postAnnotation_layerResponse404,
      500: AnnotationLayerModel.postAnnotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Create an Annotation layer',
      operationId: 'postAnnotation_layer',
      security: [{ jwt: [] }],
    },
  })
  .delete('/annotation_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnnotationLayerModel.deleteAnnotation_layerQuery,
    response: {
      200: AnnotationLayerModel.deleteAnnotation_layerResponse200,
      401: AnnotationLayerModel.deleteAnnotation_layerResponse401,
      404: AnnotationLayerModel.deleteAnnotation_layerResponse404,
      422: AnnotationLayerModel.deleteAnnotation_layerResponse422,
      500: AnnotationLayerModel.deleteAnnotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation layers in a bulk operation.',
      operationId: 'deleteAnnotation_layer',
      security: [{ jwt: [] }],
    },
  })
  .get('/annotation_layer/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnnotationLayerModel.getAnnotation_layer_infoQuery,
    response: {
      200: AnnotationLayerModel.getAnnotation_layer_infoResponse200,
      400: AnnotationLayerModel.getAnnotation_layer_infoResponse400,
      401: AnnotationLayerModel.getAnnotation_layer_infoResponse401,
      422: AnnotationLayerModel.getAnnotation_layer_infoResponse422,
      500: AnnotationLayerModel.getAnnotation_layer_infoResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Get metadata information about this API resource',
      operationId: 'getAnnotation_layer_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/annotation_layer/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameParams,
    query: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameResponse400,
      401: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameResponse401,
      404: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameResponse404,
      500: AnnotationLayerModel.getAnnotation_layerRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      operationId: 'getAnnotation_layerRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/annotation_layer/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.getAnnotation_layerByPkParams,
    query: AnnotationLayerModel.getAnnotation_layerByPkQuery,
    response: {
      200: AnnotationLayerModel.getAnnotation_layerByPkResponse200,
      400: AnnotationLayerModel.getAnnotation_layerByPkResponse400,
      401: AnnotationLayerModel.getAnnotation_layerByPkResponse401,
      404: AnnotationLayerModel.getAnnotation_layerByPkResponse404,
      422: AnnotationLayerModel.getAnnotation_layerByPkResponse422,
      500: AnnotationLayerModel.getAnnotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Get an Annotation layer',
      operationId: 'getAnnotation_layerByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/annotation_layer/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.putAnnotation_layerByPkParams,
    body: 'AnnotationLayerRestApiPut',
    response: {
      200: AnnotationLayerModel.putAnnotation_layerByPkResponse200,
      400: AnnotationLayerModel.putAnnotation_layerByPkResponse400,
      401: AnnotationLayerModel.putAnnotation_layerByPkResponse401,
      404: AnnotationLayerModel.putAnnotation_layerByPkResponse404,
      500: AnnotationLayerModel.putAnnotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Update an Annotation layer',
      operationId: 'putAnnotation_layerByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/annotation_layer/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.deleteAnnotation_layerByPkParams,
    response: {
      200: AnnotationLayerModel.deleteAnnotation_layerByPkResponse200,
      404: AnnotationLayerModel.deleteAnnotation_layerByPkResponse404,
      422: AnnotationLayerModel.deleteAnnotation_layerByPkResponse422,
      500: AnnotationLayerModel.deleteAnnotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      operationId: 'deleteAnnotation_layerByPk',
      security: [{ jwt: [] }],
    },
  })
  .get('/annotation_layer/:pk/annotation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.getAnnotation_layerByPkAnnotationParams,
    query: AnnotationLayerModel.getAnnotation_layerByPkAnnotationQuery,
    response: {
      200: AnnotationLayerModel.getAnnotation_layerByPkAnnotationResponse200,
      400: AnnotationLayerModel.getAnnotation_layerByPkAnnotationResponse400,
      401: AnnotationLayerModel.getAnnotation_layerByPkAnnotationResponse401,
      422: AnnotationLayerModel.getAnnotation_layerByPkAnnotationResponse422,
      500: AnnotationLayerModel.getAnnotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getAnnotation_layerByPkAnnotation',
      security: [{ jwt: [] }],
    },
  })
  .post('/annotation_layer/:pk/annotation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.postAnnotation_layerByPkAnnotationParams,
    body: 'AnnotationRestApiPost',
    response: {
      201: AnnotationLayerModel.postAnnotation_layerByPkAnnotationResponse201,
      400: AnnotationLayerModel.postAnnotation_layerByPkAnnotationResponse400,
      401: AnnotationLayerModel.postAnnotation_layerByPkAnnotationResponse401,
      404: AnnotationLayerModel.postAnnotation_layerByPkAnnotationResponse404,
      500: AnnotationLayerModel.postAnnotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Create an Annotation layer',
      operationId: 'postAnnotation_layerByPkAnnotation',
      security: [{ jwt: [] }],
    },
  })
  .delete('/annotation_layer/:pk/annotation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationParams,
    query: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationQuery,
    response: {
      200: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationResponse200,
      401: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationResponse401,
      404: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationResponse404,
      422: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationResponse422,
      500: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation in a bulk operation.',
      operationId: 'deleteAnnotation_layerByPkAnnotation',
      security: [{ jwt: [] }],
    },
  })
  .get('/annotation_layer/:pk/annotation/:annotation_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idParams,
    query: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idQuery,
    response: {
      200: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse200,
      400: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse400,
      401: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse401,
      404: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse404,
      422: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse422,
      500: AnnotationLayerModel.getAnnotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Get an Annotation layer',
      operationId: 'getAnnotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/annotation_layer/:pk/annotation/:annotation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idParams,
    body: 'AnnotationRestApiPut',
    response: {
      200: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idResponse200,
      400: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idResponse400,
      401: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idResponse401,
      404: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idResponse404,
      500: AnnotationLayerModel.putAnnotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Update an Annotation layer',
      operationId: 'putAnnotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/annotation_layer/:pk/annotation/:annotation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationByAnnotation_idParams,
    response: {
      200: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse200,
      404: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse404,
      422: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse422,
      500: AnnotationLayerModel.deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      operationId: 'deleteAnnotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }],
    },
  })
