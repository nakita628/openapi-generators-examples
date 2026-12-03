import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ Code: z.string().meta({ examples: ['HFIHA'] }) })),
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
                z.object({
                  Private: z
                    .object({
                      FolderId: z
                        .string()
                        .meta({ examples: ['POJFA987EA'] })
                        .exactOptional(),
                      SpaceId: z
                        .string()
                        .meta({ examples: ['P1234'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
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
      z.object({
        Code: z
          .string()
          .meta({ examples: ['OJFOA'] })
          .exactOptional(),
        Secret: z
          .string()
          .meta({ examples: [123456] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
