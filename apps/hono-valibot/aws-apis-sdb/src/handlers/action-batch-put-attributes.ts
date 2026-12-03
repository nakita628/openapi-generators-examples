import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchPutAttributes'),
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
              v.pipe(
                v.object({
                  Name: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('The name of the replaceable item.')),
                  ]),
                  Attributes: v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.intersect([
                          v.pipe(
                            v.object({
                              Name: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description('The name of the replaceable attribute.'),
                                ),
                              ]),
                              Value: v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description('The value of the replaceable attribute.'),
                                ),
                              ]),
                              Replace: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(''),
                          ),
                          v.any(),
                        ]),
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.description('The list of attributes for a replaceable item.'),
                    ),
                  ]),
                }),
                v.description(''),
              ),
              v.any(),
            ]),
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
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchPutAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
