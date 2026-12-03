import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

export const dockerHandler = new Hono()
  .get(
    '/docker/:environmentId/containers/:containerId/gpus',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerContainerGpusInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContainersContainerGpusResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Environment or container not found' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch container gpus data',
      tags: ['docker'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          containerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/docker/:environmentId/dashboard',
    describeRoute({
      description: '**Access policy**: restricted',
      operationId: 'dockerDashboard',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DockerDashboardResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Get counters for the dashboard',
      tags: ['docker'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/docker/:environmentId/images',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerImagesList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImagesImageResponseSchema))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch images',
      tags: ['docker'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          withUsage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
