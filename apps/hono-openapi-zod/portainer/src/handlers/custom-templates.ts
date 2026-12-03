import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(PortainerCustomTemplateSchema)) },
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
      z.object({
        type: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3)]),
            ),
          ),
        ),
        edge: z.stringbool().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        Title: z.string().meta({ description: 'Title of the template' }),
        Description: z.string().meta({ description: 'Description of the template' }),
        Note: z
          .string()
          .meta({ description: 'A note that will be displayed in the UI. Supports HTML content' }),
        Platform: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({
            description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
          }),
        Type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)' }),
        File: z.file().meta({ description: 'File' }),
        Logo: z.string().meta({ description: "URL of the template's logo" }).exactOptional(),
        Variables: z
          .string()
          .meta({ description: 'A json array of variables definitions' })
          .exactOptional(),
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
