import { Hono } from 'hono'
import {
  putContactFlowsInstanceIdHandler,
  getContactFlowsInstanceIdContactFlowIdHandler,
  deleteContactFlowsInstanceIdContactFlowIdHandler,
  postContactFlowsInstanceIdContactFlowIdContentHandler,
  postContactFlowsInstanceIdContactFlowIdMetadataHandler,
  postContactFlowsInstanceIdContactFlowIdNameHandler,
} from '../routes'

export const contactFlowsHandler = new Hono()
  .put(
    '/contact-flows/:InstanceId',
    putContactFlowsInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact-flows/:InstanceId/:ContactFlowId',
    getContactFlowsInstanceIdContactFlowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contact-flows/:InstanceId/:ContactFlowId',
    deleteContactFlowsInstanceIdContactFlowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact-flows/:InstanceId/:ContactFlowId/content',
    postContactFlowsInstanceIdContactFlowIdContentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact-flows/:InstanceId/:ContactFlowId/metadata',
    postContactFlowsInstanceIdContactFlowIdMetadataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/contact-flows/:InstanceId/:ContactFlowId/name',
    postContactFlowsInstanceIdContactFlowIdNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
