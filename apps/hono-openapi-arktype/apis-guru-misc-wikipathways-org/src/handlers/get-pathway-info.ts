import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getPathwayInfoHandler = new Hono().get(
  '/getPathwayInfo',
  describeRoute({
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'All functions'],
  }),
  validator(
    'query',
    type({ pwId: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
