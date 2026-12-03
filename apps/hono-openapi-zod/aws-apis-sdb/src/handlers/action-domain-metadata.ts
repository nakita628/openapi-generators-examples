import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NoSuchDomainSchema, DomainMetadataResultSchema } from '../components'

export const actionDomainMetadataHandler = new Hono()
  .get(
    '/#Action=DomainMetadata',
    describeRoute({
      operationId: 'GET_DomainMetadata',
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DomainMetadataResultSchema) } },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchDomainSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DomainMetadata'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DomainMetadata',
    describeRoute({
      operationId: 'POST_DomainMetadata',
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DomainMetadataResultSchema) } },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchDomainSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DomainMetadata'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
