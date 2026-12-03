import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, RegionSchema } from '../components'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    description:
      "The Regions endpoint returns details of all of the\nregions defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RegionSchema))),
          },
        },
        description: 'An array of regions',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Regions',
    tags: ['Job Feed'],
  }),
  (c) => { throw new Error('Not implemented') },
)
