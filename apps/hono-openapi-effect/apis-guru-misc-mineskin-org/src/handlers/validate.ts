import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserValidationSchema } from '../components'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserValidationSchema)),
            },
          },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserValidationSchema)),
            },
          },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
