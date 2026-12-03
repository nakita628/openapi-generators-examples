import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const usersHandler = new Hono().post(
  '/users/connect',
  describeRoute({
    deprecated: false,
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    externalDocs: {
      description: 'Read entire docs',
      url: 'https://spoonacular.com/food-api/docs#Connect-User',
    },
    operationId: 'connectUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': { value: { hash: 'q572587bq2405724q05', username: 'api_123_user' } },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  hash: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                  username: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                }).annotate({ description: '' }),
              ),
            ),
          },
        },
        description: 'Success',
        headers: {},
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Connect User',
    tags: ['meal planning'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        firstName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        lastName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }).annotate({ description: '' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
