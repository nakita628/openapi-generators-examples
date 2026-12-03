import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { _400ResponseRefResponse } from '../components'

export const examplesHandler = new Hono().get(
  '/examples',
  describeRoute({
    description: 'Showcase of responses with an `examples` property present.',
    responses: {
      '201': {
        description: 'OK',
        content: {
          'application/json': {
            examples: {
              user: { value: { user: { email: 'test@example.com', name: 'Test user name' } } },
            },
          },
        },
      },
      '202': {
        description: 'OK',
        content: {
          'application/json': {
            examples: {
              cat: {
                summary: 'An example of a cat',
                value: {
                  name: 'Fluffy',
                  petType: 'Cat',
                  color: 'White',
                  gender: 'male',
                  breed: 'Persian',
                },
              },
              dog: {
                summary: "An example of a dog with a cat's name",
                value: {
                  name: 'Puma',
                  petType: 'Dog',
                  color: 'Black',
                  gender: 'Female',
                  breed: 'Mixed',
                },
              },
            },
          },
        },
      },
      '400': _400ResponseRefResponse,
      default: {
        description: 'OK',
        content: {
          'application/json': { examples: { response: { value: UserResponseExampleSchema } } },
          'text/csv, text/comma-separated-values': {
            examples: { 'display_view=app': { value: 'app1,app2,app3,app4,app5' } },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
