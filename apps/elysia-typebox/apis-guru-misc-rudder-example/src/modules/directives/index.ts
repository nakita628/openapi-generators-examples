import { Elysia } from 'elysia'
import { DirectiveSchema, DirectiveNewSchema } from '../../components/schemas'
import { DirectivesModel } from './model'

export const directives = new Elysia()
  .model({ Directive: DirectiveSchema, DirectiveNew: DirectiveNewSchema })
  .get('/directives', () => { throw new Error('Not implemented') }, {
    response: { 200: DirectivesModel.listDirectivesResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'List all directives',
      description: 'List all directives',
      operationId: 'listDirectives',
    },
  })
  .put('/directives', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DirectiveNew',
    response: { 200: DirectivesModel.createDirectiveResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'Create a directive',
      description:
        'Create a new directive from provided parameters. You can specify a source directive to clone it.',
      operationId: 'createDirective',
    },
  })
  .get('/directives/:directiveId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DirectivesModel.directiveDetailsParams,
    response: { 200: DirectivesModel.directiveDetailsResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'Get directive details',
      description: 'Get all information about a given directive',
      operationId: 'directiveDetails',
    },
  })
  .post('/directives/:directiveId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DirectivesModel.updateDirectiveParams,
    body: 'Directive',
    response: { 200: DirectivesModel.updateDirectiveResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'Update a directive details',
      description: 'Update directive information',
      operationId: 'updateDirective',
    },
  })
  .delete('/directives/:directiveId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DirectivesModel.deleteDirectiveParams,
    response: { 200: DirectivesModel.deleteDirectiveResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'Delete a directive',
      description: 'Delete a directive',
      operationId: 'deleteDirective',
    },
  })
  .post('/directives/:directiveId/check', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DirectivesModel.checkDirectiveParams,
    body: 'Directive',
    response: { 200: DirectivesModel.checkDirectiveResponse200 },
    detail: {
      tags: ['Directives'],
      summary: 'Check that update on a directive is valid',
      description: 'Check that update on a directive is valid',
      operationId: 'checkDirective',
    },
  })
