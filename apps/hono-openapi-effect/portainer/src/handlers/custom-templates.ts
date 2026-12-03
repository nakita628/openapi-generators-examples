import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PortainerCustomTemplateSchema)),
              ),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3]))),
              ),
            ),
          ),
          edge: Schema.optionalKey(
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
  .get(
    '/custom_templates/:id',
    describeRoute({
      description: 'Retrieve details about a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema)),
            },
          },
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
    '/custom_templates/:id',
    describeRoute({
      description: 'Update a template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema)),
            },
          },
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
    validator('json', Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateUpdatePayloadSchema)),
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
  .get(
    '/custom_templates/:id/file',
    describeRoute({
      description:
        'Retrieve the content of the Stack file for the specified custom template\n**Access policy**: authenticated',
      operationId: 'CustomTemplateFile',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema)),
            },
          },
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
    '/custom_templates/:id/git_fetch',
    describeRoute({
      description:
        'Retrieve details about a template created from git repository method.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateGitFetch',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema)),
            },
          },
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
    '/custom_templates/create/file',
    describeRoute({
      description: 'Create a custom template.\n**Access policy**: authenticated',
      operationId: 'CustomTemplateCreateFile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Title: Schema.String.annotate({ description: 'Title of the template' }),
          Description: Schema.String.annotate({ description: 'Description of the template' }),
          Note: Schema.String.annotate({
            description: 'A note that will be displayed in the UI. Supports HTML content',
          }),
          Platform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
            .annotate({
              description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
            }),
          Type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
            }),
          File: Schema.instanceOf(File).annotate({ description: 'File' }),
          Logo: Schema.optionalKey(
            Schema.String.annotate({ description: "URL of the template's logo" }),
          ),
          Variables: Schema.optionalKey(
            Schema.String.annotate({ description: 'A json array of variables definitions' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a custom template',
      tags: ['custom_templates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a custom template',
      tags: ['custom_templates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
