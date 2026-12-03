import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetRegionsResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    operationId: 'GetRegions',
    responses: {
      '200': GetRegionsResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    tags: ['Regions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
