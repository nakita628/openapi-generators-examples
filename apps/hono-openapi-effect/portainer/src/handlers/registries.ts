import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PortainerRegistrySchema,
  RegistriesRegistryConfigurePayloadSchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
  RegistriesRegistryUpdatePayloadSchema,
} from '../components'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    describeRoute({
      description:
        'List all registries based on the current user authorizations.\nWill return all registries if using an administrator account otherwise it\nwill only return authorized registries.\n**Access policy**: restricted',
      operationId: 'RegistryList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerRegistrySchema))),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List Registries',
      tags: ['registries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    describeRoute({
      description: 'Create a new registry.\n**Access policy**: restricted',
      operationId: 'RegistryCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerRegistrySchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '409': {
          description:
            'Another registry with the same name or same URL & credentials already exists',
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new registry',
      tags: ['registries'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegistriesRegistryCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:id',
    describeRoute({
      description: 'Retrieve details about a registry.\n**Access policy**: restricted',
      operationId: 'RegistryInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerRegistrySchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access registry' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a registry',
      tags: ['registries'],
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
  .put(
    '/registries/:id',
    describeRoute({
      description: 'Update a registry\n**Access policy**: restricted',
      operationId: 'RegistryUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerRegistrySchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Registry not found' },
        '409': {
          description:
            'Another registry with the same name or same URL & credentials already exists',
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a registry',
      tags: ['registries'],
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
    validator('json', Schema.toStandardSchemaV1(RegistriesRegistryUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:id',
    describeRoute({
      description: 'Remove a registry\n**Access policy**: restricted',
      operationId: 'RegistryDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a registry',
      tags: ['registries'],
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
  .post(
    '/registries/:id/configure',
    describeRoute({
      description: 'Configures a registry.\n**Access policy**: restricted',
      operationId: 'RegistryConfigure',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Configures a registry',
      tags: ['registries'],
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
    validator('json', Schema.toStandardSchemaV1(RegistriesRegistryConfigurePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries/ping',
    describeRoute({
      description:
        'Test connection to a registry with provided credentials\n**Access policy**: authenticated',
      operationId: 'RegistryPing',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistriesRegistryPingResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Test registry connection',
      tags: ['registries'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegistriesRegistryPingPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
