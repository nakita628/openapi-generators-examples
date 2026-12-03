import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  EdgegroupsEdgeGroupUpdatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

export const edgeGroupsHandler = new Hono()
  .get(
    '/edge_groups',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupList',
      responses: {
        '200': {
          description: 'EdgeGroups',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(EdgegroupsDecoratedEdgeGroupSchema)),
              ),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'list EdgeGroups',
      tags: ['edge_groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_groups',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema)),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeGroup',
      tags: ['edge_groups'],
    }),
    validator('json', Schema.toStandardSchemaV1(EdgegroupsEdgeGroupCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupInspect',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema)),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspects an EdgeGroup',
      tags: ['edge_groups'],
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
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema)),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Updates an EdgeGroup',
      tags: ['edge_groups'],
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
    validator('json', Schema.toStandardSchemaV1(EdgegroupsEdgeGroupUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupDelete',
      responses: {
        '204': { description: 'No Content' },
        '409': { description: 'Edge group is in use by an Edge stack, Edge job or Workflow' },
        '500': { description: 'Server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deletes an EdgeGroup',
      tags: ['edge_groups'],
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
