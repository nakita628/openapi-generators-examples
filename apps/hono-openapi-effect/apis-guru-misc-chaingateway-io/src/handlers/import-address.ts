import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ImportAddressSchema, ImportAddressRequestSchema } from '../components'

export const importAddressHandler = new Hono().post(
  '/importAddress',
  describeRoute({
    deprecated: false,
    description: 'Returns all ethereum addresses created with an account.',
    operationId: 'importAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              ok: true,
            },
            schema: resolver(Schema.toStandardSchemaV1(ImportAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'importAddress',
    tags: ['Address Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImportAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
