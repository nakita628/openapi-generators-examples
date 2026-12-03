import { Elysia, t } from 'elysia'
import { ActionListtagsforresourceModel } from './model'

export const actionListtagsforresource = new Elysia()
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
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all tags currently on a named resource.</p> <p> A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p>If the cluster is not in the <i>available</i> state, <code>ListTagsForResource</code> returns an error.</p>',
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
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all tags currently on a named resource.</p> <p> A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p>If the cluster is not in the <i>available</i> state, <code>ListTagsForResource</code> returns an error.</p>',
      operationId: 'POST_ListTagsForResource',
    },
  })
