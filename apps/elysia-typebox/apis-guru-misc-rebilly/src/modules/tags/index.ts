import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TagSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    Tag: TagSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsModel.GetTagCollectionQuery,
    headers: TagsModel.GetTagCollectionHeaders,
    response: { 200: TagsModel.GetTagCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Retrieve a list of tags',
      description: 'Retrieve a list of tags.\n',
      operationId: 'GetTagCollection',
    },
  })
  .post('/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagsModel.PostTagHeaders,
    body: 'Tag',
    response: { 201: 'Tag', 401: 'Error', 403: 'Error', 409: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag',
      description: 'Create a tag.\n',
      operationId: 'PostTag',
    },
  })
  .get('/tags/:tag', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.GetTagParams,
    headers: TagsModel.GetTagHeaders,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Retrieve a tag',
      description: 'Retrieve a tag.\n',
      operationId: 'GetTag',
    },
  })
  .delete('/tags/:tag', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.DeleteTagParams,
    headers: TagsModel.DeleteTagHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: "Delete a tag.\nIt's an asynchronous operation.\n",
      operationId: 'DeleteTag',
    },
  })
  .patch('/tags/:tag', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.PatchTagParams,
    headers: TagsModel.PatchTagHeaders,
    body: 'Tag',
    response: {
      200: 'Tag',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Update a tag.\n',
      operationId: 'PatchTag',
    },
  })
  .post('/tags/:tag/customers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.PostTagCustomerCollectionParams,
    headers: TagsModel.PostTagCustomerCollectionHeaders,
    body: TagsModel.PostTagCustomerCollectionBody,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Tags'],
      summary: 'Tag a list of customers',
      description:
        "Tag a list of customers.\nIf the customer from the list is already tagged it will be ignored.\nIt's an asynchronous operation.\n",
      operationId: 'PostTagCustomerCollection',
    },
  })
  .delete('/tags/:tag/customers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.DeleteTagCustomerCollectionParams,
    headers: TagsModel.DeleteTagCustomerCollectionHeaders,
    body: TagsModel.DeleteTagCustomerCollectionBody,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Tags'],
      summary: 'Untag a list of customers',
      description:
        "Untag a list of customers.\nIf the customer from the list is already untagged it will be ignored.\nIt's an asynchronous operation.\n",
      operationId: 'DeleteTagCustomerCollection',
    },
  })
  .post('/tags/:tag/customers/:customerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.PostTagCustomerParams,
    headers: TagsModel.PostTagCustomerHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Tag a customer',
      description: 'Tag a customer.\n',
      operationId: 'PostTagCustomer',
    },
  })
  .delete('/tags/:tag/customers/:customerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.DeleteTagCustomerParams,
    headers: TagsModel.DeleteTagCustomerHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Untag a customer',
      description: 'Untag a customer.\n',
      operationId: 'DeleteTagCustomer',
    },
  })
