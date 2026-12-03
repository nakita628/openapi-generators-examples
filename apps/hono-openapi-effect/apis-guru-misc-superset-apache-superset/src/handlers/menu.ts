import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        childs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        icon: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Icon name to show for this menu item',
                          }),
                        ),
                        label: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Pretty name for the menu item' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The internal menu item name, maps to permission_name',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The URL for the menu item' }),
                        ),
                      }),
                    ).annotate({ description: 'Menu items in a forest like data structure' }),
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
