import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('BatchPutAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
        Items: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  Name: z.intersection(
                    StringSchema,
                    z.any().meta({ description: 'The name of the replaceable item.' }),
                  ),
                  Attributes: z.intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.intersection(
                          z
                            .object({
                              Name: z.intersection(
                                StringSchema,
                                z
                                  .any()
                                  .meta({ description: 'The name of the replaceable attribute.' }),
                              ),
                              Value: z.intersection(
                                StringSchema,
                                z
                                  .any()
                                  .meta({ description: 'The value of the replaceable attribute.' }),
                              ),
                              Replace: z
                                .intersection(
                                  z.stringbool(),
                                  z
                                    .any()
                                    .meta({
                                      description:
                                        'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                                    }),
                                )
                                .exactOptional(),
                            })
                            .meta({ description: '' }),
                          z.any(),
                        ),
                      ),
                    ),
                    z.any().meta({ description: 'The list of attributes for a replaceable item.' }),
                  ),
                })
                .meta({ description: '' }),
              z.any(),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchPutAttributes',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('BatchPutAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
