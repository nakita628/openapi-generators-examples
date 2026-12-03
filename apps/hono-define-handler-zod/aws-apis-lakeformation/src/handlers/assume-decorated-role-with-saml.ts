import { Hono } from 'hono'
import { postAssumeDecoratedRoleWithSAMLHandler } from '../routes'

export const assumeDecoratedRoleWithSamlHandler = new Hono().post(
  '/AssumeDecoratedRoleWithSAML',
  postAssumeDecoratedRoleWithSAMLHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
