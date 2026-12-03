import { Elysia } from 'elysia'
import {
  CategoriesTreeSchema,
  CategorySchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniqueBlockSchema,
  TechniqueMethodCallSchema,
  TechniqueParameterSchema,
  TechniqueResourceSchema,
  TechniquesSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesVersionsSchema,
} from '../../components/schemas'
import { TechniquesModel } from './model'

export const techniques = new Elysia()
  .model({
    CategoriesTree: CategoriesTreeSchema,
    Category: CategorySchema,
    Directive: DirectiveSchema,
    EditorTechnique: EditorTechniqueSchema,
    TechniqueBlock: TechniqueBlockSchema,
    TechniqueMethodCall: TechniqueMethodCallSchema,
    TechniqueParameter: TechniqueParameterSchema,
    TechniqueResource: TechniqueResourceSchema,
    Techniques: TechniquesSchema,
    TechniquesResources: TechniquesResourcesSchema,
    TechniquesRevisions: TechniquesRevisionsSchema,
    TechniquesVersions: TechniquesVersionsSchema,
  })
  .get('/techniques', () => { throw new Error('Not implemented') }, {
    response: { 200: TechniquesModel.listTechniquesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List all techniques',
      description: 'List all technique with their versions',
      operationId: 'listTechniques',
    },
  })
  .put('/techniques', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Techniques',
    response: { 200: TechniquesModel.CreateTechniqueResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Create technique',
      description: 'Create a new technique in Rudder from a technique in the technique editor',
      operationId: 'CreateTechnique',
    },
  })
  .get('/techniques/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: TechniquesModel.techniqueCategoriesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List categories',
      description: 'Get all technique categories',
      operationId: 'techniqueCategories',
    },
  })
  .post('/techniques/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: TechniquesModel.techniquesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Reload techniques',
      description: 'Reload all techniques metadata from file system',
      operationId: 'techniques',
    },
  })
  .get('/techniques/versions', () => { throw new Error('Not implemented') }, {
    response: { 200: TechniquesModel.listTechniquesVersionsResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List versions',
      description: 'List all techniques version',
      operationId: 'listTechniquesVersions',
    },
  })
  .get('/techniques/:techniqueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.getTechniqueAllVersionParams,
    response: { 200: TechniquesModel.getTechniqueAllVersionResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Technique metadata by ID',
      description: "Get each Technique's versions with their metadata by ID",
      operationId: 'getTechniqueAllVersion',
    },
  })
  .get('/techniques/:techniqueId/directives', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.listTechniquesDirectivesParams,
    response: { 200: TechniquesModel.listTechniquesDirectivesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List all directives based on a technique',
      description: 'List all directives based on all version of a technique',
      operationId: 'listTechniquesDirectives',
    },
  })
  .get('/techniques/:techniqueId/:techniqueVersion', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.getTechniqueAllVersionIdParams,
    response: { 200: TechniquesModel.getTechniqueAllVersionIdResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Technique metadata by version and ID',
      description: 'Get Technique metadata',
      operationId: 'getTechniqueAllVersionId',
    },
  })
  .post('/techniques/:techniqueId/:techniqueVersion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.updateTechniqueParams,
    body: 'Techniques',
    response: { 200: TechniquesModel.updateTechniqueResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Update technique',
      description: 'Update technique created with technique editor',
      operationId: 'updateTechnique',
    },
  })
  .delete('/techniques/:techniqueId/:techniqueVersion', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.deleteTechniqueParams,
    response: { 200: TechniquesModel.deleteTechniqueResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Delete technique',
      description: 'Delete a technique from technique editor',
      operationId: 'deleteTechnique',
    },
  })
  .get('/techniques/:techniqueId/:techniqueVersion/directives', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.listTechniqueVersionDirectivesParams,
    response: { 200: TechniquesModel.listTechniqueVersionDirectivesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List all directives based on a version of a technique',
      description: 'List all directives based on a version of a technique',
      operationId: 'listTechniqueVersionDirectives',
    },
  })
  .get('/techniques/:techniqueId/:techniqueVersion/resources', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.getTechniquesResourcesParams,
    response: { 200: TechniquesModel.getTechniquesResourcesResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: "Technique's resources",
      description: 'Get currently deployed resources of a technique',
      operationId: 'getTechniquesResources',
    },
  })
  .get('/techniques/:techniqueId/:techniqueVersion/revisions', ({ params }) => { throw new Error('Not implemented') }, {
    params: TechniquesModel.techniqueRevisionsParams,
    response: { 200: TechniquesModel.techniqueRevisionsResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: "Technique's revisions",
      description: 'Get revisions for given technique',
      operationId: 'techniqueRevisions',
    },
  })
