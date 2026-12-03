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
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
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
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
      operationId: 'POST_RemoveTagsFromResource',
    },
  })
