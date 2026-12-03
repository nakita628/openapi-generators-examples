import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { _401Response } from '../components'

export const menuHandler = new Hono().get(
  '/menu/',
  describeRoute({
    description:
      'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type(
                  type({
                    'childs?': type(type({})).array(),
                    'icon?': type('string').describe('Icon name to show for this menu item'),
                    'label?': type('string').describe('Pretty name for the menu item'),
                    'name?': type('string').describe(
                      'The internal menu item name, maps to permission_name',
                    ),
                    'url?': type('string').describe('The URL for the menu item'),
                  }),
                )
                  .array()
                  .describe('Menu items in a forest like data structure'),
              }),
            ),
          },
        },
        description: 'Get menu data',
      },
      '401': _401Response,
    },
    security: [{ jwt: [] }],
    tags: ['Menu'],
  }),
  (c) => { throw new Error('Not implemented') },
)
