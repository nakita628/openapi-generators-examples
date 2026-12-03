import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateHsmConfigurationResultSchema,
  HsmConfigurationAlreadyExistsFaultSchema,
  HsmConfigurationQuotaExceededFaultSchema,
} from '../components'

export const actionCreateHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateHsmConfiguration',
    describeRoute({
      operationId: 'GET_CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateHsmConfigurationResultSchema) } },
        },
        '480': {
          description: 'HsmConfigurationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'HsmConfigurationQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Description: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmIpAddress: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmPartitionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmPartitionPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmServerPublicCertificate: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateHsmConfiguration'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateHsmConfiguration',
    describeRoute({
      operationId: 'POST_CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateHsmConfigurationResultSchema) } },
        },
        '480': {
          description: 'HsmConfigurationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'HsmConfigurationQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateHsmConfiguration'), Version: v.literal('2012-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
