import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  company_name: Schema.optionalKey(Schema.String),
                  environment_score: Schema.optionalKey(Schema.Number),
                  governance_score: Schema.optionalKey(Schema.Number),
                  last_processing_date: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  social_score: Schema.optionalKey(Schema.Number),
                  total: Schema.optionalKey(Schema.Number),
                }),
              ),
            ),
          },
        },
        description: 'An array of ESG Ratings',
        headers: { 'x-next': { description: 'ESG ratings', schema: { type: 'string' } } },
      },
    },
    security: [{ api_key: [] }],
    summary: 'List all company ESG Ratings',
    tags: ['rating'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
