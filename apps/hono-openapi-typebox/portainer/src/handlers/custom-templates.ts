import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesCustomTemplateUpdatePayloadSchema,
  CustomtemplatesFileResponseSchema,
  PortainerCustomTemplateSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(PortainerCustomTemplateSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Array(Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)])),
          edge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(PortainerCustomTemplateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PortainerCustomTemplateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomtemplatesCustomTemplateUpdatePayloadSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(CustomtemplatesFileResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(CustomtemplatesFileResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PortainerCustomTemplateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          Title: Type.String({ description: 'Title of the template' }),
          Description: Type.String({ description: 'Description of the template' }),
          Note: Type.String({
            description: 'A note that will be displayed in the UI. Supports HTML content',
          }),
          Platform: Type.Union([Type.Literal(1), Type.Literal(2)], {
            description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
          }),
          Type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
          }),
          File: Type.String({ description: 'File' }),
          Logo: Type.Optional(Type.String({ description: "URL of the template's logo" })),
          Variables: Type.Optional(
            Type.String({ description: 'A json array of variables definitions' }),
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
              schema: resolver(toStandardSchemaV1(PortainerCustomTemplateSchema)),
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
      toStandardSchemaV1(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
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
              schema: resolver(toStandardSchemaV1(PortainerCustomTemplateSchema)),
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
      toStandardSchemaV1(CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
