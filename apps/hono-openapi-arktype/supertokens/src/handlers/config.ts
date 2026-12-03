import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StatusOKSchema,
  _400Response,
  _401Response,
  _404Response,
  _500Response,
} from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    tags: ['Core'],
    operationId: 'getConfig',
    description: 'Get path to the loaded config file\n',
    responses: {
      '200': {
        description: 'get api version',
        content: {
          'application/json': {
            schema: resolver(
              type(type({ 'status?': StatusOKSchema, 'path?': 'string' })).or(
                type({ 'status?': "'NOT_ALLOWED'" }),
              ),
            ),
          },
        },
      },
      '400': _400Response,
      '401': _401Response,
      '404': _404Response,
      '500': _500Response,
    },
  }),
  validator('query', type({ 'pid?': 'string' })),
  validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
