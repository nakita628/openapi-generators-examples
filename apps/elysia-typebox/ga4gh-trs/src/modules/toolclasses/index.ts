import { Elysia } from 'elysia'
import { ToolClassSchema } from '../../components/schemas'
import { ToolclassesModel } from './model'

export const toolclasses = new Elysia()
  .model({ ToolClass: ToolClassSchema })
  .get('/toolClasses', () => { throw new Error('Not implemented') }, {
    response: { 200: ToolclassesModel.toolClassesGetResponse200 },
    detail: {
      tags: ['GA4GH'],
      summary: 'List all tool types',
      description: 'This endpoint returns all tool-classes available.\n',
      operationId: 'toolClassesGet',
      security: [{ BEARER: [] }],
    },
  })
