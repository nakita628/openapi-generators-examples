import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const badgeHandler = new Hono().get(
  '/badge',
  describeRoute({
    description: '',
    operationId: 'getBadge',
    responses: { '301': { description: 'Moved' } },
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
    tags: ['validation'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
