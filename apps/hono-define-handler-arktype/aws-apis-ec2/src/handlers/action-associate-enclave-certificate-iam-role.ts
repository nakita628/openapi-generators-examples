import { Hono } from 'hono'
import {
  getActionAssociateEnclaveCertificateIamRoleHandler,
  postActionAssociateEnclaveCertificateIamRoleHandler,
} from '../routes'

export const actionAssociateEnclaveCertificateIamRoleHandler = new Hono()
  .get(
    '/#Action=AssociateEnclaveCertificateIamRole',
    getActionAssociateEnclaveCertificateIamRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateEnclaveCertificateIamRole',
    postActionAssociateEnclaveCertificateIamRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
