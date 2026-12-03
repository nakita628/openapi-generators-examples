import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          childs: v.array(v.object({})),
                          icon: v.pipe(
                            v.string(),
                            v.description('Icon name to show for this menu item'),
                          ),
                          label: v.pipe(v.string(), v.description('Pretty name for the menu item')),
                          name: v.pipe(
                            v.string(),
                            v.description('The internal menu item name, maps to permission_name'),
                          ),
                          url: v.pipe(v.string(), v.description('The URL for the menu item')),
                        }),
                      ),
                    ),
                    v.description('Menu items in a forest like data structure'),
                  ),
                }),
              ),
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
