import { Elysia } from 'elysia'
import { ChangeTagsModel } from './model'

export const changeTags = new Elysia().post(
  '/:entity_type/:id/change_tags',
  ({ params, headers, body }) => { throw new Error('Not implemented') },
  {
    params: ChangeTagsModel.createEntityTypeByIdChangeTagsParams,
    headers: ChangeTagsModel.createEntityTypeByIdChangeTagsHeaders,
    body: ChangeTagsModel.createEntityTypeByIdChangeTagsBody,
    response: {
      200: ChangeTagsModel.createEntityTypeByIdChangeTagsResponse200,
      400: ChangeTagsModel.createEntityTypeByIdChangeTagsResponse400,
      401: ChangeTagsModel.createEntityTypeByIdChangeTagsResponse401,
      403: ChangeTagsModel.createEntityTypeByIdChangeTagsResponse403,
      429: ChangeTagsModel.createEntityTypeByIdChangeTagsResponse429,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Assign tags',
      description:
        'Assign existing or new tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      operationId: 'createEntityTypeByIdChangeTags',
    },
  },
)
