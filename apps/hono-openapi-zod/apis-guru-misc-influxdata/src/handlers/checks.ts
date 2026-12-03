import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CheckSchema,
  CheckPatchSchema,
  ChecksSchema,
  ErrorSchema,
  FluxResponseSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PostCheckSchema,
} from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    describeRoute({
      operationId: 'GetChecks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChecksSchema) } },
          description: 'A list of checks',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all checks',
      tags: ['Checks'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks',
    describeRoute({
      operationId: 'CreateCheck',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CheckSchema) } },
          description: 'Check created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add new check',
      tags: ['Checks'],
    }),
    validator('json', PostCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID',
    describeRoute({
      operationId: 'GetChecksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckSchema) } },
          description: 'The check requested',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checks/:checkID',
    describeRoute({
      operationId: 'PutChecksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckSchema) } },
          description: 'An updated check',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The check was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', CheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID',
    describeRoute({
      operationId: 'DeleteChecksID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The check was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checks/:checkID',
    describeRoute({
      operationId: 'PatchChecksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckSchema) } },
          description: 'An updated check',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The check was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', CheckPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/labels',
    describeRoute({
      operationId: 'GetChecksIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a check',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks/:checkID/labels',
    describeRoute({
      operationId: 'PostChecksIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The label was added to the check',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteChecksIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Check or label not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete label from a check',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/query',
    describeRoute({
      operationId: 'GetChecksIDQuery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FluxResponseSchema) } },
          description: 'The check query requested',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Check not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a check query',
      tags: ['Checks'],
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
