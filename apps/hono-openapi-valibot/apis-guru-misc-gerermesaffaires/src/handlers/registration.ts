import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) })),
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
                v.partial(
                  v.object({
                    Private: v.partial(
                      v.object({
                        FolderId: v.pipe(v.string(), v.metadata({ examples: ['POJFA987EA'] })),
                        SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Id of the private space and the contract folder',
        },
      },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
          Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
