import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import {
  CollectionInfoSchema,
  ProviderCollectionSchema,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const providersHandler = new Hono().get(
  '/providers',
  describeRoute({
    description: 'Get a list of providers.\n\n*New in version 2.1.0*\n',
    operationId: 'get_providers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.intersect([ProviderCollectionSchema, CollectionInfoSchema])),
          },
        },
        description: 'List of providers.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'List providers',
    tags: ['Provider'],
  }),
  (c) => { throw new Error('Not implemented') },
)
