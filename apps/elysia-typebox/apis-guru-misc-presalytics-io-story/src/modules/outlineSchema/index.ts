import { Elysia, t } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { OutlineSchemaModel } from './model'

export const outlineSchema = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/outline-schema/:schema_version/story-outline.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutlineSchemaModel.story_outline_schemaParams,
    response: { 200: t.Void(), 400: 'ProblemDetail' },
    detail: {
      tags: ['Schemas'],
      summary: 'Story Outline Schema',
      description: 'Json Schema for validating Story Outline objects',
      operationId: 'story_outline_schema',
    },
  })
