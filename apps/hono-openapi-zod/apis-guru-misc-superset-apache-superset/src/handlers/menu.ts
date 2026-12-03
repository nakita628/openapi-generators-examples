import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: z
                  .array(
                    z.object({
                      childs: z.array(z.object({})).exactOptional(),
                      icon: z
                        .string()
                        .meta({ description: 'Icon name to show for this menu item' })
                        .exactOptional(),
                      label: z
                        .string()
                        .meta({ description: 'Pretty name for the menu item' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({
                          description: 'The internal menu item name, maps to permission_name',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({ description: 'The URL for the menu item' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Menu items in a forest like data structure' })
                  .exactOptional(),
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
