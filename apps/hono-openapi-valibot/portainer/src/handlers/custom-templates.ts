import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesCustomTemplateUpdatePayloadSchema,
  CustomtemplatesFileResponseSchema,
  PortainerCustomTemplateSchema,
} from '../components'

export const customTemplatesHandler = new Hono()
  .get(
    '/custom_templates',
    describeRoute({
      description: 'List available custom templates.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.array(PortainerCustomTemplateSchema)) },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List available custom templates',
      tags: ['custom_templates'],
    }),
    validator(
      'query',
      v.object({
        type: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
          ),
        ),
        edge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id',
    describeRoute({
      description: 'Retrieve details about a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateInspect',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerCustomTemplateSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Template not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a custom template',
      tags: ['custom_templates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id',
    describeRoute({
      description: 'Update a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerCustomTemplateSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access template' },
        '404': { description: 'Template not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a template',
      tags: ['custom_templates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CustomtemplatesCustomTemplateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_templates/:id',
    describeRoute({
      description: 'Remove a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied to resource' },
        '404': { description: 'Template not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a template',
      tags: ['custom_templates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id/file',
    describeRoute({
      description:
        'Retrieve the content of the Stack file for the specified custom template\n**Access policy**: authenticated',
      operationId: 'CustomTemplateFile',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomtemplatesFileResponseSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Custom template not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get Template stack file content.',
      tags: ['custom_templates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id/git_fetch',
    describeRoute({
      description:
        'Retrieve details about a template created from git repository method.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateGitFetch',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomtemplatesFileResponseSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied to resource' },
        '404': { description: 'Custom template not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary:
        "Fetch the latest config file content based on custom template's git repository configuration",
      tags: ['custom_templates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/file',
    describeRoute({
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateFile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerCustomTemplateSchema) } },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a custom template',
      tags: ['custom_templates'],
    }),
    validator(
      'form',
      v.object({
        Title: v.pipe(v.string(), v.description('Title of the template')),
        Description: v.pipe(v.string(), v.description('Description of the template')),
        Note: v.pipe(
          v.string(),
          v.description('A note that will be displayed in the UI. Supports HTML content'),
        ),
        Platform: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
          v.description("Platform associated to the template (1 - 'linux', 2 - 'windows')"),
        ),
        Type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
        ),
        File: v.pipe(v.file(), v.description('File')),
        Logo: v.optional(v.pipe(v.string(), v.description("URL of the template's logo"))),
        Variables: v.optional(
          v.pipe(v.string(), v.description('A json array of variables definitions')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/repository',
    describeRoute({
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateRepository',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerCustomTemplateSchema) } },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a custom template',
      tags: ['custom_templates'],
    }),
    validator('json', CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/string',
    describeRoute({
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateString',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerCustomTemplateSchema) } },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a custom template',
      tags: ['custom_templates'],
    }),
    validator('json', CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
