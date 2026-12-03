import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  developer: v.pipe(
                    v.string(),
                    v.description("Full name of the API's developer"),
                    v.metadata({ examples: ['Nishu Jain'] }),
                  ),
                  documentation: v.pipe(
                    v.string(),
                    v.description("Link to the Medium API's documentation"),
                    v.metadata({ examples: ['https://docs.mediumapi.com'] }),
                  ),
                  email: v.pipe(
                    v.string(),
                    v.description('Email ID of the developer'),
                    v.metadata({ examples: ['nishu@mediumapi.com'] }),
                  ),
                  linkedin: v.pipe(
                    v.string(),
                    v.description('LinkedIn Page URL'),
                    v.metadata({ examples: ['https://www.linkedin.com/company/medium-api'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Full name of the API'),
                    v.metadata({ examples: ['Medium API'] }),
                  ),
                  twitter: v.pipe(
                    v.string(),
                    v.description('Twitter Profile URL'),
                    v.metadata({ examples: ['https://twitter.com/medium_api'] }),
                  ),
                  website: v.pipe(
                    v.string(),
                    v.description("Link to the Medium API's website"),
                    v.metadata({ examples: ['https://mediumapi.com'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Welcome',
    tags: ['Welcome'],
  }),
  (c) => { throw new Error('Not implemented') },
)
