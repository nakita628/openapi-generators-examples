import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.union([
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    path: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/usr/lib/supertokens/config.yaml'] }),
                    ),
                  }),
                ),
                v.partial(v.object({ status: v.literal('NOT_ALLOWED') })),
              ]),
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
  validator(
    'query',
    v.partial(v.object({ pid: v.pipe(v.string(), v.metadata({ examples: [21307] })) })),
  ),
  validator(
    'header',
    v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
