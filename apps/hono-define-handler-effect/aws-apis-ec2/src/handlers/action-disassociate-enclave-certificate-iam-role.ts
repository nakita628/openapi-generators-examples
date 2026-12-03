import { Hono } from 'hono'
import {
  getActionDisassociateEnclaveCertificateIamRoleHandler,
  postActionDisassociateEnclaveCertificateIamRoleHandler,
} from '../routes'

export const actionDisassociateEnclaveCertificateIamRoleHandler = new Hono()
  .get(
    '/#Action=DisassociateEnclaveCertificateIamRole',
    getActionDisassociateEnclaveCertificateIamRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateEnclaveCertificateIamRole',
    postActionDisassociateEnclaveCertificateIamRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
