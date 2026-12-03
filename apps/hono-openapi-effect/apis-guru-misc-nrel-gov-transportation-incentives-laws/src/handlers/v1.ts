import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CategoryResultsSchema, LawResultSchema, PocResultsSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_categories',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CategoryResultsSchema)) },
          },
          description: 'Successful request',
        },
      },
      summary: 'Return the law categories for a given category type.',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          type: Schema.optionalKey(Schema.Literals(['tech', 'user', 'regulation', 'incentive'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pocs.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_pocs',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PocResultsSchema)) } },
          description: 'Successful request',
        },
      },
      summary: 'Get the points of contact for a given jurisdiction.',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          jurisdiction: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_id',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(LawResultSchema)) } },
          description: 'Successful request',
        },
      },
      summary: "Fetch the details of a specific law given the law's ID.",
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          poc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expired: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
