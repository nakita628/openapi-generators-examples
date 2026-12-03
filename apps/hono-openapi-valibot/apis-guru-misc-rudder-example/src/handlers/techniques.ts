import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: TechniquesSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniqueCategories: CategoriesTreeSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: TechniquesSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: TechniquesVersionsSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniquesDirectives'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.looseObject({
                      techniques: v.optional(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Deleted technique ID'),
                            v.metadata({ examples: ['foo'] }),
                          ),
                          version: v.pipe(
                            v.string(),
                            v.description('Deleted technique version'),
                            v.metadata({ examples: [1] }),
                          ),
                        }),
                      ),
                    }),
                    v.check((input) => ['resources'].every((key) => key in input)),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniqueDirectives'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ directives: v.array(DirectiveSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ resources: TechniquesResourcesSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: TechniquesRevisionsSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
