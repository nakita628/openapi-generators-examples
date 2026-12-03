import { Hono } from 'hono'
import {
  getActionGetAssociatedEnclaveCertificateIamRolesHandler,
  postActionGetAssociatedEnclaveCertificateIamRolesHandler,
} from '../routes'

export const actionGetAssociatedEnclaveCertificateIamRolesHandler = new Hono()
  .get(
    '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    getActionGetAssociatedEnclaveCertificateIamRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    postActionGetAssociatedEnclaveCertificateIamRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
