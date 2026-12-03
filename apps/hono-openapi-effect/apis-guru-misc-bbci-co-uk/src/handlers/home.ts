import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

export const homeHandler = new Hono().get(
  '/home/highlights',
  describeRoute({
    description: 'Get programme highlights',
    operationId: 'Get_Programme highlights_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get programme highlights',
    tags: ['Programmes (TLEOs)'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('web')),
        ),
        availability: Schema.Literals(['all', 'available']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('available')),
        ),
        mixin: Schema.optionalKey(
          Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
