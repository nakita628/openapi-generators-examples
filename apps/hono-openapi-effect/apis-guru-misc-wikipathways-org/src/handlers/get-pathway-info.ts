import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
