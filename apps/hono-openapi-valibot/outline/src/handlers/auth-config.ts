import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { RateLimitedResponse } from '../components'

export const authConfigHandler = new Hono().post(
  '/auth.config',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    security: [],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.metadata({ examples: ['Acme Inc'] })),
                      hostname: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['acme-inc.getoutline.com'] }),
                      ),
                      services: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
                            name: v.pipe(v.string(), v.metadata({ examples: ['Slack'] })),
                            authUrl: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: ['https://acme-inc.getoutline.com/auth/slack'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '429': RateLimitedResponse,
    },
    operationId: 'authConfig',
  }),
  (c) => { throw new Error('Not implemented') },
)
