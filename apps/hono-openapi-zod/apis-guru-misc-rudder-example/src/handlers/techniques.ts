import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesVersionsSchema,
} from '../components'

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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: TechniquesSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Versions information',
        },
      },
      summary: 'Create technique',
      tags: ['Techniques'],
    }),
    validator('json', TechniquesSchema),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniqueCategories: CategoriesTreeSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: TechniquesSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: TechniquesVersionsSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({
                    techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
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
                z.object({
                  action: z
                    .literal('listTechniquesDirectives')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({
                    techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    validator('json', TechniquesSchema),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z
                    .looseObject({
                      techniques: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Deleted technique ID', examples: ['foo'] }),
                          version: z
                            .string()
                            .meta({ description: 'Deleted technique version', examples: [1] }),
                        })
                        .exactOptional(),
                    })
                    .refine((val) => ['resources'].every((key) => key in val)),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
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
                z.object({
                  action: z
                    .literal('listTechniqueDirectives')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ directives: z.array(DirectiveSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ resources: TechniquesResourcesSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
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
                z.object({
                  action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: TechniquesRevisionsSchema }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
