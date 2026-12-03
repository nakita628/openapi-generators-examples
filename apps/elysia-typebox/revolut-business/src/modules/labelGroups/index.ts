import { Elysia, t } from 'elysia'
import {
  CreateLabelGroupRequestSchema,
  CreateLabelRequestSchema,
  ErrorWithIdSchema,
  LabelGroupResponseSchema,
  LabelResponseSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  UpdateLabelGroupRequestSchema,
  UpdateLabelRequestSchema,
} from '../../components/schemas'
import { LabelGroupsModel } from './model'

export const labelGroups = new Elysia()
  .model({
    CreateLabelGroupRequest: CreateLabelGroupRequestSchema,
    CreateLabelRequest: CreateLabelRequestSchema,
    ErrorWithId: ErrorWithIdSchema,
    LabelGroupResponse: LabelGroupResponseSchema,
    LabelResponse: LabelResponseSchema,
    PageToken: PageTokenSchema,
    ResourceCreatedResponse: ResourceCreatedResponseSchema,
    UpdateLabelGroupRequest: UpdateLabelGroupRequestSchema,
    UpdateLabelRequest: UpdateLabelRequestSchema,
  })
  .get('/label-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LabelGroupsModel.getLabelGroupsQuery,
    headers: LabelGroupsModel.getLabelGroupsHeaders,
    response: {
      200: LabelGroupsModel.getLabelGroupsResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve a list of label groups',
      description:
        "Get available label groups based on the provided query criteria.\n\nThe label groups are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getLabelGroups',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/label-groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LabelGroupsModel.createLabelGroupHeaders,
    body: 'CreateLabelGroupRequest',
    response: {
      201: 'ResourceCreatedResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Create a new label group',
      description:
        'Add a new group of labels that can be applied to your financial records, such as expenses.\n\n:::note\n- This operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n- You can have up to 5 label groups at a time per business.\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createLabelGroup',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/label-groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.getLabelGroupParams,
    headers: LabelGroupsModel.getLabelGroupHeaders,
    response: {
      200: 'LabelGroupResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve label group details',
      description:
        'Get the details of a specific label group based on the label group ID.\n\nThe details include the label group name, as well as when the label group was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getLabelGroup',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/label-groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.deleteLabelGroupParams,
    headers: LabelGroupsModel.deleteLabelGroupHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Delete a label group',
      description:
        "Delete a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label group is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply labels from the group to new financial records (e.g. expenses). \n- Existing records that have not been completed and that contain labels from this group will be marked as invalid, and you'll need to update them to use different labels.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deleteLabelGroup',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/label-groups/:group_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.updateLabelGroupParams,
    headers: LabelGroupsModel.updateLabelGroupHeaders,
    body: 'UpdateLabelGroupRequest',
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Update label group settings',
      description:
        'Update the name for a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateLabelGroup',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/label-groups/:group_id/labels', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.getLabelsParams,
    query: LabelGroupsModel.getLabelsQuery,
    headers: LabelGroupsModel.getLabelsHeaders,
    response: {
      200: LabelGroupsModel.getLabelsResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve a list of labels from a label group',
      description:
        "Get labels from a specific label group based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 labels per request. \nThe default page size is 100.\n:::\n\nThe labels are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of labels returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getLabels',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/label-groups/:group_id/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.createLabelParams,
    headers: LabelGroupsModel.createLabelHeaders,
    body: 'CreateLabelRequest',
    response: {
      201: 'ResourceCreatedResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Create a new label',
      description:
        'Add a new label to a label group. \n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nThe labels are used for accounting and can be applied to your financial records, such as expenses.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createLabel',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .delete('/label-groups/:group_id/labels/:label_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.deleteLabelParams,
    headers: LabelGroupsModel.deleteLabelHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Delete a label',
      description:
        "Delete a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this label that have not been completed will be marked as invalid, and you'll need to update them to use a different label.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deleteLabel',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/label-groups/:group_id/labels/:label_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LabelGroupsModel.updateLabelParams,
    headers: LabelGroupsModel.updateLabelHeaders,
    body: 'UpdateLabelRequest',
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Labels'],
      summary: 'Update a label',
      description:
        'Update the name for a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels]/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups(#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateLabel',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
