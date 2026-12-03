import { Elysia, t } from 'elysia'
import { ActionRemovetagsfromresourceModel } from './model'

export const actionRemovetagsfromresource = new Elysia()
  .get('/#Action=RemoveTagsFromResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsfromresourceModel.GET_RemoveTagsFromResourceQuery,
    headers: ActionRemovetagsfromresourceModel.GET_RemoveTagsFromResourceHeaders,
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
        '<p>Removes metadata tags from an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'GET_RemoveTagsFromResource',
    },
  })
  .post('/#Action=RemoveTagsFromResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsfromresourceModel.POST_RemoveTagsFromResourceQuery,
    headers: ActionRemovetagsfromresourceModel.POST_RemoveTagsFromResourceHeaders,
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
        '<p>Removes metadata tags from an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'POST_RemoveTagsFromResource',
    },
  })
