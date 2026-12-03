import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeletableAttributeSchema, StringSchema } from '../components'

export const actionBatchDeleteAttributesHandler = new Hono()
  .get(
    '/#Action=BatchDeleteAttributes',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchDeleteAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
        DomainName: v.string(),
        Items: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.object({
                Name: v.intersect([StringSchema, v.any()]),
                Attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([DeletableAttributeSchema, v.any()])),
                  ),
                ),
              }),
              v.any(),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchDeleteAttributes',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchDeleteAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
