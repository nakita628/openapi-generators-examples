import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedErrorResponse, UnprocessableEntityResponse } from '../components'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  describeRoute({
    description:
      'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
    operationId: 'createHost',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  annotations: z.array(z.string()),
                  api_key: z.string(),
                  created_at: z.string(),
                  id: z.string(),
                  owner: z.string(),
                  permissions: z.array(z.string()),
                })
                .meta({
                  description: 'Contains information about a created host',
                  examples: [
                    {
                      annotations: [],
                      api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
                      created_at: '2017-08-07T22:30:00.145+00:00',
                      id: 'myorg:host:brand-new-host',
                      owner: 'myorg:host_factory:hf-db',
                      permissions: [],
                    },
                  ],
                }),
            ),
          },
        },
        description: 'The response body contains the newly-created host',
      },
      '401': UnauthorizedErrorResponse,
      '422': UnprocessableEntityResponse,
    },
    security: [{ conjurAuth: [] }],
    summary: 'Creates a Host using the Host Factory.',
    tags: ['host factory'],
  }),
  validator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z
      .object({
        annotations: z
          .object({})
          .meta({
            description: 'Annotations to apply to the new host',
            examples: [{ description: 'new db host', puppet: 'true' }],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Identifier of the host to be created. It will be created within the account of the host factory.',
            examples: ['my-new-host'],
          }),
      })
      .meta({ examples: [{ id: 'new-host' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
