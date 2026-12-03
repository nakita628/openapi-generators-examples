import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PaginatedFollowersSchema, _400Response } from '../components'

export const followersHandler = new Hono().get(
  '/followers',
  describeRoute({
    summary: 'Gets the list of followers',
    operationId: 'GetFollowers',
    tags: ['Internal', 'Social'],
    responses: {
      '200': {
        description: 'Paginated follower count',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PaginatedFollowersSchema)),
          },
        },
      },
      '400': _400Response,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'The number of items to skip before starting to collect the result set',
            }),
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'The numbers of items to return' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
