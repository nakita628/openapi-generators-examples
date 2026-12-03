import { Elysia, t } from 'elysia'
import {
  EntityReferenceSchema,
  PaginationSchema,
  ReferenceSchema,
  TagSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    EntityReference: EntityReferenceSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    Tag: TagSchema,
  })
  .get('/:entity_type/:id/tags', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getEntityTypeByIdTagsParams,
    query: TagsModel.getEntityTypeByIdTagsQuery,
    headers: TagsModel.getEntityTypeByIdTagsHeaders,
    response: {
      200: TagsModel.getEntityTypeByIdTagsResponse200,
      401: TagsModel.getEntityTypeByIdTagsResponse401,
      403: TagsModel.getEntityTypeByIdTagsResponse403,
      429: TagsModel.getEntityTypeByIdTagsResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get tags for entities',
      description:
        'Get related tags for Users, Teams or Escalation Policies.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      operationId: 'getEntityTypeByIdTags',
    },
  })
  .get('/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsModel.listTagsQuery,
    headers: TagsModel.listTagsHeaders,
    response: {
      200: TagsModel.listTagsResponse200,
      401: TagsModel.listTagsResponse401,
      403: TagsModel.listTagsResponse403,
      429: TagsModel.listTagsResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'List tags',
      description:
        "List all of your account's tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n",
      operationId: 'listTags',
    },
  })
  .post('/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagsModel.createTagsHeaders,
    body: TagsModel.createTagsBody,
    response: {
      201: TagsModel.createTagsResponse201,
      400: TagsModel.createTagsResponse400,
      401: TagsModel.createTagsResponse401,
      403: TagsModel.createTagsResponse403,
      429: TagsModel.createTagsResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag',
      description:
        'Create a Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      operationId: 'createTags',
    },
  })
  .get('/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagParams,
    headers: TagsModel.getTagHeaders,
    response: {
      200: TagsModel.getTagResponse200,
      401: TagsModel.getTagResponse401,
      403: TagsModel.getTagResponse403,
      404: TagsModel.getTagResponse404,
      429: TagsModel.getTagResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a tag',
      description:
        'Get details about an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      operationId: 'getTag',
    },
  })
  .delete('/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.deleteTagParams,
    headers: TagsModel.deleteTagHeaders,
    response: {
      204: t.Void(),
      401: TagsModel.deleteTagResponse401,
      403: TagsModel.deleteTagResponse403,
      429: TagsModel.deleteTagResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description:
        'Remove an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      operationId: 'deleteTag',
    },
  })
  .get('/tags/:id/:entity_type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByEntityTypeParams,
    query: TagsModel.getTagsByEntityTypeQuery,
    headers: TagsModel.getTagsByEntityTypeHeaders,
    response: {
      200: TagsModel.getTagsByEntityTypeResponse200,
      401: TagsModel.getTagsByEntityTypeResponse401,
      403: TagsModel.getTagsByEntityTypeResponse403,
      429: TagsModel.getTagsByEntityTypeResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get connected entities',
      description:
        'Get related Users, Teams or Escalation Policies for the Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      operationId: 'getTagsByEntityType',
    },
  })
