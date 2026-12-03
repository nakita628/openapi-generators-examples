import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        HsmIpAddress: z.string().max(2147483647),
        HsmPartitionName: z.string().max(2147483647),
        HsmPartitionPassword: z.string().max(2147483647),
        HsmServerPublicCertificate: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateHsmConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({ Action: z.literal('CreateHsmConfiguration'), Version: z.literal('2012-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
