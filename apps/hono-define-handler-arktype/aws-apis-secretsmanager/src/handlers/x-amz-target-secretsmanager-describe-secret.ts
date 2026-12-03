import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerDescribeSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerDescribeSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.DescribeSecret',
  postXAmzTargetSecretsmanagerDescribeSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
