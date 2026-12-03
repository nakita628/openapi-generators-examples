import { Hono } from 'hono'
import {
  getCustomObjectInstancesCustomObjectTypeIdentifierHandler,
  postCustomObjectInstancesCustomObjectTypeIdentifierHandler,
  deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler,
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler,
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler,
} from '../routes'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    getCustomObjectInstancesCustomObjectTypeIdentifierHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    postCustomObjectInstancesCustomObjectTypeIdentifierHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
