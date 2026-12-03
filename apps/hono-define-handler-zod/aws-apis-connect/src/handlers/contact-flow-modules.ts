import { Hono } from 'hono'
import {
  putContactFlowModulesInstanceIdHandler,
  getContactFlowModulesInstanceIdContactFlowModuleIdHandler,
  deleteContactFlowModulesInstanceIdContactFlowModuleIdHandler,
  postContactFlowModulesInstanceIdContactFlowModuleIdContentHandler,
  postContactFlowModulesInstanceIdContactFlowModuleIdMetadataHandler,
} from '../routes'

export const contactFlowModulesHandler = new Hono()
  .put(
    '/contact-flow-modules/:InstanceId',
    putContactFlowModulesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    getContactFlowModulesInstanceIdContactFlowModuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    deleteContactFlowModulesInstanceIdContactFlowModuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/content',
    postContactFlowModulesInstanceIdContactFlowModuleIdContentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/metadata',
    postContactFlowModulesInstanceIdContactFlowModuleIdMetadataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
