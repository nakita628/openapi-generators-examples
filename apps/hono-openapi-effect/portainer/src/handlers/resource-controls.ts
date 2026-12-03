import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
  ResourcecontrolsResourceControlUpdatePayloadSchema,
} from '../components'

export const resourceControlsHandler = new Hono()
  .post(
    '/resource_controls',
    describeRoute({
      description:
        'Create a new resource control to restrict access to a Docker resource.\n**Access policy**: administrator',
      operationId: 'ResourceControlCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerResourceControlSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'A resource control is already associated to this resource' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new resource control',
      tags: ['resource_controls'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ResourcecontrolsResourceControlCreatePayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resource_controls/:id',
    describeRoute({
      description: 'Update a resource control\n**Access policy**: authenticated',
      operationId: 'ResourceControlUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerResourceControlSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Resource control not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a resource control',
      tags: ['resource_controls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
      'json',
      Schema.toStandardSchemaV1(ResourcecontrolsResourceControlUpdatePayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resource_controls/:id',
    describeRoute({
      description: 'Remove a resource control.\n**Access policy**: administrator',
      operationId: 'ResourceControlDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Resource control not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a resource control',
      tags: ['resource_controls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    (c) => { throw new Error('Not implemented') },
  )
