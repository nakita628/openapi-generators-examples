import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PartialSkinInfoSchema, SkinInfoSchema, DelayInfoResponse } from '../components'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    describeRoute({
      responses: { '200': DelayInfoResponse },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['get'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/id/:id',
    describeRoute({
      description: 'Deprecated. Use /get/uuid instead.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkinInfoSchema)) },
          },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    filter: Schema.optionalKey(Schema.String),
                    page: Schema.Struct({
                      amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                    skins: Schema.Array(PartialSkinInfoSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Skin Info List',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkinInfoSchema)) },
          },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
