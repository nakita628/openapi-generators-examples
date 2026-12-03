import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LabelCreateRequestSchema,
  LabelUpdateSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    describeRoute({
      operationId: 'GetLabels',
      tags: ['Labels'],
      summary: 'List all labels',
      responses: {
        '200': {
          description: 'Success. The response body contains a list of labels.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    describeRoute({
      operationId: 'PostLabels',
      tags: ['Labels'],
      summary: 'Create a label',
      responses: {
        '201': {
          description: 'Success. The label was created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LabelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:labelID',
    describeRoute({
      operationId: 'GetLabelsID',
      tags: ['Labels'],
      summary: 'Retrieve a label',
      responses: {
        '200': {
          description: 'Success. The response body contains the label.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    describeRoute({
      operationId: 'DeleteLabelsID',
      tags: ['Labels'],
      summary: 'Delete a label',
      responses: {
        '204': { description: 'Success. The delete was accepted.' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    describeRoute({
      operationId: 'PatchLabelsID',
      tags: ['Labels'],
      summary: 'Update a label',
      responses: {
        '200': {
          description: 'Success. The response body contains the updated label.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
