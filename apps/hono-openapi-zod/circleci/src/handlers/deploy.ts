import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ComponentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  EnvironmentSchema,
  PaginatedEnvironmentListSchema,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
} from '../components'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    describeRoute({
      operationId: 'listEnvironments',
      summary: 'List Environments',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated environments list',
          content: { 'application/json': { schema: resolver(PaginatedEnvironmentListSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'org-id': z.uuid(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    describeRoute({
      operationId: 'getEnvironment',
      summary: 'Get Environment',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Environment',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ environment_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    describeRoute({
      operationId: 'listComponents',
      summary: 'List Components',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated components list',
          content: { 'application/json': { schema: resolver(PaginatedComponentListSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'org-id': z.uuid(),
        'project-id': z.uuid().exactOptional(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    describeRoute({
      operationId: 'getComponent',
      summary: 'Get Component',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(ComponentSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ component_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    describeRoute({
      operationId: 'listComponentVersions',
      summary: 'List Component Versions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated component versions list',
          content: {
            'application/json': { schema: resolver(PaginatedComponentVersionListSchema) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ component_id: z.string() })),
    validator('query', z.object({ 'environment-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
