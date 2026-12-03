import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionListtagsforresourceModel } from './model'

export const actionListtagsforresource = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.GET_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.GET_ListTagsForResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all tags on an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_ListTagsForResource',
    },
  })
  .post('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.POST_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.POST_ListTagsForResourceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all tags on an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_ListTagsForResource',
    },
  })
