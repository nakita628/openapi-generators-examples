import { Elysia } from 'elysia'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstancesPaginatedListSchema,
  ErrorSchema,
  PagesLinkSchema,
} from '../../components/schemas'
import { CustomObjectInstancesModel } from './model'

export const customObjectInstances = new Elysia()
  .model({
    CreateOrUpdateCustomObjectInstanceRequest: CreateOrUpdateCustomObjectInstanceRequestSchema,
    CustomObjectInstance: CustomObjectInstanceSchema,
    CustomObjectInstanceDeleted: CustomObjectInstanceDeletedSchema,
    CustomObjectInstanceNotFound: CustomObjectInstanceNotFoundSchema,
    CustomObjectInstancesPaginatedList: CustomObjectInstancesPaginatedListSchema,
    Error: ErrorSchema,
    PagesLink: PagesLinkSchema,
  })
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: CustomObjectInstancesModel.listCustomObjectInstancesParams,
      query: CustomObjectInstancesModel.listCustomObjectInstancesQuery,
      headers: CustomObjectInstancesModel.listCustomObjectInstancesHeaders,
      response: {
        200: CustomObjectInstancesModel.listCustomObjectInstancesResponse200,
        400: 'Error',
        401: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Custom Object Instances'],
        summary: 'List Custom Object Instances',
        description:
          'List instances of a custom object type. Three modes are supported:\n- **No filter** — returns all instances for the type.\n- **`references_contact_id`** — returns instances associated with the given contact.\n- **`references_conversation_id`** — returns instances associated with the given conversation.\n\nWhen **`external_id`** is provided, returns a single matching instance (not a list). If no instance matches, the response is still `200`, with the same body the single-instance endpoint returns for a miss.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
        operationId: 'listCustomObjectInstances',
      },
    },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: CustomObjectInstancesModel.createCustomObjectInstancesParams,
      headers: CustomObjectInstancesModel.createCustomObjectInstancesHeaders,
      body: 'CreateOrUpdateCustomObjectInstanceRequest',
      response: { 200: 'CustomObjectInstance', 400: 'Error', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Custom Object Instances'],
        summary: 'Create or Update a Custom Object Instance',
        description:
          'Create or update a custom object instance\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
        operationId: 'createCustomObjectInstances',
      },
    },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: CustomObjectInstancesModel.deleteCustomObjectInstancesByExternalIdParams,
      query: CustomObjectInstancesModel.deleteCustomObjectInstancesByExternalIdQuery,
      headers: CustomObjectInstancesModel.deleteCustomObjectInstancesByExternalIdHeaders,
      response: { 200: 'CustomObjectInstanceDeleted', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Custom Object Instances'],
        summary: 'Delete a Custom Object Instance by External ID',
        description:
          'Delete a single Custom Object instance by external_id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
        operationId: 'deleteCustomObjectInstancesByExternalId',
      },
    },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: CustomObjectInstancesModel.getCustomObjectInstancesByIdParams,
      headers: CustomObjectInstancesModel.getCustomObjectInstancesByIdHeaders,
      response: {
        200: CustomObjectInstancesModel.getCustomObjectInstancesByIdResponse200,
        401: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Custom Object Instances'],
        summary: 'Get Custom Object Instance by ID',
        description:
          'Fetch a Custom Object Instance by id.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
        operationId: 'getCustomObjectInstancesById',
      },
    },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: CustomObjectInstancesModel.deleteCustomObjectInstancesByIdParams,
      headers: CustomObjectInstancesModel.deleteCustomObjectInstancesByIdHeaders,
      response: { 200: 'CustomObjectInstanceDeleted', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Custom Object Instances'],
        summary: 'Delete a Custom Object Instance by ID',
        description:
          'Delete a single Custom Object instance using the Intercom defined id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
        operationId: 'deleteCustomObjectInstancesById',
      },
    },
  )
