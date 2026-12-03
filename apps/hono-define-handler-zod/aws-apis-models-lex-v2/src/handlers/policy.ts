import { Hono } from 'hono'
import {
  getPolicyResourceArnIndexHandler,
  putPolicyResourceArnIndexHandler,
  postPolicyResourceArnIndexHandler,
  deletePolicyResourceArnIndexHandler,
  postPolicyResourceArnStatementsIndexHandler,
  deletePolicyResourceArnStatementsStatementIdIndexHandler,
} from '../routes'

export const policyHandler = new Hono()
  .get(
    '/policy/:resourceArn/',
    getPolicyResourceArnIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policy/:resourceArn/',
    putPolicyResourceArnIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policy/:resourceArn/',
    postPolicyResourceArnIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policy/:resourceArn/',
    deletePolicyResourceArnIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policy/:resourceArn/statements/',
    postPolicyResourceArnStatementsIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policy/:resourceArn/statements/:statementId/',
    deletePolicyResourceArnStatementsStatementIdIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
