import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClusterNotFoundFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  ModifyClusterIamRolesResultSchema,
} from '../components'

export const actionModifyClusterIamRolesHandler = new Hono()
  .get(
    '/#Action=ModifyClusterIamRoles',
    describeRoute({
      operationId: 'GET_ModifyClusterIamRoles',
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterIamRolesResultSchema) } },
        },
        '480': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AddIamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'RemoveIamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'ModifyClusterIamRoles'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyClusterIamRoles',
    describeRoute({
      operationId: 'POST_ModifyClusterIamRoles',
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterIamRolesResultSchema) } },
        },
        '480': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyClusterIamRoles'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
