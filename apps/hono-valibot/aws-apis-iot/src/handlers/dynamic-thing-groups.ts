import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, ThingGroupDescriptionSchema, AttributePayloadSchema } from '../components'

export const dynamicThingGroupsHandler = new Hono()
  .post(
    '/dynamic-thing-groups/:thingGroupName',
    sValidator(
      'param',
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        thingGroupProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                thingGroupDescription: v.intersect([
                  ThingGroupDescriptionSchema,
                  v.pipe(v.any(), v.description('The thing group description.')),
                ]),
                attributePayload: v.intersect([
                  AttributePayloadSchema,
                  v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
                ]),
              }),
            ),
            v.description('Thing group properties.'),
          ),
        ),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
            ),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
          ),
        ),
        queryVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the dynamic thing group.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic-thing-groups/:thingGroupName',
    sValidator(
      'param',
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expectedVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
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
  .patch(
    '/dynamic-thing-groups/:thingGroupName',
    sValidator(
      'param',
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        thingGroupProperties: v.pipe(
          v.partial(
            v.object({
              thingGroupDescription: v.intersect([
                ThingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The thing group description.')),
              ]),
              attributePayload: v.intersect([
                AttributePayloadSchema,
                v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
              ]),
            }),
          ),
          v.description('Thing group properties.'),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The expected version of the dynamic thing group to update.'),
          ),
        ),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
            ),
          ),
        ),
        queryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The dynamic thing group search query string to update.'),
          ),
        ),
        queryVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
