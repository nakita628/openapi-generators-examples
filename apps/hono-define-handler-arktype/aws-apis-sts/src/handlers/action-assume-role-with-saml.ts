import { Hono } from 'hono'
import { getActionAssumeRoleWithSAMLHandler, postActionAssumeRoleWithSAMLHandler } from '../routes'

export const actionAssumeRoleWithSamlHandler = new Hono()
  .get(
    '/#Action=AssumeRoleWithSAML',
    getActionAssumeRoleWithSAMLHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssumeRoleWithSAML',
    postActionAssumeRoleWithSAMLHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
