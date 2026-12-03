import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('query', z.object({ orgID: z.string().exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', LabelCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
