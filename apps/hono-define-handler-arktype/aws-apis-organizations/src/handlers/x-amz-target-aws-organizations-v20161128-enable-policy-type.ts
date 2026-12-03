import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128EnablePolicyTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
  postXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
