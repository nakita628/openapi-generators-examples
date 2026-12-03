import { Hono } from 'hono'
import {
  getActionModifyTrafficMirrorFilterNetworkServicesHandler,
  postActionModifyTrafficMirrorFilterNetworkServicesHandler,
} from '../routes'

export const actionModifyTrafficMirrorFilterNetworkServicesHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    getActionModifyTrafficMirrorFilterNetworkServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTrafficMirrorFilterNetworkServices',
    postActionModifyTrafficMirrorFilterNetworkServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
