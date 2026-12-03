import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RegistrationResponse } from '../components'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    describeRoute({
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      responses: { '200': RegistrationResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator('query', type({ Code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    describeRoute({
      description: 'complete the invitation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'Private?': type({ 'FolderId?': 'string', 'SpaceId?': 'string' }) }),
              ),
            },
          },
          description: 'Id of the private space and the contract folder',
        },
      },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator('json', type({ 'Code?': 'string', 'Secret?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
