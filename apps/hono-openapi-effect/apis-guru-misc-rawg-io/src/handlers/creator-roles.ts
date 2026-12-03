import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PositionSchema } from '../components'

export const creatorRolesHandler = new Hono().get(
  '/creator-roles',
  describeRoute({
    description: '',
    operationId: 'creator-roles_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  count: Schema.Number.check(Schema.isInt()),
                  next: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                  ),
                  previous: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                  ),
                  results: Schema.Array(PositionSchema),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    summary: 'Get a list of creator positions (jobs).',
    tags: ['creator-roles'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        page_size: Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
