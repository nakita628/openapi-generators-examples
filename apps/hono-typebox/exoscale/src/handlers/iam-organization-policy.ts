import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { IamPolicySchema } from '../components'

export const iamOrganizationPolicyHandler = new Hono()
  .get('/iam-organization-policy', (c) => { throw new Error('Not implemented') })
  .put('/iam-organization-policy', tbValidator('json', IamPolicySchema), (c) => { throw new Error('Not implemented') })
