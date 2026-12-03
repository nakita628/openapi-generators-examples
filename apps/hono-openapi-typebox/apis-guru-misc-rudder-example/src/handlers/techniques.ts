import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesVersionsSchema,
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

export const techniquesHandler = new Hono()
  .get(
    '/techniques',
    describeRoute({
      description: 'List all technique with their versions',
      operationId: 'listTechniques',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ techniques: TechniquesSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'List all techniques',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/techniques',
    describeRoute({
      description: 'Create a new technique in Rudder from a technique in the technique editor',
      operationId: 'CreateTechnique',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({
                      techniques: Type.Object({ technique: EditorTechniqueSchema }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Versions information',
        },
      },
      summary: 'Create technique',
      tags: ['Techniques'],
    }),
    validator('json', toStandardSchemaV1(TechniquesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/categories',
    describeRoute({
      description: 'Get all technique categories',
      operationId: 'techniqueCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ techniqueCategories: CategoriesTreeSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Categories information',
        },
      },
      summary: 'List categories',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/reload',
    describeRoute({
      description: 'Reload all techniques metadata from file system',
      operationId: 'techniques',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ techniques: TechniquesSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'Reload techniques',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/versions',
    describeRoute({
      description: 'List all techniques version',
      operationId: 'listTechniquesVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ techniques: TechniquesVersionsSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Versions information',
        },
      },
      summary: 'List versions',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId',
    describeRoute({
      description: "Get each Technique's versions with their metadata by ID",
      operationId: 'getTechniqueAllVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({
                      techniques: Type.Array(
                        Type.Object({ JREditorTechnique: EditorTechniqueSchema }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'Technique metadata by ID',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    describeRoute({
      description: 'List all directives based on all version of a technique',
      operationId: 'listTechniquesDirectives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniquesDirectives', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'List all directives based on a technique',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    describeRoute({
      description: 'Get Technique metadata',
      operationId: 'getTechniqueAllVersionId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({
                      techniques: Type.Array(
                        Type.Object({ JREditorTechnique: EditorTechniqueSchema }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'Technique metadata by version and ID',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    describeRoute({
      description: 'Update technique created with technique editor',
      operationId: 'updateTechnique',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({
                      techniques: Type.Object({ technique: EditorTechniqueSchema }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Versions information',
        },
      },
      summary: 'Update technique',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TechniquesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    describeRoute({
      description: 'Delete a technique from technique editor',
      operationId: 'deleteTechnique',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({
                      techniques: Type.Optional(
                        Type.Object({
                          id: Type.String({
                            description: 'Deleted technique ID',
                            examples: ['foo'],
                          }),
                          version: Type.String({
                            description: 'Deleted technique version',
                            examples: [1],
                          }),
                        }),
                      ),
                      resources: Type.Unknown(),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Deletion information',
        },
      },
      summary: 'Delete technique',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    describeRoute({
      description: 'List all directives based on a version of a technique',
      operationId: 'listTechniqueVersionDirectives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniqueDirectives', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ directives: Type.Array(DirectiveSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Techniques information',
        },
      },
      summary: 'List all directives based on a version of a technique',
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    describeRoute({
      description: 'Get currently deployed resources of a technique',
      operationId: 'getTechniquesResources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ resources: TechniquesResourcesSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Resources information',
        },
      },
      summary: "Technique's resources",
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    describeRoute({
      description: 'Get revisions for given technique',
      operationId: 'techniqueRevisions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ techniques: TechniquesRevisionsSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Versions information',
        },
      },
      summary: "Technique's revisions",
      tags: ['Techniques'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
          techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
