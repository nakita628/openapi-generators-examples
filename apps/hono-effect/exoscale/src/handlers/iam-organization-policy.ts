import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IamPolicySchema } from '../components'

export const iamOrganizationPolicyHandler = new Hono()
  .get('/iam-organization-policy', (c) => { throw new Error('Not implemented') })
  .put(
    '/iam-organization-policy',
    sValidator('json', Schema.toStandardSchemaV1(IamPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
