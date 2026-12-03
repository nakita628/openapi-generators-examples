import { Elysia } from 'elysia'
import {
  ComponentSchema,
  EnvironmentSchema,
  LabelSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  PaginatedEnvironmentListSchema,
  VersionSchema,
} from '../../components/schemas'
import { DeployModel } from './model'

export const deploy = new Elysia()
  .model({
    Component: ComponentSchema,
    Environment: EnvironmentSchema,
    Label: LabelSchema,
    PaginatedComponentList: PaginatedComponentListSchema,
    PaginatedComponentVersionList: PaginatedComponentVersionListSchema,
    PaginatedEnvironmentList: PaginatedEnvironmentListSchema,
    Version: VersionSchema,
  })
  .get('/deploy/environments', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeployModel.listEnvironmentsQuery,
    response: {
      200: 'PaginatedEnvironmentList',
      400: DeployModel.listEnvironmentsResponse400,
      404: DeployModel.listEnvironmentsResponse404,
      500: DeployModel.listEnvironmentsResponse500,
    },
    detail: {
      tags: ['Deploy'],
      summary: 'List Environments',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
      operationId: 'listEnvironments',
    },
  })
  .get('/deploy/environments/:environment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeployModel.getEnvironmentParams,
    response: {
      200: 'Environment',
      400: DeployModel.getEnvironmentResponse400,
      404: DeployModel.getEnvironmentResponse404,
      500: DeployModel.getEnvironmentResponse500,
    },
    detail: {
      tags: ['Deploy'],
      summary: 'Get Environment',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
      operationId: 'getEnvironment',
    },
  })
  .get('/deploy/components', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeployModel.listComponentsQuery,
    response: {
      200: 'PaginatedComponentList',
      400: DeployModel.listComponentsResponse400,
      404: DeployModel.listComponentsResponse404,
      500: DeployModel.listComponentsResponse500,
    },
    detail: {
      tags: ['Deploy'],
      summary: 'List Components',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
      operationId: 'listComponents',
    },
  })
  .get('/deploy/components/:component_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeployModel.getComponentParams,
    response: {
      200: 'Component',
      400: DeployModel.getComponentResponse400,
      404: DeployModel.getComponentResponse404,
      500: DeployModel.getComponentResponse500,
    },
    detail: {
      tags: ['Deploy'],
      summary: 'Get Component',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
      operationId: 'getComponent',
    },
  })
  .get('/deploy/components/:component_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeployModel.listComponentVersionsParams,
    query: DeployModel.listComponentVersionsQuery,
    response: {
      200: 'PaginatedComponentVersionList',
      400: DeployModel.listComponentVersionsResponse400,
      404: DeployModel.listComponentVersionsResponse404,
      500: DeployModel.listComponentVersionsResponse500,
    },
    detail: {
      tags: ['Deploy'],
      summary: 'List Component Versions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
      operationId: 'listComponentVersions',
    },
  })
