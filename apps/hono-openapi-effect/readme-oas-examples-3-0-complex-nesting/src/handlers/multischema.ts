import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MultischemaOfEverythingSchema } from '../components'

export const multischemaHandler = new Hono().post(
  '/multischema/of-everything',
  describeRoute({
    summary: 'Multischema of Everything',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MultischemaOfEverythingSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(MultischemaOfEverythingSchema)),
  (c) => { throw new Error('Not implemented') },
)
