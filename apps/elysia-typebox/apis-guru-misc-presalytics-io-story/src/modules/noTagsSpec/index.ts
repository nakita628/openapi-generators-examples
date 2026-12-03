import { Elysia, t } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { NoTagsSpecModel } from './model'

export const noTagsSpec = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/no_tags_spec', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: 'ProblemDetail' },
    detail: {
      tags: [],
      summary: 'Specification: No tags',
      description:
        'json-formatted version of this spec with the tags removed to help with codegen processes',
      operationId: 'spec_no_tags',
    },
  })
