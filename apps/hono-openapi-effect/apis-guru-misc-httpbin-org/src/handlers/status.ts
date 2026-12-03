import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const statusHandler = new Hono()
  .get(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
