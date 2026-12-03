import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.xor([
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  path: z
                    .string()
                    .meta({ examples: ['/usr/lib/supertokens/config.yaml'] })
                    .exactOptional(),
                }),
                z.object({ status: z.literal('NOT_ALLOWED').exactOptional() }),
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
    z.object({
      pid: z
        .string()
        .meta({ examples: [21307] })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      authorization: z.string().exactOptional(),
      'cdi-version': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
