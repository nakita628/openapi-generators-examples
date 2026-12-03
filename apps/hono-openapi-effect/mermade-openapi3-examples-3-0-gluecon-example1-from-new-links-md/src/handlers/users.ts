import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const usersHandler = new Hono()
  .get(
    '/users/:username',
    describeRoute({
      responses: {
        '200': {
          description: 'A representation of a user',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    firstname: Schema.optionalKey(Schema.String),
                    lastname: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              example: { id: 243, firstname: 'Reginald', lastname: 'McDougall' },
            },
          },
          links: {
            userPhotoLink: {
              operationId: 'getPhoto',
              parameters: { userid: '$response.body#/id' },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userid/photo',
    describeRoute({
      operationId: 'getPhoto',
      responses: { '200': { description: 'A photo image', content: { 'image/jpeg': {} } } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
