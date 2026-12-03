import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EndpointGetAutocompletesSchema } from '../components'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  describeRoute({
    description:
      "Retrieve an array of names and locations, filtered by category, that begin with the query string passed in. Ideally used for search autocomplete dropdowns, as the search functionality filters against name and location. The four potential categories are: `conversations` for names of users you are in existing conversations with; `matches` for names of users you have previously skipped over; `people` for names of all other users; `locations` for locations of users. Only users and their locations who exist with the current access token's bubble are considered.",
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EndpointGetAutocompletesSchema) } },
        description: 'Valid Response',
      },
    },
    security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    tags: ['autocompletes'],
  }),
  validator('query', z.object({ query: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
