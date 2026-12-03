import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'developer?': type('string').describe("Full name of the API's developer"),
                'documentation?': type('string').describe("Link to the Medium API's documentation"),
                'email?': type('string').describe('Email ID of the developer'),
                'linkedin?': type('string').describe('LinkedIn Page URL'),
                'name?': type('string').describe('Full name of the API'),
                'twitter?': type('string').describe('Twitter Profile URL'),
                'website?': type('string').describe("Link to the Medium API's website"),
              }),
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
