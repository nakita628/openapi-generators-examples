import { Elysia } from 'elysia'
import { ServiceDependenciesModel } from './model'

export const serviceDependencies = new Elysia()
  .post('/service_dependencies/associate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServiceDependenciesModel.createServiceDependencyHeaders,
    body: ServiceDependenciesModel.createServiceDependencyBody,
    response: {
      200: ServiceDependenciesModel.createServiceDependencyResponse200,
      400: ServiceDependenciesModel.createServiceDependencyResponse400,
      401: ServiceDependenciesModel.createServiceDependencyResponse401,
      403: ServiceDependenciesModel.createServiceDependencyResponse403,
      404: ServiceDependenciesModel.createServiceDependencyResponse404,
    },
    detail: {
      tags: ['Service Dependencies'],
      summary: 'Associate service dependencies',
      description:
        'Create new dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nA service can have a maximum of 2,000 dependencies with a depth limit of 100. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createServiceDependency',
    },
  })
  .get('/service_dependencies/business_services/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServiceDependenciesModel.getBusinessServiceServiceDependenciesParams,
    headers: ServiceDependenciesModel.getBusinessServiceServiceDependenciesHeaders,
    response: {
      200: ServiceDependenciesModel.getBusinessServiceServiceDependenciesResponse200,
      400: ServiceDependenciesModel.getBusinessServiceServiceDependenciesResponse400,
      401: ServiceDependenciesModel.getBusinessServiceServiceDependenciesResponse401,
      403: ServiceDependenciesModel.getBusinessServiceServiceDependenciesResponse403,
      404: ServiceDependenciesModel.getBusinessServiceServiceDependenciesResponse404,
    },
    detail: {
      tags: ['Service Dependencies'],
      summary: 'Get Business Service dependencies',
      description:
        'Get all immediate dependencies of any Business Service.\n\nBusiness Services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessServiceServiceDependencies',
    },
  })
  .post('/service_dependencies/disassociate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServiceDependenciesModel.deleteServiceDependencyHeaders,
    body: ServiceDependenciesModel.deleteServiceDependencyBody,
    response: {
      200: ServiceDependenciesModel.deleteServiceDependencyResponse200,
      400: ServiceDependenciesModel.deleteServiceDependencyResponse400,
      401: ServiceDependenciesModel.deleteServiceDependencyResponse401,
      403: ServiceDependenciesModel.deleteServiceDependencyResponse403,
      404: ServiceDependenciesModel.deleteServiceDependencyResponse404,
    },
    detail: {
      tags: ['Service Dependencies'],
      summary: 'Disassociate service dependencies',
      description:
        'Disassociate dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'deleteServiceDependency',
    },
  })
  .get('/service_dependencies/technical_services/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesParams,
    headers: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesHeaders,
    response: {
      200: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesResponse200,
      400: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesResponse400,
      401: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesResponse401,
      403: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesResponse403,
      404: ServiceDependenciesModel.getTechnicalServiceServiceDependenciesResponse404,
    },
    detail: {
      tags: ['Service Dependencies'],
      summary: 'Get technical service dependencies',
      description:
        'Get all immediate dependencies of any technical service.\nTechnical services are also known as `services`.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getTechnicalServiceServiceDependencies',
    },
  })
