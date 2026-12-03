import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateHsmClientCertificateResultSchema,
  HsmClientCertificateAlreadyExistsFaultSchema,
  HsmClientCertificateQuotaExceededFaultSchema,
} from '../components'

export const actionCreateHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=CreateHsmClientCertificate',
    describeRoute({
      operationId: 'GET_CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateHsmClientCertificateResultSchema) } },
        },
        '480': {
          description: 'HsmClientCertificateAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(HsmClientCertificateAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'HsmClientCertificateQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(HsmClientCertificateQuotaExceededFaultSchema) },
          },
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
        HsmClientCertificateIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateHsmClientCertificate'),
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
    '/#Action=CreateHsmClientCertificate',
    describeRoute({
      operationId: 'POST_CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateHsmClientCertificateResultSchema) } },
        },
        '480': {
          description: 'HsmClientCertificateAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(HsmClientCertificateAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'HsmClientCertificateQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(HsmClientCertificateQuotaExceededFaultSchema) },
          },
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
        Action: v.literal('CreateHsmClientCertificate'),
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
