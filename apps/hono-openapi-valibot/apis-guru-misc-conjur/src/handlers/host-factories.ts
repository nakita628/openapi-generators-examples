import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.object({
                  annotations: v.array(v.string()),
                  api_key: v.string(),
                  created_at: v.string(),
                  id: v.string(),
                  owner: v.string(),
                  permissions: v.array(v.string()),
                }),
                v.description('Contains information about a created host'),
                v.metadata({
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
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  validator(
    'form',
    v.pipe(
      v.object({
        annotations: v.optional(
          v.pipe(
            v.object({}),
            v.description('Annotations to apply to the new host'),
            v.metadata({ examples: [{ description: 'new db host', puppet: 'true' }] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Identifier of the host to be created. It will be created within the account of the host factory.',
          ),
          v.metadata({ examples: ['my-new-host'] }),
        ),
      }),
      v.metadata({ examples: [{ id: 'new-host' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
