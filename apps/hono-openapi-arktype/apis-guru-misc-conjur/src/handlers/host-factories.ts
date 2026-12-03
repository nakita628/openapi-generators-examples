import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                annotations: 'string[]',
                api_key: 'string',
                created_at: 'string',
                id: 'string',
                owner: 'string',
                permissions: 'string[]',
              }).describe('Contains information about a created host'),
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
  validator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  validator(
    'form',
    type({
      'annotations?': type({}).describe('Annotations to apply to the new host'),
      id: type('string').describe(
        'Identifier of the host to be created. It will be created within the account of the host factory.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
