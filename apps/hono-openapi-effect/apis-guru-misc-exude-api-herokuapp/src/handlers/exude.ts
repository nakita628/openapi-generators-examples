import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ExudeResponseBeanSchema } from '../components'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    describeRoute({
      operationId: 'filterStoppings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExudeResponseBeanSchema)),
            },
          },
          description: 'Exude response',
        },
      },
      summary: 'Filter the stopping words from the provided input data or links',
      tags: ['exude'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.String),
          links: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    describeRoute({
      operationId: 'filterFileDataStoppings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExudeResponseBeanSchema)),
            },
          },
          description: 'model response',
        },
      },
      summary: 'Filter the stopping words from the provided input file',
      tags: ['exude'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
