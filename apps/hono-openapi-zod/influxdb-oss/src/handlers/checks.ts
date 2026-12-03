import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  FluxResponseSchema,
  CheckPatchSchema,
  CheckSchema,
  PostCheckSchema,
  ChecksSchema,
} from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    describeRoute({
      operationId: 'GetChecks',
      tags: ['Checks'],
      summary: 'List all checks',
      responses: {
        '200': {
          description: 'A list of checks',
          content: { 'application/json': { schema: resolver(ChecksSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Checks'],
      summary: 'Add new check',
      responses: {
        '201': {
          description: 'Check created',
          content: { 'application/json': { schema: resolver(CheckSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', PostCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID',
    describeRoute({
      operationId: 'GetChecksID',
      tags: ['Checks'],
      summary: 'Retrieve a check',
      responses: {
        '200': {
          description: 'The check requested',
          content: { 'application/json': { schema: resolver(CheckSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checks/:checkID',
    describeRoute({
      operationId: 'PutChecksID',
      tags: ['Checks'],
      summary: 'Update a check',
      responses: {
        '200': {
          description: 'An updated check',
          content: { 'application/json': { schema: resolver(CheckSchema) } },
        },
        '404': {
          description: 'The check was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Checks'],
      summary: 'Delete a check',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'The check was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checks/:checkID',
    describeRoute({
      operationId: 'PatchChecksID',
      tags: ['Checks'],
      summary: 'Update a check',
      responses: {
        '200': {
          description: 'An updated check',
          content: { 'application/json': { schema: resolver(CheckSchema) } },
        },
        '404': {
          description: 'The check was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Checks'],
      summary: 'List all labels for a check',
      responses: {
        '200': {
          description: 'A list of all labels for a check',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks/:checkID/labels',
    describeRoute({
      operationId: 'PostChecksIDLabels',
      tags: ['Checks'],
      summary: 'Add a label to a check',
      responses: {
        '201': {
          description: 'The label was added to the check',
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Checks'],
      summary: 'Delete label from a check',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Check or label not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ checkID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/query',
    describeRoute({
      operationId: 'GetChecksIDQuery',
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      responses: {
        '200': {
          description: 'The check query requested',
          content: { 'application/json': { schema: resolver(FluxResponseSchema) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Check not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ checkID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
